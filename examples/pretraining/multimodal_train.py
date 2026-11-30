"""Train a tiny image/text dual encoder on procedurally generated colored shapes."""

import argparse
from dataclasses import asdict, dataclass
import math
from pathlib import Path
from time import perf_counter

import numpy as np
import torch
from torch import nn
from torch.nn import functional as F

from retrieval_html import write_retrieval
from runtime import DEFAULT_OUTPUT, configure_cpu, environment, write_json

IMAGE_SIZE = 24
PALETTE = {
    "red": (0.91, 0.18, 0.26),
    "green": (0.23, 0.82, 0.36),
    "blue": (0.22, 0.43, 0.94),
    "yellow": (0.94, 0.79, 0.17),
}
SHAPES = ("circle", "square", "triangle", "diamond")
METRICS_NAME = "multimodal-metrics.json"
RETRIEVAL_NAME = "multimodal-retrieval.html"


@dataclass(frozen=True)
class MultimodalConfig:
    seed: int = 41
    train_per_class: int = 30
    validation_per_class: int = 12
    steps: int = 220
    eval_every: int = 20
    learning_rate: float = 0.003

    @classmethod
    def smoke(cls):
        return cls(train_per_class=5, validation_per_class=3, steps=8, eval_every=4)


@dataclass(frozen=True)
class Composition:
    color: str
    shape: str

    @property
    def caption(self) -> str:
        return f"a {self.color} {self.shape}"


@dataclass
class PairData:
    train_compositions: tuple[Composition, ...]
    validation_compositions: tuple[Composition, ...]
    vocab: dict[str, int]
    train_images: torch.Tensor
    validation_images: torch.Tensor
    train_tokens: torch.Tensor
    validation_tokens: torch.Tensor


def render_shape(composition: Composition, rng: np.random.Generator) -> np.ndarray:
    y, x = np.mgrid[:IMAGE_SIZE, :IMAGE_SIZE].astype("float32")
    shift_y, shift_x = rng.uniform(-2.1, 2.1, size=2)
    radius = rng.uniform(5.9, 8.1)
    x = (x - (IMAGE_SIZE - 1) / 2 - shift_x) / radius
    y = (y - (IMAGE_SIZE - 1) / 2 - shift_y) / radius
    if composition.shape == "circle":
        signed_edge = 1 - np.hypot(x, y)
    elif composition.shape == "square":
        signed_edge = 0.83 - np.maximum(np.abs(x), np.abs(y))
    elif composition.shape == "triangle":
        signed_edge = np.minimum(0.78 - y, (y + 1.10) * 0.55 - np.abs(x))
    else:
        signed_edge = 1.25 - np.abs(x) - np.abs(y)

    opacity = np.clip(0.5 + signed_edge * radius, 0, 1)[None, :, :]
    background = rng.uniform(0.05, 0.14)
    signal = np.asarray(PALETTE[composition.color])[:, None, None] * rng.uniform(0.73, 1.08)
    noise = rng.normal(0, 0.025, size=(3, IMAGE_SIZE, IMAGE_SIZE))
    return np.clip(background * (1 - opacity) + signal * opacity + noise, 0, 1).astype("float32")


def make_data(seed: int, train_per_class: int, validation_per_class: int) -> PairData:
    # Hold out two shapes per color and two colors per shape, preserving every word in train.
    train, validation = [], []
    for color_index, color in enumerate(PALETTE):
        for shape_index, shape in enumerate(SHAPES):
            split = validation if (shape_index - color_index) % len(SHAPES) in (0, 1) else train
            split.append(Composition(color, shape))

    vocab = {word: index for index, word in enumerate(sorted({
        word for item in train for word in item.caption.split()
    }))}

    def tokens(compositions: list[Composition]) -> torch.Tensor:
        return torch.tensor([[vocab[word] for word in item.caption.split()] for item in compositions])

    def images(compositions: list[Composition], count: int, generator_seed: int) -> torch.Tensor:
        generator = np.random.default_rng(generator_seed)
        batches = [[render_shape(item, generator) for _ in range(count)] for item in compositions]
        return torch.from_numpy(np.array(batches))

    return PairData(
        train_compositions=tuple(train),
        validation_compositions=tuple(validation),
        vocab=vocab,
        train_images=images(train, train_per_class, seed + 2),
        validation_images=images(validation, validation_per_class, seed + 3),
        train_tokens=tokens(train),
        validation_tokens=tokens(validation),
    )


class DualEncoder(nn.Module):
    def __init__(self, vocab_size: int):
        super().__init__()
        self.image_encoder = nn.Sequential(
            nn.Conv2d(3, 16, 3, padding=1),
            nn.GELU(),
            nn.AvgPool2d(2),
            nn.Conv2d(16, 24, 3, padding=1),
            nn.GELU(),
            nn.AvgPool2d(2),
            nn.Conv2d(24, 32, 3, padding=1),
            nn.GELU(),
            nn.AdaptiveAvgPool2d(3),
            nn.Flatten(),
            nn.Linear(32 * 3 * 3, 32),
        )
        self.token_embedding = nn.Embedding(vocab_size, 32)
        self.text_projection = nn.Sequential(nn.Linear(32, 32), nn.GELU(), nn.Linear(32, 32))
        self.logit_scale = nn.Parameter(torch.tensor(math.log(1 / 0.12)))

    def encode_image(self, images: torch.Tensor) -> torch.Tensor:
        return F.normalize(self.image_encoder(images), dim=-1)

    def encode_text(self, tokens: torch.Tensor) -> torch.Tensor:
        pooled = self.token_embedding(tokens).mean(dim=1)
        return F.normalize(self.text_projection(pooled), dim=-1)

    def scaled_similarity(self, image_features: torch.Tensor, text_features: torch.Tensor) -> torch.Tensor:
        scale = self.logit_scale.clamp(max=math.log(100)).exp()
        return scale * (image_features @ text_features.T)


