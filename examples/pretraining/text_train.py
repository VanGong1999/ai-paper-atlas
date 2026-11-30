"""Train a small byte-level causal Transformer from scratch on a CPU."""

import argparse
from dataclasses import asdict, dataclass
import hashlib
from io import BytesIO
import json
import math
from pathlib import Path
import random
from time import perf_counter

import torch
from torch import nn
from torch.nn import functional as F

from runtime import DEFAULT_OUTPUT, atomic_write, configure_cpu, environment, write_json

BYTE_VOCAB_SIZE = 256
IGNORE_INDEX = -100
DEFAULT_CORPUS = Path(__file__).with_name("harbor-notes.txt")
CHECKPOINT_NAME = "text-checkpoint.pt"
METRICS_NAME = "text-metrics.json"
CHECKPOINT_VERSION = 1
DEFAULT_STEPS = 240
SMOKE_STEPS = 8
PROMPT = b"At dawn, "


@dataclass(frozen=True)
class TextConfig:
    seed: int = 23
    split_seed: int = 17
    validation_fraction: float = 0.2
    block_size: int = 32
    batch_size: int = 16
    width: int = 64
    heads: int = 4
    layers: int = 2
    dropout: float = 0.1
    learning_rate: float = 0.003
    eval_every: int = 20

    @classmethod
    def smoke(cls):
        return cls(batch_size=8, width=32, layers=1, eval_every=4)


@dataclass
class Corpus:
    documents: dict[str, bytes]
    train_ids: tuple[str, ...]
    validation_ids: tuple[str, ...]
    digest: str
    train_windows: dict[str, torch.Tensor]
    eval_windows: dict[str, tuple[torch.Tensor, torch.Tensor]]

    def split_metadata(self) -> dict:
        return {
            "sha256": self.digest,
            "train_ids": list(self.train_ids),
            "validation_ids": list(self.validation_ids),
        }


def evaluation_windows(document: torch.Tensor, block_size: int) -> tuple[torch.Tensor, torch.Tensor]:
    # Every byte after the first is a target exactly once, without document crossing.
    runs = (len(document) - 2) // block_size + 1
    inputs = torch.zeros((runs, block_size), dtype=torch.long)
    targets = torch.full_like(inputs, IGNORE_INDEX)
    for row, start in enumerate(range(0, len(document) - 1, block_size)):
        count = min(block_size, len(document) - 1 - start)
        inputs[row, :count] = document[start : start + count]
        targets[row, :count] = document[start + 1 : start + count + 1]
    return inputs, targets


def load_corpus(path: Path, config: TextConfig) -> Corpus:
    raw = path.read_bytes()
    lines = [line.strip().encode("utf-8") for line in raw.decode("utf-8").splitlines() if line.strip()]
    if len(lines) < 5 or len(set(lines)) != len(lines):
        raise ValueError("The corpus must have at least five unique nonblank lines (one document per line).")
    if min(map(len, lines)) <= config.block_size:
        raise ValueError("Every document must contain more UTF-8 bytes than the context length.")

    documents = {f"doc-{number:02d}": line for number, line in enumerate(lines, start=1)}
    shuffled_ids = list(documents)
    random.Random(config.split_seed).shuffle(shuffled_ids)
    validation_size = max(1, round(len(lines) * config.validation_fraction))
    validation_ids = tuple(sorted(shuffled_ids[:validation_size]))
    train_ids = tuple(sorted(shuffled_ids[validation_size:]))

    # Byte IDs are fixed at 0–255. There is no tokenizer to fit on the documents.
    encoded = {key: torch.tensor(list(value), dtype=torch.long) for key, value in documents.items()}
    train_windows = {key: encoded[key].unfold(0, config.block_size + 1, 1) for key in train_ids}
    eval_windows = {key: evaluation_windows(encoded[key], config.block_size) for key in documents}
    return Corpus(documents, train_ids, validation_ids, hashlib.sha256(raw).hexdigest(), train_windows, eval_windows)


