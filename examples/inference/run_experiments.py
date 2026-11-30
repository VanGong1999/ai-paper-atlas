"""Run the CPU numerical comparison and export importable request traces."""

import argparse
from datetime import datetime, timezone
import json
from pathlib import Path
import platform
import statistics
import subprocess
from time import perf_counter_ns

import numpy as np

from attention import make_model, run_cached, run_recompute
from scheduler import Request, simulate, summarize


def hardware_name() -> str:
    if platform.system() == "Darwin":
        result = subprocess.run(["sysctl", "-n", "machdep.cpu.brand_string"], capture_output=True, text=True)
        if result.returncode == 0 and result.stdout.strip():
            return result.stdout.strip() + " CPU"
    if platform.system() == "Linux":
        cpuinfo = Path("/proc/cpuinfo")
        if cpuinfo.exists():
            for line in cpuinfo.read_text().splitlines():
                if line.startswith("model name"):
                    return line.split(":", 1)[1].strip() + " CPU"
    return f"{platform.machine()} CPU"


def make_run(*, label, kind, model, revision, framework, framework_version, hardware,
             dtype, inputs, outputs, slots, warmups, started_at, traces):
    return {
        "schemaVersion": 1,
        "label": label,
        "kind": kind,
        "model": model,
        "modelRevision": revision,
        "framework": framework,
        "frameworkVersion": framework_version,
        "hardware": hardware,
        "dtype": dtype,
        "inputTokens": inputs,
        "outputTokens": outputs,
        "concurrency": slots,
        "requestRate": None,
        "cache": "cold",
        "warmups": warmups,
        "startedAt": started_at,
        "requests": traces,
    }


def measure(runner, model, prompt, outputs, samples, warmups, hardware, label, revision):
    started = datetime.now(timezone.utc).isoformat()
    origin = perf_counter_ns()
    traces = []
    timings = []
    results = []
    for sample in range(samples):
        result = runner(model, prompt, outputs)
        sent = (result.started_ns - origin) / 1_000_000
        timings.append(result.elapsed_ms)
        results.append(result)
        traces.append({
            "id": f"cpu-{sample + 1:02}",
            "sentMs": sent,
            "firstMs": sent + result.token_times_ms[0],
            "lastOutputMs": sent + result.token_times_ms[-1],
            "endMs": sent + result.token_times_ms[-1],
            "outputTokens": outputs,
            "status": "ok",
        })
    return make_run(
        label=label, kind="measured", model="单层合成因果注意力 · 多头", revision=revision,
        framework="NumPy (einsum, optimize=False)", framework_version=np.__version__, hardware=hardware,
        dtype="float32", inputs=len(prompt), outputs=outputs, slots=1, warmups=warmups,
        started_at=started, traces=traces,
    ), timings, results


def write_json(path: Path, payload: dict) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(payload, ensure_ascii=False, indent=2, allow_nan=False) + "\n", encoding="utf-8")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--smoke", action="store_true", help="run a smaller input and sample count")
    parser.add_argument("--output", type=Path, help="path for both measurements and the scheduling comparison")
    parser.add_argument("--benchmark-output", type=Path, help="path for the importable measured cache run")
    args = parser.parse_args()
    input_tokens, outputs, samples, warmups = (32, 4, 2, 1) if args.smoke else (192, 12, 12, 3)
    width, heads, seed, prompt_seed = 64, 4, 1729, 2041
    model = make_model(width, heads, seed)
    prompt = np.random.default_rng(prompt_seed).standard_normal((input_tokens, width), dtype=np.float32)
    for _ in range(warmups):
        run_recompute(model, prompt, outputs)
        run_cached(model, prompt, outputs)

    hardware = hardware_name()
    revision = f"attention-v1:heads={heads},width={width},weights-seed={seed},prompt-seed={prompt_seed}"
    recompute, recompute_times, recompute_results = measure(
        run_recompute, model, prompt, outputs, samples, warmups, hardware, "CPU 实测 · 全前缀重算", revision,
    )
    cached, cached_times, cached_results = measure(
        run_cached, model, prompt, outputs, samples, warmups, hardware, "CPU 实测 · K/V 缓存增量计算", revision,
    )
    for a, b in zip(recompute_results, cached_results):
        np.testing.assert_allclose(a.outputs, b.outputs, rtol=1e-5, atol=1e-6, equal_nan=False)
        if not np.isfinite(a.outputs).all() or not np.isfinite(b.outputs).all():
            raise ValueError("non-finite CPU output")
    max_error = max(float(np.max(np.abs(a.outputs - b.outputs))) for a, b in zip(recompute_results, cached_results))

    timeline = [Request("A", 0, 5), Request("B", 0, 1), Request("C", 10, 2)]
    slo = {"ttft_slo_ms": 30, "tpot_slo_ms": 15}
    model_runs = {}
    for policy in ("static", "continuous"):
        simulated = simulate(timeline, slots=2, tick_ms=10, continuous=policy == "continuous")
        model_runs[policy] = {
            "benchmarkRun": make_run(
                label=f"教学模拟 · {policy} batching", kind="teaching", model="确定性 decode 槽位",
                revision="scheduler-v1", framework="Python reference scheduler",
                framework_version=platform.python_version(), hardware="离散事件模拟", dtype="n/a",
                inputs=0, outputs=max(job.output_tokens for job in timeline), slots=2, warmups=0,
                started_at="2026-01-01T00:00:00Z", traces=simulated,
            ),
            "summary": summarize(simulated, **slo),
        }

    comparison = {
        "maxAbsoluteOutputError": max_error,
        "cachedPeakKvPayloadBytes": cached_results[0].kv_bytes,
        "recomputePersistentKvBytes": 0,
        "medianRecomputeElapsedMs": statistics.median(recompute_times),
        "medianCachedElapsedMs": statistics.median(cached_times),
        "samplesPerVariant": samples,
        "warmupsPerVariant": warmups,
    }
    results = {
        "experimentSchemaVersion": 1,
        "environment": {"os": platform.platform(), "python": platform.python_version(), "numpy": np.__version__, "hardware": hardware},
        "measured": {
            "method": "单层合成注意力，输出向量作为下一步输入。每个请求清空 KV；预热的是执行路径。计时来自进程单调时钟，无网络。",
            "comparison": comparison,
            "recompute": recompute,
            "cached": cached,
        },
        "teaching": {"method": "固定 10 ms tick 的离散事件重放，时间非实测。", "slo": slo, **model_runs},
    }
    if args.output:
        write_json(args.output, results)
    if args.benchmark_output:
        write_json(args.benchmark_output, cached)
    print(json.dumps({
        "environment": results["environment"], "measurements": comparison,
        "simulatedStatic": model_runs["static"]["summary"], "simulatedContinuous": model_runs["continuous"]["summary"],
    }, ensure_ascii=False, indent=2, allow_nan=False))


if __name__ == "__main__":
    main()
