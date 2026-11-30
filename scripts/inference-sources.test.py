import importlib.util
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch

import pymupdf

SPEC = importlib.util.spec_from_file_location("inference_sources", Path(__file__).with_name("inference-sources.py"))
SOURCES = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(SOURCES)

SOURCE = {"id": "fixture", "title": "Fixture: Verified PDF", "kind": "paper", "arxivId": "2401.12345", "version": "v2"}


def fixture(path, title="Fixture: Verified PDF", stamp="2401.12345v2", body="Second page content"):
    path.parent.mkdir(parents=True, exist_ok=True)
    with pymupdf.open() as document:
        document.new_page().insert_text((40, 40), f"{title}\narXiv:{stamp}\nFirst page content")
        document.new_page().insert_text((40, 40), body)
        document.save(path)


def recorded_fixture(public):
    pdf_path = Path("article/inference/2401.12345v2.pdf")
    text_path = Path("article/inference/text-index/fixture.json")
    fixture(public / pdf_path)
    metadata, pages = SOURCES.inspect_pdf(public / pdf_path, SOURCE)
    SOURCES.write_json(public / text_path, {"sourceId": "fixture", "pages": pages})
    return {**SOURCE, **metadata, "status": "available", "pdfPath": str(pdf_path), "textPath": str(text_path)}


class SourceArchiveTests(unittest.TestCase):
    def test_validates_identity_and_extracts_one_based_pages(self):
        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory) / "valid.pdf"
            fixture(path)
            metadata, pages = SOURCES.inspect_pdf(path, SOURCE)
            self.assertEqual(metadata["pages"], 2)
            self.assertRegex(metadata["sha256"], r"^[a-f0-9]{64}$")
            self.assertEqual([page["page"] for page in pages], [1, 2])
            self.assertIn("Second page content", pages[1]["text"])

    def test_rejects_wrong_title_wrong_revision_and_non_pdf_bytes(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            fixture(root / "title.pdf", title="Different Research")
            fixture(root / "revision.pdf", stamp="2401.12345v1")
            (root / "html.pdf").write_text("<html>gateway</html>")
            for name, reason in [("title", "title"), ("revision", "watermark"), ("html", "signature")]:
                with self.subTest(name=name), self.assertRaisesRegex(ValueError, reason):
                    SOURCES.inspect_pdf(root / f"{name}.pdf", SOURCE)

    def test_failed_refresh_keeps_verified_pdf_and_text(self):
        with tempfile.TemporaryDirectory() as directory:
            public = Path(directory)
            pdf = public / "article/inference/2401.12345v2.pdf"
            fixture(pdf)
            metadata, pages = SOURCES.inspect_pdf(pdf, SOURCE)
            text_path = pdf.parent / "text-index/fixture.json"
            SOURCES.write_json(text_path, {"sourceId": "fixture", "pages": pages})
            old_pdf, old_text = pdf.read_bytes(), text_path.read_bytes()
            old = {
                **SOURCE, **metadata, "status": "available",
                "pdfPath": str(pdf.relative_to(public)), "textPath": str(text_path.relative_to(public))
            }
            descriptor = {**SOURCE, "pdfUrl": "https://example.org/fixture.pdf"}
            with patch.object(SOURCES, "download", side_effect=OSError("test offline")):
                refreshed = SOURCES.refresh(descriptor, old, public=public, refresh=True)
            self.assertEqual(refreshed["status"], "available")
            self.assertEqual(refreshed["sha256"], metadata["sha256"])
            self.assertIn("test offline", refreshed["error"])
            self.assertEqual(pdf.read_bytes(), old_pdf)
            self.assertEqual(text_path.read_bytes(), old_text)

    def test_publish_failure_after_text_write_keeps_previous_revision_readable(self):
        with tempfile.TemporaryDirectory() as directory:
            public = Path(directory)
            old = recorded_fixture(public)
            before = (public / old["textPath"]).read_bytes()
            descriptor = {**SOURCE, "version": "v3", "pdfUrl": "https://example.org/fixture-v3.pdf"}
            replace = Path.replace

            def interrupted_replace(source, target):
                if target.suffix == ".pdf":
                    raise OSError("interrupted after preparing updated text")
                return replace(source, target)

            def next_revision(url, path):
                fixture(path, stamp="2401.12345v3", body="Revision three changes the text")

            with patch.object(SOURCES, "download", side_effect=next_revision), patch.object(Path, "replace", interrupted_replace):
                result = SOURCES.refresh(descriptor, old, public=public, refresh=True)

            self.assertEqual(result["status"], "available")
            self.assertEqual(result["version"], "v2")
            self.assertIn("interrupted", result["error"])
            self.assertEqual((public / old["textPath"]).read_bytes(), before)
            SOURCES.verify_record(public, old)

    def test_changed_bytes_of_the_same_revision_use_a_distinct_generation(self):
        with tempfile.TemporaryDirectory() as directory:
            public = Path(directory)
            old = recorded_fixture(public)
            descriptor = {**SOURCE, "pdfUrl": "https://example.org/fixture-v2.pdf"}

            def regenerated(url, path):
                fixture(path, body="New bytes from the same versioned URL")

            with patch.object(SOURCES, "download", side_effect=regenerated):
                new = SOURCES.refresh(descriptor, old, public=public, refresh=True)

            self.assertEqual(new["status"], "available")
            self.assertEqual(new["version"], old["version"])
            self.assertNotEqual(new["sha256"], old["sha256"])
            self.assertNotEqual(new["pdfPath"], old["pdfPath"])
            self.assertNotEqual(new["textPath"], old["textPath"])
            SOURCES.verify_record(public, old)
            SOURCES.verify_record(public, new)

    def test_catalog_publish_failure_restores_previous_manifest(self):
        with tempfile.TemporaryDirectory() as directory:
            public = Path(directory)
            corpus = public / "corpus.json"
            manifest = public / "article/inference/text-index/manifest.json"
            old = recorded_fixture(public)
            SOURCES.write_json(corpus, [old])
            SOURCES.write_json(manifest, SOURCES.manifest_for([old]))
            write_json = SOURCES.write_json

            def interrupted_write(path, value):
                if path == corpus:
                    raise OSError("catalog write failed")
                write_json(path, value)

            with patch.object(SOURCES, "write_json", side_effect=interrupted_write):
                with self.assertRaisesRegex(OSError, "catalog write failed"):
                    SOURCES.publish_snapshot([], corpus, manifest)
            self.assertEqual(SOURCES.read_json(corpus), [old])
            self.assertEqual(SOURCES.read_json(manifest), SOURCES.manifest_for([old]))

    def test_interrupted_metadata_commit_can_rebuild_manifest_from_corpus(self):
        with tempfile.TemporaryDirectory() as directory:
            public = Path(directory)
            corpus = public / "corpus.json"
            manifest = public / "article/inference/text-index/manifest.json"
            old = recorded_fixture(public)
            SOURCES.write_json(corpus, [old])
            # Represents the phase after the manifest rename and before the corpus commit.
            SOURCES.write_json(manifest, {"sources": []})
            SOURCES.repair_manifest(SOURCES.read_json(corpus), public=public)
            self.assertEqual(SOURCES.read_json(manifest), SOURCES.manifest_for([old]))
            SOURCES.verify_record(public, old)


if __name__ == "__main__":
    unittest.main()
