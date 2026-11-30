import unittest

import numpy as np

from attention import attention, make_model, run_cached, run_recompute
from scheduler import Request, summarize, simulate
from run_experiments import measure


class CacheTests(unittest.TestCase):
    def test_causal_mask_excludes_future_value(self):
        query = np.ones((1, 2, 1), dtype=np.float32)
        key = np.zeros_like(query)
        value = np.array([[[2], [8]]], dtype=np.float32)
        np.testing.assert_array_equal(attention(query, key, value, causal=True), [[2], [5]])


    def test_cached_outputs_match_full_causal_outputs_at_every_decode_step(self):
        model = make_model(width=16, heads=4, seed=83)
        prompt = np.random.default_rng(14).normal(size=(19, 16)).astype(np.float32)
        full = run_recompute(model, prompt, 8)
        cached = run_cached(model, prompt, 8)
        self.assertEqual(cached.outputs.shape, (8, 16))
        self.assertTrue(np.isfinite(cached.outputs).all())
        self.assertTrue(np.isfinite(full.outputs).all())
        np.testing.assert_allclose(cached.outputs, full.outputs, rtol=1e-5, atol=1e-6, equal_nan=False)
        self.assertEqual(cached.kv_bytes, 2 * (19 + 7) * 16 * 4)
        self.assertEqual(len(cached.token_times_ms), 8)
        self.assertTrue(all(a <= b for a, b in zip(cached.token_times_ms, cached.token_times_ms[1:])))

    def test_one_output_uses_prompt_and_returns_no_decode_interval(self):
        model = make_model(width=8, heads=2, seed=3)
        result = run_cached(model, np.ones((3, 8), dtype=np.float32), 1)
        self.assertEqual(result.outputs.shape, (1, 8))
        self.assertEqual(len(result.token_times_ms), 1)

    def test_invalid_workload_does_not_create_a_zero_output_trace(self):
        model = make_model(width=8, heads=2, seed=3)
        with self.assertRaises(ValueError):
            run_cached(model, np.ones((3, 8), dtype=np.float32), 0)


class SchedulerTests(unittest.TestCase):
    def test_exported_traces_identify_the_last_output_event(self):
        model = make_model(width=8, heads=2, seed=3)
        run, _, _ = measure(run_cached, model, np.ones((3, 8), dtype=np.float32), 3, 1, 0, 'CPU fixture', 'fixture', 'fixed')
        self.assertEqual(run['requests'][0]['lastOutputMs'], run['requests'][0]['endMs'])
        trace = simulate([Request('A', 0, 2)], slots=1, tick_ms=10, continuous=True)[0]
        self.assertEqual(trace['lastOutputMs'], 20)
    def test_static_batch_waits_for_longer_neighbor_to_retire(self):
        requests = [Request('A', 0, 5), Request('B', 0, 1), Request('C', 10, 2)]
        static = simulate(requests, slots=2, tick_ms=10, continuous=False)
        continuous = simulate(requests, slots=2, tick_ms=10, continuous=True)
        self.assertEqual(static[-1]['firstMs'], 60)
        self.assertEqual(continuous[-1]['firstMs'], 20)
        self.assertEqual(sum(item['outputTokens'] for item in static), 8)
        self.assertEqual(sum(item['outputTokens'] for item in continuous), 8)

    def test_single_output_does_not_enter_tpot_and_errors_remain_in_arrivals(self):
        requests = [
            {'id': 'ok1', 'sentMs': 0, 'firstMs': 5, 'endMs': 5, 'outputTokens': 1, 'status': 'ok'},
            {'id': 'ok2', 'sentMs': 0, 'firstMs': 10, 'endMs': 40, 'outputTokens': 3, 'status': 'ok'},
            {'id': 'bad', 'sentMs': 0, 'firstMs': None, 'endMs': 20, 'outputTokens': 0, 'status': 'failed'},
            {'id': 'cancel', 'sentMs': 0, 'firstMs': 5, 'endMs': 25, 'outputTokens': 1, 'status': 'cancelled'},
        ]
        summary = summarize(requests, ttft_slo_ms=10, tpot_slo_ms=10)
        self.assertEqual(summary['eligibleTpot'], 1)
        self.assertEqual(summary['p95TpotMs'], 15)
        self.assertEqual(summary['sloShareOfArrivals'], 0.25)
        self.assertEqual(summary['successfulOutputTokens'], 4)
        self.assertEqual(summary['goodputReqPerSecond'], 25)


if __name__ == '__main__':
    unittest.main()
