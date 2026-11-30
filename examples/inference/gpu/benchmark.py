#!/usr/bin/env python3
"""Small OpenAI-compatible completion/SSE load generator. Python 3.12 stdlib only.

Counts tokens only from server usage. Chunk timestamps are NOT token ITLs.
Only contacts the explicit --base-url; it never starts or rents a server.
"""
import argparse
import concurrent.futures
import datetime
import http.client
import json
import math
from pathlib import Path
import random
import time
import urllib.error
import urllib.request


def parse_stream(lines, clock):
    chunks, usage, done = [], None, False
    for raw in lines:
        line = raw.decode('utf-8') if isinstance(raw, bytes) else raw
        if not line.startswith('data:'):
            continue
        payload = line[5:].strip()
        if payload == '[DONE]':
            done = True
            break
        data = json.loads(payload)
        if not isinstance(data, dict):
            raise ValueError('SSE payload must be a JSON object')
        if data.get('error'):
            raise ValueError(f"server error: {data['error']}")
        choices = data.get('choices', [])
        if not isinstance(choices, list) or not all(isinstance(choice, dict) for choice in choices):
            raise ValueError('SSE choices must be a list of objects')
        if any(choice.get('text') for choice in choices):
            chunks.append(clock())
        if data.get('usage'):
            usage = data['usage']
    if not done:
        raise ValueError('SSE ended without [DONE]')
    if not isinstance(usage, dict) or not all(type(usage.get(k)) is int and usage[k] >= 0 for k in ('prompt_tokens', 'completion_tokens')):
        raise ValueError('server must return valid token usage; chunk counts are not tokens')
    return {'chunkTimesMs': chunks, 'outputTokens': usage['completion_tokens'], 'inputTokens': usage['prompt_tokens']}


def make_prompts(count, length, cache, seed):
    rng = random.Random(seed)
    first = [rng.randint(100, 1000) for _ in range(length)]
    return [list(first) if cache == 'warm' else [rng.randint(100, 1000) for _ in range(length)] for _ in range(count)]


def closed_loop(pool, items, work, clock, concurrency):
    pending, futures = set(), []
    for item in items:
        while len(pending) >= concurrency:
            _, pending = concurrent.futures.wait(pending, return_when=concurrent.futures.FIRST_COMPLETED)
        future = pool.submit(work, item, clock())
        pending.add(future)
        futures.append(future)
    return futures


def run_request(args, prompt, identifier, origin, scheduled):
    now = lambda: (time.perf_counter() - origin) * 1000
    sent = now()
    result = {'id': str(identifier), 'sentMs': sent, 'scheduledMs': scheduled, 'firstMs': None,
              'endMs': sent, 'outputTokens': 0, 'status': 'failed', 'chunkTimesMs': []}
    body = {'model': args.model, 'prompt': prompt, 'max_tokens': args.output_tokens,
            'temperature': 0, 'stream': True, 'stream_options': {'include_usage': True}, 'ignore_eos': True}
    request = urllib.request.Request(args.base_url.rstrip('/') + '/completions',
                                     data=json.dumps(body).encode(), headers={'Content-Type': 'application/json'})
    try:
        with urllib.request.urlopen(request, timeout=args.timeout) as response:
            stream = parse_stream(response, now)
        result.update(stream)
        result['firstMs'] = stream['chunkTimesMs'][0] if stream['chunkTimesMs'] else None
        if stream['chunkTimesMs']:
            result['lastOutputMs'] = stream['chunkTimesMs'][-1]
        if stream['outputTokens'] and result['firstMs'] is None:
            raise ValueError('usage reports tokens but no text chunk arrived')
        result['status'] = 'ok'
    except (urllib.error.URLError, TimeoutError, ValueError, OSError, http.client.HTTPException) as error:
        result['error'] = str(error)
    result['endMs'] = now()
    return result


