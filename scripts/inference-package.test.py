from pathlib import Path
import unittest
from zipfile import ZipFile

class PackageTests(unittest.TestCase):
 def test_download_contains_every_dependency_file_used_by_tutorials(self):
  root=Path(__file__).resolve().parents[1]
  with ZipFile(root/'public/experiments/inference.zip') as archive:
   self.assertIsNone(archive.testzip())
   names=set(archive.namelist())
   required={'inference/gpu/requirements-vllm.lock','inference/gpu/requirements-sglang.lock','inference/gpu/benchmark.py','inference/gpu/launch_pd.py','inference/gpu/pd_proxy.py','inference/gpu/README.md'}
   self.assertTrue(required<=names,sorted(required-names))
   self.assertTrue(all('/../' not in n and '/.venv/' not in n and '__pycache__' not in n for n in names))
   self.assertEqual(archive.read('inference/results.json'),(root/'public/experiments/inference-comparison.json').read_bytes())
   for name in required:
    self.assertEqual(archive.read(name),(root/'examples'/name).read_bytes(),name)
if __name__=='__main__':unittest.main()
