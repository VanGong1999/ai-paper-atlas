"""Offline failure regressions; run with the source audit Python environment."""
import importlib.util
import json
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch

ROOT = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location("source_archive", ROOT / "scripts/pretraining-sources.py")
archive = importlib.util.module_from_spec(spec)
spec.loader.exec_module(archive)


class RefreshTests(unittest.TestCase):
    def setUp(self):
        self.previous = json.loads(archive.CORPUS.read_text())[0]
        self.source = next(s for s in archive.seed_sources() if s["id"] == self.previous["id"])
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.output = patch.object(archive, "OUTPUT", Path(self.temp.name))
        self.output.start()
        self.addCleanup(self.output.stop)

    def test_fresh_checkout_reuses_valid_pin_without_network_or_ignored_cache(self):
        with patch.object(archive, "pinned_metadata", side_effect=OSError("offline")) as remote:
            result, audit = archive.process_one(self.source, self.previous, False)
        self.assertEqual(result["status"], "available")
        self.assertEqual(result["pdfPath"], self.previous["pdfPath"])
        self.assertEqual(result["sha256"], self.previous["sha256"])
        remote.assert_not_called()
        self.assertTrue((Path(self.temp.name) / 'text' / 'attention.txt').is_file())

    def test_failed_refresh_retains_verified_old_pin_and_records_separate_failure(self):
        with patch.object(archive, "pinned_metadata", side_effect=OSError("offline")), patch.object(archive.time, "sleep"):
            result, audit = archive.process_one(self.source, self.previous, True)
        self.assertEqual(result["status"], "available")
        for key in ["pdfPath", "version", "sha256", "pages"]:
            self.assertEqual(result[key], self.previous[key])
        self.assertIn("offline", audit["error"])
        self.assertTrue(audit["retainedPrevious"])

    def test_corrupt_previous_pin_is_not_preserved_as_available(self):
        broken = dict(self.previous, sha256="0" * 64)
        with patch.object(archive, "pinned_metadata", side_effect=OSError("offline")), patch.object(archive.time, "sleep"):
            result, _ = archive.process_one(self.source, broken, True)
        self.assertEqual(result["status"], "unavailable")


if __name__ == "__main__":
    unittest.main()
