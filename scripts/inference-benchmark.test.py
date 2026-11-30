import importlib.util
import unittest
import concurrent.futures
import threading
import time
from pathlib import Path
spec=importlib.util.spec_from_file_location('inference_benchmark',Path(__file__).resolve().parents[1]/'examples/inference/gpu/benchmark.py')
bench=importlib.util.module_from_spec(spec)
spec.loader.exec_module(bench)

class StreamTests(unittest.TestCase):
 def test_usage_is_token_count_not_chunk_count(self):
  lines=[b': keepalive\n',b'data: {"choices":[{"text":"hello world"}]}\n',b'\n',b'data: {"choices":[{"text":" again"}]}\n',b'data: {"choices":[],"usage":{"prompt_tokens":16,"completion_tokens":5}}\n',b'data: [DONE]\n']
  ticks=iter([10.,20.])
  data=bench.parse_stream(lines,lambda:next(ticks))
  self.assertEqual(data['outputTokens'],5)
  self.assertEqual(data['chunkTimesMs'],[10.,20.])
  self.assertEqual(data['inputTokens'],16)
 def test_missing_usage_is_not_guessed(self):
  with self.assertRaisesRegex(ValueError,'usage'):
   bench.parse_stream([b'data: {"choices":[{"text":"many words"}]}\n',b'data: [DONE]\n'],lambda:1.)
 def test_empty_and_usage_only_chunks_are_not_first_output(self):
  data=bench.parse_stream([b'data: {"choices":[{"text":""}]}\n',b'data: {"choices":[{"text":"x"}]}\n',b'data: {"usage":{"prompt_tokens":2,"completion_tokens":1}}\n',b'data: [DONE]\n'],lambda:5.)
  self.assertEqual(data['chunkTimesMs'],[5.])
 def test_protocol_requires_done(self):
  with self.assertRaisesRegex(ValueError,'DONE'):
   bench.parse_stream([b'data: {"usage":{"prompt_tokens":2,"completion_tokens":0}}\n'],lambda:0.)
 def test_non_object_json_is_a_protocol_error(self):
  with self.assertRaises(ValueError):
   bench.parse_stream([b'data: []\n'],lambda:0.)
 def test_seeded_workloads_match_across_frameworks(self):
  a=bench.make_prompts(4,32,'cold',7)
  self.assertEqual(a,bench.make_prompts(4,32,'cold',7))
  self.assertNotEqual(a[0],a[1])
  warm=bench.make_prompts(4,32,'warm',7)
  self.assertEqual(warm[0],warm[1])
 def test_closed_loop_does_not_build_a_hidden_client_queue(self):
  lock=threading.Lock()
  class CountedPool:
   def __init__(self):
    self.executor=concurrent.futures.ThreadPoolExecutor(max_workers=2)
    self.pending=0
    self.peak=0
   def submit(self,fn,*args):
    with lock:
     self.pending+=1
     self.peak=max(self.peak,self.pending)
    future=self.executor.submit(fn,*args)
    def completed(_):
     with lock:self.pending-=1
    future.add_done_callback(completed)
    return future
  pool=CountedPool()
  def work(item,scheduled):
   time.sleep(.002)
   return item
  try:
   futures=bench.closed_loop(pool,list(range(12)),work,time.perf_counter,2)
   self.assertEqual([f.result() for f in futures],list(range(12)))
   self.assertLessEqual(pool.peak,2)
  finally:pool.executor.shutdown()

if __name__=='__main__':unittest.main()