class CausalBlock(nn.Module):
    def __init__(self, config: TextConfig):
        super().__init__()
        self.heads = config.heads
        self.attention_norm = nn.LayerNorm(config.width)
        self.qkv = nn.Linear(config.width, 3 * config.width)
        self.attention_out = nn.Linear(config.width, config.width)
        self.feed_forward = nn.Sequential(
            nn.LayerNorm(config.width),
            nn.Linear(config.width, 4 * config.width),
            nn.GELU(),
            nn.Linear(4 * config.width, config.width),
        )
        self.dropout = nn.Dropout(config.dropout)

    def forward(self, hidden: torch.Tensor) -> torch.Tensor:
        batch, length, width = hidden.shape
        qkv = self.qkv(self.attention_norm(hidden))
        qkv = qkv.reshape(batch, length, 3, self.heads, width // self.heads)
        query, key, value = qkv.permute(2, 0, 3, 1, 4).unbind(0)
        attention = F.scaled_dot_product_attention(query, key, value, is_causal=True)
        attention = attention.transpose(1, 2).reshape(batch, length, width)
        hidden = hidden + self.dropout(self.attention_out(attention))
        return hidden + self.dropout(self.feed_forward(hidden))


class CausalTransformer(nn.Module):
    def __init__(self, config: TextConfig):
        super().__init__()
        self.token_embedding = nn.Embedding(BYTE_VOCAB_SIZE, config.width)
        self.position_embedding = nn.Embedding(config.block_size, config.width)
        self.blocks = nn.Sequential(*(CausalBlock(config) for _ in range(config.layers)))
        self.norm = nn.LayerNorm(config.width)
        self.lm_head = nn.Linear(config.width, BYTE_VOCAB_SIZE, bias=False)

    def forward(self, inputs: torch.Tensor) -> torch.Tensor:
        positions = torch.arange(inputs.shape[1], device=inputs.device)
        hidden = self.token_embedding(inputs) + self.position_embedding(positions)
        return self.lm_head(self.norm(self.blocks(hidden)))


def token_loss(logits: torch.Tensor, targets: torch.Tensor, reduction: str = "mean") -> torch.Tensor:
    return F.cross_entropy(
        logits.reshape(-1, logits.size(-1)), targets.reshape(-1), ignore_index=IGNORE_INDEX, reduction=reduction
    )


@torch.no_grad()
def evaluate(model: CausalTransformer, corpus: Corpus, doc_ids: tuple[str, ...]) -> tuple[float, int]:
    model.eval()
    input_rows = torch.cat([corpus.eval_windows[key][0] for key in doc_ids])
    target_rows = torch.cat([corpus.eval_windows[key][1] for key in doc_ids])
    total_loss = 0.0
    for inputs, targets in zip(input_rows.split(32), target_rows.split(32)):
        total_loss += token_loss(model(inputs), targets, reduction="sum").item()
    token_count = int((target_rows != IGNORE_INDEX).sum())
    return total_loss / token_count, token_count


@torch.no_grad()
def generate(model: CausalTransformer, config: TextConfig, extra_bytes: int = 96) -> str:
    model.eval()
    generator = torch.Generator().manual_seed(config.seed + 2)
    tokens = list(PROMPT)
    for _ in range(extra_bytes):
        inputs = torch.tensor([tokens[-config.block_size :]], dtype=torch.long)
        logits = model(inputs)[0, -1] / 0.85
        probabilities, indices = logits.topk(16)
        index = torch.multinomial(probabilities.softmax(0), 1, generator=generator)
        tokens.append(int(indices[index]))
    return bytes(tokens).decode("utf-8", errors="replace")


def load_checkpoint(path: Path) -> dict:
    state = torch.load(path, map_location="cpu", weights_only=True)
    if state.get("version") != CHECKPOINT_VERSION:
        raise ValueError("Unsupported text checkpoint format version.")
    return state


def train_text(
    config: TextConfig,
    steps: int,
    out_dir: Path,
    *,
    corpus_path: Path = DEFAULT_CORPUS,
    resume: Path | None = None,
) -> dict:
    start_time = perf_counter()
    configure_cpu(config.seed)
    corpus = load_corpus(corpus_path, config)
    state = load_checkpoint(resume) if resume else None
    completed_steps = state["completed_steps"] if state else 0
    if steps <= completed_steps:
        raise ValueError("--steps is the total target and must exceed completed steps.")
    config_data = asdict(config)
    split = corpus.split_metadata()
    if state and (state["config"] != config_data or state["split"] != split):
        raise ValueError("Checkpoint corpus, split or configuration differs from this run.")

    model = CausalTransformer(config)
    optimizer = torch.optim.AdamW(model.parameters(), lr=config.learning_rate, foreach=False)
    batch_rng = torch.Generator().manual_seed(config.seed + 1)
    windows = torch.cat([corpus.train_windows[key] for key in corpus.train_ids])
    curve = []
    previous_seconds = 0.0
    if state:
        model.load_state_dict(state["model"])
        optimizer.load_state_dict(state["optimizer"])
        torch.set_rng_state(state["torch_rng"])
        batch_rng.set_state(state["batch_rng"])
        curve = state["curve"]
        previous_seconds = state["seconds"]

    def record(step: int) -> None:
        training_ce, train_tokens = evaluate(model, corpus, corpus.train_ids)
        validation_ce, validation_tokens = evaluate(model, corpus, corpus.validation_ids)
        if not (math.isfinite(training_ce) and math.isfinite(validation_ce)):
            raise FloatingPointError("Non-finite evaluation loss.")
        curve.append({
            "step": step,
            "train_ce": training_ce,
            "validation_ce": validation_ce,
            "validation_perplexity": math.exp(validation_ce),
            "train_tokens": train_tokens,
            "validation_tokens": validation_tokens,
        })
        print(f"text step {step:>3}: train CE {training_ce:.4f}, validation CE {validation_ce:.4f}", flush=True)

    def save_checkpoint(step: int) -> None:
        buffer = BytesIO()
        torch.save({
            "version": CHECKPOINT_VERSION,
            "completed_steps": step,
            "windows_seen": step * config.batch_size,
            "config": config_data,
            "split": split,
            "model": model.state_dict(),
            "optimizer": optimizer.state_dict(),
            "torch_rng": torch.get_rng_state(),
            "batch_rng": batch_rng.get_state(),
            "curve": curve,
            "seconds": previous_seconds + perf_counter() - start_time,
        }, buffer)
        atomic_write(out_dir / CHECKPOINT_NAME, buffer.getvalue())

    if not state:
        record(0)
    for step in range(completed_steps + 1, steps + 1):
        model.train()
        indices = torch.randint(len(windows), (config.batch_size,), generator=batch_rng)
        batch = windows[indices]
        optimizer.zero_grad(set_to_none=True)
        loss = token_loss(model(batch[:, :-1]), batch[:, 1:])
        if not torch.isfinite(loss):
            raise FloatingPointError("Non-finite training loss.")
        loss.backward()
        nn.utils.clip_grad_norm_(model.parameters(), max_norm=1.0, error_if_nonfinite=True)
        optimizer.step()
        if step % config.eval_every == 0 or step == steps:
            record(step)
            save_checkpoint(step)

    metrics = {
        "experiment": "byte_causal_transformer",
        "config": config_data,
        "environment": environment(),
        "split": split,
        "parameters": sum(parameter.numel() for parameter in model.parameters()),
        "train_windows": len(windows),
        "windows_seen": steps * config.batch_size,
        "steps": steps,
        "resumed_after_steps": completed_steps,
        "curve": curve,
        "sample": generate(model, config),
        "seconds": previous_seconds + perf_counter() - start_time,
    }
    write_json(out_dir / METRICS_NAME, metrics)
    return metrics


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument("--smoke", action="store_true", help="Use the smaller configuration and eight updates.")
    mode.add_argument("--resume", type=Path, help="Restore configuration and state from a text checkpoint.")
    parser.add_argument("--steps", type=int, help="Total optimizer updates to reach. Required with --resume.")
    parser.add_argument("--out-dir", type=Path, default=DEFAULT_OUTPUT, help="Destination for the JSON and checkpoint.")
    parser.add_argument("--corpus", type=Path, default=DEFAULT_CORPUS, help="UTF-8 text, one document per nonblank line.")
    args = parser.parse_args()
    if args.resume and args.steps is None:
        parser.error("--resume requires --steps with a total update count.")

    try:
        config = TextConfig(**load_checkpoint(args.resume)["config"]) if args.resume else (
            TextConfig.smoke() if args.smoke else TextConfig()
        )
        steps = args.steps if args.steps is not None else (SMOKE_STEPS if args.smoke else DEFAULT_STEPS)
        metrics = train_text(config, steps, args.out_dir, corpus_path=args.corpus, resume=args.resume)
    except (OSError, ValueError) as error:
        parser.error(str(error))
    print("Sample:", json.dumps(metrics["sample"], ensure_ascii=True))
    print(f"Metrics: {args.out_dir / METRICS_NAME} ({metrics['seconds']:.2f} s)")


if __name__ == "__main__":
    main()
