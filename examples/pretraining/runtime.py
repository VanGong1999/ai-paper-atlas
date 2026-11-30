"""Shared CPU settings and result writing for the teaching labs."""

import json
from pathlib import Path
import platform
from tempfile import NamedTemporaryFile

import numpy as np
import torch

DEFAULT_OUTPUT = Path(__file__).resolve().parents[2] / "output" / "pretraining-labs"


def configure_cpu(seed: int) -> None:
    torch.set_num_threads(1)
    torch.use_deterministic_algorithms(True)
    torch.manual_seed(seed)


def environment() -> dict:
    return {
        "device": "cpu",
        "torch_threads": torch.get_num_threads(),
        "python": platform.python_version(),
        "torch": str(torch.__version__),
        "numpy": np.__version__,
        "platform": platform.platform(),
        "architecture": platform.machine(),
    }


def atomic_write(path: Path, data: bytes) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    with NamedTemporaryFile(dir=path.parent, delete=False) as file:
        temporary = Path(file.name)
        try:
            file.write(data)
            file.close()
            temporary.replace(path)
        finally:
            temporary.unlink(missing_ok=True)


def write_json(path: Path, data: dict) -> None:
    content = json.dumps(data, ensure_ascii=False, allow_nan=False, indent=2)
    atomic_write(path, (content + "\n").encode("utf-8"))
