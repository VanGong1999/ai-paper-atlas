"""One-layer multi-head causal attention with a fixed numerical workload."""

from dataclasses import dataclass
from time import perf_counter_ns

import numpy as np


@dataclass(frozen=True)
class Model:
    heads: int
    query: np.ndarray
    key: np.ndarray
    value: np.ndarray
    output: np.ndarray


@dataclass(frozen=True)
class Trace:
    outputs: np.ndarray
    token_times_ms: tuple[float, ...]
    elapsed_ms: float
    kv_bytes: int
    started_ns: int


def make_model(width: int, heads: int, seed: int) -> Model:
    if heads <= 0 or width <= 0 or width % heads:
        raise ValueError("width must be positive and divisible by heads")
    rng = np.random.default_rng(seed)
    matrices = [(rng.standard_normal((width, width), dtype=np.float32) / np.sqrt(width)).astype(np.float32) for _ in range(4)]
    return Model(heads, *matrices)


def validate(model: Model, prompt: np.ndarray, outputs: int) -> None:
    if prompt.ndim != 2 or prompt.shape[0] == 0 or prompt.shape[1] != model.key.shape[0]:
        raise ValueError("prompt must be a nonempty sequence with model width")
    if prompt.dtype != np.float32 or outputs <= 0:
        raise ValueError("prompt must be float32 and outputs must be positive")


def split_heads(vectors: np.ndarray, heads: int) -> np.ndarray:
    return vectors.reshape(len(vectors), heads, -1).transpose(1, 0, 2)


def project(model: Model, sequence: np.ndarray) -> tuple[np.ndarray, np.ndarray, np.ndarray]:
    return tuple(
        split_heads(np.einsum('td,dw->tw', sequence, projection, optimize=False), model.heads)
        for projection in (model.query, model.key, model.value)
    )


def attention(query: np.ndarray, key: np.ndarray, value: np.ndarray, *, causal: bool) -> np.ndarray:
    scores = np.einsum('hqd,hkd->hqk', query, key, optimize=False) / np.sqrt(query.shape[-1], dtype=np.float32)
    if causal:
        positions = np.arange(query.shape[1])
        scores[:, positions[:, None] < positions] = -np.inf
    scores -= scores.max(axis=-1, keepdims=True)
    weights = np.exp(scores)
    weights /= weights.sum(axis=-1, keepdims=True)
    attended = np.einsum('hqk,hkd->hqd', weights, value, optimize=False)
    return attended.transpose(1, 0, 2).reshape(query.shape[1], -1)


def project_output(model: Model, vector: np.ndarray) -> np.ndarray:
    return np.einsum('d,dw->w', vector, model.output, optimize=False)


def elapsed_ms(start: int) -> float:
    return (perf_counter_ns() - start) / 1_000_000


def run_recompute(model: Model, prompt: np.ndarray, outputs: int) -> Trace:
    start = perf_counter_ns()
    validate(model, prompt, outputs)
    sequence = np.empty((len(prompt) + outputs - 1, prompt.shape[1]), dtype=np.float32)
    sequence[:len(prompt)] = prompt
    vectors = np.empty((outputs, prompt.shape[1]), dtype=np.float32)
    token_times: list[float] = []
    for step in range(outputs):
        count = len(prompt) + step
        query, key, value = project(model, sequence[:count])
        vectors[step] = project_output(model, attention(query, key, value, causal=True)[-1])
        token_times.append(elapsed_ms(start))
        if step + 1 < outputs:
            sequence[count] = vectors[step]
    return Trace(vectors, tuple(token_times), elapsed_ms(start), 0, start)


def run_cached(model: Model, prompt: np.ndarray, outputs: int) -> Trace:
    start = perf_counter_ns()
    validate(model, prompt, outputs)
    width = prompt.shape[1]
    max_tokens = len(prompt) + outputs - 1
    key_cache = np.empty((model.heads, max_tokens, width // model.heads), dtype=np.float32)
    value_cache = np.empty_like(key_cache)
    vectors = np.empty((outputs, width), dtype=np.float32)

    query, key, value = project(model, prompt)
    key_cache[:, :len(prompt)] = key
    value_cache[:, :len(prompt)] = value
    vectors[0] = project_output(model, attention(query, key, value, causal=True)[-1])
    token_times = [elapsed_ms(start)]
    for step in range(1, outputs):
        index = len(prompt) + step - 1
        query, key, value = project(model, vectors[step - 1:step])
        key_cache[:, index:index + 1] = key
        value_cache[:, index:index + 1] = value
        # The sole query is the newest position; every cached K/V entry is causal.
        attended = attention(query, key_cache[:, :index + 1], value_cache[:, :index + 1], causal=False)
        vectors[step] = project_output(model, attended[0])
        token_times.append(elapsed_ms(start))
    cache_bytes = key_cache.nbytes + value_cache.nbytes
    return Trace(vectors, tuple(token_times), elapsed_ms(start), cache_bytes, start)
