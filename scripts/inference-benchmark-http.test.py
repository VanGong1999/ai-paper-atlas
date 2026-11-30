"""Exercise benchmark.py against an OpenAI-style loopback SSE fixture."""

from contextlib import contextmanager
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
import json
import os
from pathlib import Path
import random
import subprocess
import sys
from tempfile import TemporaryDirectory
import threading
import time
import unittest


ROOT = Path(__file__).resolve().parents[1]
BENCHMARK = ROOT / "examples" / "inference" / "gpu" / "benchmark.py"


@contextmanager
def completion_server(modes=()):
    requests = []
    lock = threading.Lock()
    active = 0
    peak = 0

    class CompletionHandler(BaseHTTPRequestHandler):
        protocol_version = "HTTP/1.1"

        def do_POST(self):
            nonlocal active, peak
            if self.path != "/v1/completions":
                self.send_error(404)
                return

            body = json.loads(self.rfile.read(int(self.headers["Content-Length"])))
            with lock:
                index = len(requests)
                requests.append(body)
                active += 1
                peak = max(peak, active)
            response_finished = False

            def finish_response():
                nonlocal active, response_finished
                if not response_finished:
                    with lock:
                        active -= 1
                    response_finished = True

            try:
                self.respond(modes[index] if index < len(modes) else "ok", finish_response)
            finally:
                finish_response()

        def frame(self, data):
            payload = data if isinstance(data, str) else json.dumps(data)
            self.wfile.write(f"data: {payload}\n\n".encode())
            self.wfile.flush()

        def respond(self, mode, finish_response):
            if mode == "http-error":
                self.send_error(503, "fixture overload")
                return
            self.send_response(200)
            self.send_header("Content-Type", "text/event-stream")
            self.send_header("Connection", "close")
            if mode == "truncated-chunk":
                self.send_header("Transfer-Encoding", "chunked")
            self.end_headers()
            if mode == "truncated-chunk":
                valid = b'data: {"choices": [{"text": "partial"}]}\n\n'
                self.wfile.write(f"{len(valid):X}\r\n".encode() + valid + b"\r\n")
                self.wfile.write(b"28\r\ndata: {\"a\"")
                self.wfile.flush()
                self.close_connection = True
                return

            self.frame({"choices": [{"text": ""}]})
            self.frame({"choices": [{"text": "multi token chunk"}]})
            time.sleep(0.02)
            self.frame({"choices": [{"text": "tail"}]})
            if mode == "early-close":
                return
            time.sleep(0.06)
            if mode != "missing-usage":
                self.frame({
                    "choices": [],
                    "usage": {"prompt_tokens": 9, "completion_tokens": True if mode == "boolean-usage" else 5},
                })
            finish_response()
            self.frame("[DONE]")

        def log_message(self, *_):
            pass

    with ThreadingHTTPServer(("127.0.0.1", 0), CompletionHandler) as server:
        thread = threading.Thread(target=server.serve_forever, kwargs={"poll_interval": 0.01})
        thread.start()
        try:
            yield f"http://127.0.0.1:{server.server_port}/v1", requests, lambda: peak
        finally:
            server.shutdown()
            thread.join(timeout=5)
            if thread.is_alive():
                raise RuntimeError("fixture server did not stop")


