"""Regression checks for the CPU teaching labs."""
from pathlib import Path
from tempfile import TemporaryDirectory
import unittest

import torch
from torch.nn import functional as F

from runtime import configure_cpu


class TextLabTests(unittest.TestCase):
    def setUp(self):
        import text_train

        self.lab = text_train
        self.config = text_train.TextConfig.smoke()
        configure_cpu(self.config.seed)

    def test_split_is_document_disjoint_and_eval_counts_each_target_once(self):
        corpus = self.lab.load_corpus(self.lab.DEFAULT_CORPUS, self.config)
        self.assertTrue(set(corpus.train_ids).isdisjoint(corpus.validation_ids))
        self.assertEqual(len(corpus.train_ids) + len(corpus.validation_ids), len(corpus.documents))

        expected = sum(len(corpus.documents[doc_id]) - 1 for doc_id in corpus.validation_ids)
        targets = corpus.eval_windows[list(corpus.validation_ids)[0]][1]
        self.assertGreater(targets.numel(), 0)
        actual = sum(
            int((corpus.eval_windows[doc_id][1] != self.lab.IGNORE_INDEX).sum())
            for doc_id in corpus.validation_ids
        )
        self.assertEqual(actual, expected)
        self.assertTrue(set(corpus.train_windows) == set(corpus.train_ids))

    def test_future_tokens_cannot_change_prefix_logits(self):
        model = self.lab.CausalTransformer(self.config).eval()
        first = torch.tensor([[1, 2, 3, 4, 5, 6]])
        second = torch.tensor([[1, 2, 3, 220, 221, 222]])
        with torch.no_grad():
            first_logits, second_logits = model(first), model(second)
        torch.testing.assert_close(first_logits[:, :3], second_logits[:, :3], rtol=0, atol=0)
        self.assertFalse(torch.equal(first_logits[:, 3:], second_logits[:, 3:]))

    def test_causal_loss_has_finite_nonzero_gradients(self):
        model = self.lab.CausalTransformer(self.config)
        inputs = torch.tensor([[10, 20, 30], [18, 17, 16]])
        targets = torch.tensor([[20, 30, 40], [17, 16, 15]])
        loss = self.lab.token_loss(model(inputs), targets)
        self.assertTrue(torch.isfinite(loss))
        loss.backward()
        for parameter in model.parameters():
            self.assertIsNotNone(parameter.grad)
            self.assertTrue(torch.isfinite(parameter.grad).all())
        self.assertGreater(float(model.token_embedding.weight.grad.norm()), 0)

    def test_resume_matches_uninterrupted_parameters_optimizer_rng_and_sample(self):
        lab = self.lab
        with TemporaryDirectory() as directory:
            base = Path(directory)
            continuous = lab.train_text(self.config, 5, base / "continuous")
            lab.train_text(self.config, 2, base / "interrupted")
            checkpoint = base / "interrupted" / lab.CHECKPOINT_NAME
            resumed = lab.train_text(self.config, 5, base / "resumed", resume=checkpoint)

            full_state = lab.load_checkpoint(base / "continuous" / lab.CHECKPOINT_NAME)
            resumed_state = lab.load_checkpoint(base / "resumed" / lab.CHECKPOINT_NAME)

        for key in ("model", "optimizer", "torch_rng", "batch_rng"):
            torch.testing.assert_close(full_state[key], resumed_state[key], rtol=0, atol=0)
        self.assertEqual(full_state["completed_steps"], resumed_state["completed_steps"])
        self.assertEqual(full_state["windows_seen"], resumed_state["windows_seen"])
        self.assertEqual(full_state["split"], resumed_state["split"])
        self.assertEqual(continuous["curve"][-1], resumed["curve"][-1])
        self.assertEqual(continuous["sample"], resumed["sample"])

    def test_resume_rejects_changed_corpus_even_with_same_document_count(self):
        lab = self.lab
        with TemporaryDirectory() as directory:
            base = Path(directory)
            lab.train_text(self.config, 1, base)
            changed = base / "changed.txt"
            changed.write_bytes(lab.DEFAULT_CORPUS.read_bytes().replace(b"the ", b"one ", 1))
            with self.assertRaisesRegex(ValueError, "corpus|split"):
                lab.train_text(
                    self.config, 2, base, corpus_path=changed, resume=base / lab.CHECKPOINT_NAME
                )


class MultimodalLabTests(unittest.TestCase):
    def setUp(self):
        import multimodal_train

        self.lab = multimodal_train
        configure_cpu(41)

    def test_all_heldout_compositions_are_scored_and_use_train_tokens(self):
        lab = self.lab
        data = lab.make_data(seed=41, train_per_class=3, validation_per_class=2)
        self.assertEqual(len(data.train_compositions), 8)
        self.assertEqual(len(data.validation_compositions), 8)
        self.assertTrue(set(data.train_compositions).isdisjoint(data.validation_compositions))
        self.assertEqual(data.train_images.shape, (8, 3, 3, 24, 24))
        self.assertEqual(data.validation_images.shape, (8, 2, 3, 24, 24))
        for composition in data.validation_compositions:
            self.assertTrue(set(composition.caption.split()).issubset(data.vocab))
        with torch.no_grad():
            scores, labels = lab.heldout_scores(lab.DualEncoder(len(data.vocab)), data)
        self.assertEqual(scores.shape, (16, 8))
        self.assertEqual(labels.tolist(), [index for index in range(8) for _ in range(2)])

    def test_normalized_encoders_receive_finite_gradients_from_both_directions(self):
        lab = self.lab
        data = lab.make_data(seed=41, train_per_class=2, validation_per_class=1)
        model = lab.DualEncoder(len(data.vocab))
        images = model.encode_image(data.train_images[:, 0])
        text = model.encode_text(data.train_tokens)
        torch.testing.assert_close(images.norm(dim=1), torch.ones(8))
        torch.testing.assert_close(text.norm(dim=1), torch.ones(8))
        loss = lab.contrastive_loss(model.scaled_similarity(images, text))
        self.assertTrue(torch.isfinite(loss))
        loss.backward()
        for name, parameter in model.named_parameters():
            self.assertIsNotNone(parameter.grad, name)
            self.assertTrue(torch.isfinite(parameter.grad).all(), name)
            self.assertGreater(float(parameter.grad.norm()), 0, name)

    def test_retrieval_uses_composition_matches_in_both_directions(self):
        scores = torch.tensor([[0.7, 0.8], [0.9, 0.2], [0.1, 0.6], [0.3, 0.4]])
        labels = torch.tensor([0, 0, 1, 1])
        image_to_text, text_to_image = self.lab.retrieval_at_one(scores, labels)
        self.assertEqual(image_to_text, 0.75)
        self.assertEqual(text_to_image, 0.5)

    def test_symmetric_loss_averages_row_and_column_cross_entropy(self):
        scores = torch.tensor([[0.2, 0.3], [0.0, 0.7]])
        labels = torch.arange(2)
        expected = (F.cross_entropy(scores, labels) + F.cross_entropy(scores.T, labels)) / 2
        torch.testing.assert_close(self.lab.contrastive_loss(scores), expected)


if __name__ == "__main__":
    unittest.main()