def main(argv=None):
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('--base-url', default='http://127.0.0.1:8000/v1')
    p.add_argument('--model', default='Qwen/Qwen3-0.6B')
    p.add_argument('--model-revision', required=True)
    p.add_argument('--framework', required=True, choices=['vllm', 'sglang'])
    p.add_argument('--framework-version', required=True)
    p.add_argument('--hardware', required=True, help='Actual SERVER GPU/VRAM/topology, not the load-generator CPU')
    p.add_argument('--dtype', default='float16')
    p.add_argument('--requests', type=int, default=64)
    p.add_argument('--input-tokens', type=int, default=256)
    p.add_argument('--output-tokens', type=int, default=64)
    p.add_argument('--concurrency', type=int, default=4)
    p.add_argument('--request-rate', type=float, default=None, help='Poisson arrivals/s; omitted means closed-loop')
    p.add_argument('--cache', choices=['cold', 'warm'], default='cold')
    p.add_argument('--warmups', type=int, default=4)
    p.add_argument('--seed', type=int, default=7)
    p.add_argument('--timeout', type=float, default=120)
    p.add_argument('--output', type=Path, default=Path('benchmark.gpu.json'))
    args = p.parse_args(argv)
    for name in ('requests', 'input_tokens', 'output_tokens', 'concurrency'):
        if not 1 <= getattr(args, name) <= 4096:
            p.error(f'{name}: must be between 1 and 4096')
    if args.concurrency > 256 or args.warmups < 0 or args.warmups > 100:
        p.error('concurrency <=256 and warmups in [0,100] required')
    if not math.isfinite(args.timeout) or args.timeout <= 0:
        p.error('timeout must be finite and positive')
    if args.request_rate is not None and (not math.isfinite(args.request_rate) or args.request_rate <= 0):
        p.error('request-rate must be finite and positive')
    prompts = make_prompts(args.requests, args.input_tokens, args.cache, args.seed)
    origin = time.perf_counter()
    for index in range(args.warmups):
        prompt = prompts[0] if args.cache == 'warm' else make_prompts(1, args.input_tokens, 'cold', args.seed + 1000 + index)[0]
        warmup = run_request(args, prompt, f'warmup-{index}', origin, 0)
        if warmup['status'] != 'ok':
            p.error(f"warmup failed: {warmup.get('error')}")
    started = datetime.datetime.now(datetime.timezone.utc).isoformat()
    origin = time.perf_counter()
    rng = random.Random(args.seed)
    futures = []
    with concurrent.futures.ThreadPoolExecutor(max_workers=args.concurrency) as pool:
        if args.request_rate is None:
            def work(item, scheduled):
                index, prompt = item
                return run_request(args, prompt, index, origin, scheduled)
            futures = closed_loop(pool, enumerate(prompts), work, lambda: (time.perf_counter()-origin)*1000, args.concurrency)
        else:
            scheduled = 0.
            for index, prompt in enumerate(prompts):
                if index:
                    scheduled += rng.expovariate(args.request_rate) * 1000
                delay = scheduled / 1000 - (time.perf_counter() - origin)
                if delay > 0:
                    time.sleep(delay)
                futures.append(pool.submit(run_request, args, prompt, index, origin, scheduled))
        requests = [future.result() for future in futures]
    result = {'schemaVersion': 1, 'label': f'{args.framework} / {args.cache} / seed {args.seed}', 'kind': 'measured',
              'model': args.model, 'modelRevision': args.model_revision, 'framework': args.framework,
              'frameworkVersion': args.framework_version, 'hardware': args.hardware, 'dtype': args.dtype,
              'inputTokens': args.input_tokens, 'outputTokens': args.output_tokens, 'concurrency': args.concurrency,
              'requestRate': args.request_rate, 'cache': args.cache, 'warmups': args.warmups,
              'startedAt': started, 'requests': requests,
              'protocol': {'seed': args.seed, 'arrival': 'poisson with bounded client workers' if args.request_rate else 'completion-driven',
                           'prompt': 'synthetic valid IDs 100–1000, not language quality evaluation',
                           'timing': 'client perf_counter; sentMs actual send, scheduledMs offered arrival; chunk timestamps are not token ITLs',
                           'cache': 'cold requires a fresh engine; warm repeats exact token prefix; verify actual engine hit counters'}}
    args.output.write_text(json.dumps(result, ensure_ascii=False, indent=2) + '\n')
    failed = sum(row['status'] != 'ok' for row in requests)
    print(f'{args.output}: {len(requests)-failed}/{len(requests)} successful; inspect failed rows and client queue delay.')
    return 1 if failed else 0


if __name__ == '__main__':
    raise SystemExit(main())