class BenchmarkHTTPTests(unittest.TestCase):
    def run_benchmark(self, url, *, count, concurrency=1, expected_exit=0, extra=()):
        with TemporaryDirectory() as scratch:
            output = Path(scratch) / "run.json"
            env = {**os.environ, "NO_PROXY": "127.0.0.1", "no_proxy": "127.0.0.1"}
            proc = subprocess.run([
                sys.executable, str(BENCHMARK), "--base-url", url, "--model", "fixture",
                "--framework", "vllm", "--model-revision", "loopback-fixture-r1",
                "--framework-version", "test-only", "--hardware", "loopback fixture CPU",
                "--input-tokens", "4", "--output-tokens", "6", "--seed", "17",
                "--requests", str(count), "--concurrency", str(concurrency),
                "--warmups", "0", "--timeout", "4", "--output", str(output), *extra,
            ], cwd=ROOT, env=env, capture_output=True, text=True, timeout=15)
            self.assertEqual(proc.returncode, expected_exit, proc.stdout + proc.stderr)
            self.assertTrue(output.is_file(), "CLI did not write request records\n" + proc.stdout + proc.stderr)
            run = json.loads(output.read_text(encoding="utf-8"))
            imported = subprocess.run([
                "node", "--input-type=module", "-e", """
                import { readFileSync } from 'node:fs'
                import { summarizeBenchmark, validateBenchmark } from './src/data/inference/state.ts'
                const run = validateBenchmark(JSON.parse(readFileSync(process.argv[1], 'utf8')))
                process.stdout.write(JSON.stringify(summarizeBenchmark(run)))
                """, str(output),
            ], cwd=ROOT, capture_output=True, text=True, timeout=10)
            self.assertEqual(imported.returncode, 0, imported.stdout + imported.stderr)
            return run, json.loads(imported.stdout)

    def test_closed_loop_enforces_bound_and_refills_after_completion(self):
        with completion_server() as (url, bodies, peak):
            run, summary = self.run_benchmark(url, count=6, concurrency=2)
            self.assertEqual(peak(), 2)
            self.assertEqual(len(bodies), 6)
        rows = run["requests"]
        initial = sorted(rows, key=lambda row: row["sentMs"])[:2]
        later = sorted(rows, key=lambda row: row["sentMs"])[2:]
        self.assertIsNone(run["requestRate"])
        self.assertTrue(all(row["scheduledMs"] <= row["sentMs"] for row in rows))
        self.assertGreaterEqual(min(row["scheduledMs"] for row in later), min(row["endMs"] for row in initial))
        self.assertEqual(summary["ok"], 6)
        self.assertTrue(all(body["stream"] and body["stream_options"]["include_usage"] for body in bodies))

    def test_open_loop_keeps_seeded_poisson_schedule_during_worker_queueing(self):
        rate = 500
        with completion_server() as (url, _, peak):
            run, _ = self.run_benchmark(url, count=6, concurrency=2, extra=("--request-rate", str(rate)))
            self.assertEqual(peak(), 2)
        expected = 0.0
        rng = random.Random(17)
        rows = run["requests"]
        self.assertEqual(run["requestRate"], rate)
        for index, row in enumerate(rows):
            if index:
                expected += rng.expovariate(rate) * 1000
            self.assertAlmostEqual(row["scheduledMs"], expected, places=8)
            self.assertGreaterEqual(row["sentMs"], row["scheduledMs"])
        client_queue = [row["sentMs"] - row["scheduledMs"] for row in rows]
        self.assertGreater(max(client_queue), 35)

    def test_usage_and_last_output_are_independent_of_sse_chunk_count_and_done(self):
        with completion_server() as (url, _, _):
            run, summary = self.run_benchmark(url, count=1)
        row = run["requests"][0]
        self.assertEqual(run["outputTokens"], 6)
        self.assertEqual(row["inputTokens"], 9)
        self.assertEqual(row["outputTokens"], 5)
        self.assertEqual(len(row["chunkTimesMs"]), 2)
        self.assertEqual(row["firstMs"], row["chunkTimesMs"][0])
        self.assertEqual(row["lastOutputMs"], row["chunkTimesMs"][-1])
        self.assertGreater(row["endMs"] - row["lastOutputMs"], 25)
        self.assertAlmostEqual(summary["tpotP50"], (row["lastOutputMs"] - row["firstMs"]) / 4)

    def test_protocol_and_http_errors_are_readable_failed_rows(self):
        with completion_server(("missing-usage", "http-error", "early-close", "ok")) as (url, _, _):
            run, summary = self.run_benchmark(url, count=4, expected_exit=1)
        rows = run["requests"]
        self.assertEqual([row["status"] for row in rows], ["failed", "failed", "failed", "ok"])
        for row, description in zip(rows[:3], ("token usage", "HTTP Error 503", "without [DONE]")):
            self.assertIn(description, row["error"])
            self.assertEqual(row["outputTokens"], 0)
        self.assertEqual(summary["failed"], 3)
        self.assertEqual(summary["ok"], 1)

    def test_truncated_transfer_encoding_fails_only_the_affected_request(self):
        with completion_server(("truncated-chunk", "ok")) as (url, _, _):
            run, summary = self.run_benchmark(url, count=2, expected_exit=1)
        self.assertEqual([row["status"] for row in run["requests"]], ["failed", "ok"])
        self.assertEqual(summary["failed"], 1)

    def test_boolean_usage_is_a_failed_row_and_run_still_imports(self):
        with completion_server(("boolean-usage", "ok")) as (url, _, _):
            run, summary = self.run_benchmark(url, count=2, expected_exit=1)
        self.assertEqual([row["status"] for row in run["requests"]], ["failed", "ok"])
        self.assertIn("token usage", run["requests"][0]["error"])
        self.assertEqual(summary["failed"], 1)

    def test_cold_prompts_repeat_with_seed_and_warmup_repeats_exact_prefix(self):
        prompts = []
        for _ in range(2):
            with completion_server() as (url, bodies, _):
                self.run_benchmark(url, count=3)
                prompts.append([body["prompt"] for body in bodies])
        self.assertEqual(prompts[0], prompts[1])
        self.assertEqual(len({tuple(prompt) for prompt in prompts[0]}), 3)
        self.assertTrue(all(len(prompt) == 4 and all(100 <= token <= 1000 for token in prompt) for prompt in prompts[0]))
        with completion_server() as (url, bodies, _):
            run, _ = self.run_benchmark(url, count=3, extra=("--cache", "warm", "--warmups", "1"))
        self.assertEqual(len(bodies), 4)
        self.assertTrue(all(body["prompt"] == bodies[0]["prompt"] for body in bodies))
        self.assertEqual(len(run["requests"]), 3)


if __name__ == "__main__":
    unittest.main()