def contrastive_loss(scores: torch.Tensor) -> torch.Tensor:
    labels = torch.arange(len(scores), device=scores.device)
    return (F.cross_entropy(scores, labels) + F.cross_entropy(scores.T, labels)) / 2


@torch.no_grad()
def heldout_scores(model: DualEncoder, data: PairData) -> tuple[torch.Tensor, torch.Tensor]:
    model.eval()
    images = data.validation_images
    image_features = model.encode_image(images.flatten(0, 1))
    text_features = model.encode_text(data.validation_tokens)
    labels = torch.arange(images.shape[0]).repeat_interleave(images.shape[1])
    return image_features @ text_features.T, labels


def retrieval_at_one(scores: torch.Tensor, image_labels: torch.Tensor) -> tuple[float, float]:
    image_to_text_correct = (scores.argmax(dim=1) == image_labels).sum().item()
    text_to_image_correct = (image_labels[scores.argmax(dim=0)] == torch.arange(scores.shape[1])).sum().item()
    return image_to_text_correct / len(image_labels), text_to_image_correct / scores.shape[1]


def train_multimodal(config: MultimodalConfig, out_dir: Path) -> dict:
    start = perf_counter()
    configure_cpu(config.seed)
    data = make_data(config.seed, config.train_per_class, config.validation_per_class)
    model = DualEncoder(len(data.vocab))
    optimizer = torch.optim.AdamW(model.parameters(), lr=config.learning_rate, foreach=False)
    batch_rng = torch.Generator().manual_seed(config.seed + 1)
    classes = torch.arange(len(data.train_compositions))
    curve = []

    def batch_loss(images: torch.Tensor) -> torch.Tensor:
        scores = model.scaled_similarity(model.encode_image(images), model.encode_text(data.train_tokens))
        return contrastive_loss(scores)

    @torch.no_grad()
    def record(step: int) -> None:
        model.eval()
        probe_loss = batch_loss(data.train_images[:, 0]).item()
        if not math.isfinite(probe_loss):
            raise FloatingPointError("Non-finite probe loss.")
        curve.append({"step": step, "train_probe_loss": probe_loss})
        print(f"multimodal step {step:>3}: train probe loss {probe_loss:.4f}", flush=True)

    def measure_heldout() -> tuple[torch.Tensor, dict]:
        scores, labels = heldout_scores(model, data)
        image_to_text, text_to_image = retrieval_at_one(scores, labels)
        return scores, {
            "image_to_text_recall_at_1": image_to_text,
            "text_to_image_recall_at_1": text_to_image,
            "image_queries": scores.shape[0],
            "caption_queries": scores.shape[1],
            "chance_recall_at_1": 1 / scores.shape[1],
        }

    record(0)
    _, initial_heldout = measure_heldout()
    for step in range(1, config.steps + 1):
        model.train()
        # Exactly one image and caption per composition so diagonal targets have no duplicate captions.
        variants = torch.randint(config.train_per_class, (len(classes),), generator=batch_rng)
        images = data.train_images[classes, variants]
        optimizer.zero_grad(set_to_none=True)
        loss = batch_loss(images)
        if not torch.isfinite(loss):
            raise FloatingPointError("Non-finite training loss.")
        loss.backward()
        nn.utils.clip_grad_norm_(model.parameters(), max_norm=1.0, error_if_nonfinite=True)
        optimizer.step()
        if step % config.eval_every == 0 or step == config.steps:
            record(step)

    scores, final_heldout = measure_heldout()
    examples = data.validation_images[:, 0]
    example_scores = scores[:: config.validation_per_class]
    captions = [item.caption for item in data.validation_compositions]
    write_retrieval(out_dir / RETRIEVAL_NAME, captions, examples, example_scores, final_heldout, config.steps)

    metrics = {
        "experiment": "colored_shape_dual_encoder",
        "config": asdict(config),
        "environment": environment(),
        "parameters": sum(parameter.numel() for parameter in model.parameters()),
        "train_compositions": [item.caption for item in data.train_compositions],
        "validation_compositions": captions,
        "training_vocab": data.vocab,
        "steps": config.steps,
        "curve": curve,
        "heldout_at_initialization": initial_heldout,
        "heldout_after_training": final_heldout,
        "seconds": perf_counter() - start,
    }
    write_json(out_dir / METRICS_NAME, metrics)
    return metrics


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--smoke", action="store_true", help="Use five training images per class and eight updates.")
    parser.add_argument("--out-dir", type=Path, default=DEFAULT_OUTPUT, help="Destination for the JSON and HTML.")
    args = parser.parse_args()
    config = MultimodalConfig.smoke() if args.smoke else MultimodalConfig()
    metrics = train_multimodal(config, args.out_dir)
    result = metrics["heldout_after_training"]
    print(f"Heldout R@1: image → text {result['image_to_text_recall_at_1']:.1%}, "
          f"text → image {result['text_to_image_recall_at_1']:.1%}")
    print(f"Metrics: {args.out_dir / METRICS_NAME} ({metrics['seconds']:.2f} s)")
    print(f"Retrieval: {args.out_dir / RETRIEVAL_NAME}")


if __name__ == "__main__":
    main()
