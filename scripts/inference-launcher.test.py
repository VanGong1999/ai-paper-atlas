import importlib.util
from pathlib import Path
import unittest
from unittest.mock import patch

spec=importlib.util.spec_from_file_location('launcher',Path(__file__).resolve().parents[1]/'examples/inference/gpu/launch_pd.py')
launcher=importlib.util.module_from_spec(spec)
spec.loader.exec_module(launcher)

class DeviceTests(unittest.TestCase):
 def test_inherited_visible_ordinals_and_uuids_are_not_overridden(self):
  envs=launcher.child_environments({'CUDA_VISIBLE_DEVICES':'2,3','OTHER':'kept'})
  self.assertEqual([x['CUDA_VISIBLE_DEVICES'] for x in envs],['2','3'])
  self.assertTrue(all(x['OTHER']=='kept' for x in envs))
  envs=launcher.child_environments({'CUDA_VISIBLE_DEVICES':'GPU-alpha, GPU-beta'})
  self.assertEqual([x['CUDA_VISIBLE_DEVICES'] for x in envs],['GPU-alpha','GPU-beta'])
  self.assertEqual([x['CUDA_VISIBLE_DEVICES'] for x in launcher.child_environments({})],['0','1'])
 def test_fewer_than_two_visible_devices_fails_before_spawning(self):
  for value in ['', '-1', '2', '2,2']:
   with self.subTest(value=value),self.assertRaises(ValueError):launcher.child_environments({'CUDA_VISIBLE_DEVICES':value})
 def test_cleanup_also_terminates_owned_workers_after_their_parent_exited(self):
  class Child:
   pid=1234567
   def poll(self):return 0
   def wait(self,timeout=None):return 0
  with patch.object(launcher.os,'killpg') as kill:
   launcher.stop_children([Child()])
  kill.assert_called_once_with(1234567,launcher.signal.SIGTERM)
if __name__=='__main__':unittest.main()
