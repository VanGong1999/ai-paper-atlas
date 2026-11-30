"""Deterministic iteration scheduling and request-trace metrics."""

from dataclasses import dataclass
from math import ceil


@dataclass(frozen=True)
class Request:
    id: str
    arrival_ms: int
    output_tokens: int


def simulate(requests: list[Request], *, slots: int, tick_ms: int, continuous: bool) -> list[dict]:
    if slots <= 0 or tick_ms <= 0 or any(r.arrival_ms < 0 or r.output_tokens <= 0 for r in requests):
        raise ValueError("slots, tick duration and output lengths must be positive; arrivals cannot be negative")
    if len({r.id for r in requests}) != len(requests):
        raise ValueError("request IDs must be unique")

    pending = sorted(requests, key=lambda request: request.arrival_ms)
    waiting: list[Request] = []
    active: list[Request] = []
    remaining = {r.id: r.output_tokens for r in requests}
    first: dict[str, int] = {}
    done: dict[str, dict] = {}
    now = 0
    while len(done) < len(requests):
        if not waiting and not active and pending and pending[0].arrival_ms > now:
            now = ceil(pending[0].arrival_ms / tick_ms) * tick_ms
        while pending and pending[0].arrival_ms <= now:
            waiting.append(pending.pop(0))
        if continuous or not active:
            vacancies = slots - len(active)
            active.extend(waiting[:vacancies])
            del waiting[:vacancies]
        finish = now + tick_ms
        for request in active:
            if remaining[request.id] == 0:
                continue
            first.setdefault(request.id, finish)
            remaining[request.id] -= 1
            if remaining[request.id] == 0:
                done[request.id] = {
                    "id": request.id,
                    "sentMs": request.arrival_ms,
                    "firstMs": first[request.id],
                    "lastOutputMs": finish,
                    "endMs": finish,
                    "outputTokens": request.output_tokens,
                    "status": "ok",
                }
        if continuous:
            active = [request for request in active if remaining[request.id] > 0]
        elif all(remaining[request.id] == 0 for request in active):
            active.clear()
        now = finish
    return [done[request.id] for request in requests]


def summarize(traces: list[dict], *, ttft_slo_ms: float, tpot_slo_ms: float) -> dict:
    good = [trace for trace in traces if trace["status"] == "ok" and trace["firstMs"] is not None and trace["outputTokens"] > 0]
    ttft = [trace["firstMs"] - trace["sentMs"] for trace in good]
    tpot = [
        (trace["endMs"] - trace["firstMs"]) / (trace["outputTokens"] - 1)
        if trace["outputTokens"] > 1 else None
        for trace in good
    ]
    defined_tpot = [time for time in tpot if time is not None]
    end_to_end = [trace["endMs"] - trace["sentMs"] for trace in good]
    slo = sum(
        first <= ttft_slo_ms and (between is None or between <= tpot_slo_ms)
        for first, between in zip(ttft, tpot)
    )
    window_ms = max(trace["endMs"] for trace in traces) - min(trace["sentMs"] for trace in traces) if traces else 0
    tokens = sum(trace["outputTokens"] for trace in good)

    def p95(values: list[float]) -> float | None:
        return sorted(values)[ceil(0.95 * len(values)) - 1] if values else None

    return {
        "arrivals": len(traces),
        "successfulRequests": len(good),
        "successfulOutputTokens": tokens,
        "eligibleTpot": len(defined_tpot),
        "windowMs": window_ms,
        "p95TtftMs": p95(ttft),
        "p95TpotMs": p95(defined_tpot),
        "p95E2eMs": p95(end_to_end),
        "outputTokensPerSecond": 1000 * tokens / window_ms if window_ms > 0 else None,
        "sloRequests": slo,
        "sloShareOfArrivals": slo / len(traces) if traces else None,
        "goodputReqPerSecond": 1000 * slo / window_ms if window_ms > 0 else None,
    }
