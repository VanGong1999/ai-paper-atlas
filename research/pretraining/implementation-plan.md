# Pretraining topic implementation plan

**Goal:** Deliver the approved Chinese text/multimodal pretraining course, comparison atlas, source archive and CPU experiments.
**Architecture:** Independent lazy React topic using structured lessons, evidence-backed recipes and locally archived source metadata; pure deterministic teaching calculations; isolated Python experiments.
**Spec:** Approved 2026-11-29 conversation plan (73 baseline sources, 20 chapters, >=24 variants split >=12 text/12 multimodal, 8 labs, 2 CPU experiments).

## Global constraints
- Preserve seven existing workbenches and the interactive-paper-only catalog.
- Use existing checkout and a codex/ feature branch; no push or deploy.
- Cite original source versions and locators. Report missing, estimated, teaching and reported values distinctly.
- No fabricated benchmark ranks or comparisons across incompatible protocols.
- Support BASE_URL, keyboard, touch, reduced motion, light/dark and localStorage failures.
- Keep Python requirements separate from the browser application.

## Tasks
- [x] 1. Sources: fixed 73-entry corpus, metadata/version and PDF validation, resumable downloader, evidence-based >=24 model variants.
- [x] 2. Curriculum: 20 Chinese chapters, layered detail, original citations, worked examples, misconceptions and quizzes.
- [x] 3. Topic: lazy route, navigation/discovery, Learn/Compare/Labs/Checklist/Sources, citation drawer, search/filter/CSV and persistent progress.
- [x] 4. Browser labs: test pure calculations first, then implement eight interactive visual scenes and assumptions.
- [x] 5. CPU experiments: train tiny causal LM and synthetic contrastive encoders, test checkpoint resume, report measured runs.
- [x] 6. Verification: source/data invariants, targeted regression, root/subpath build, real browser theme/viewport/interactions, independent final review.

## Interfaces
Shared contracts: src/data/pretraining/types.ts. Source corpus: corpus.json (array). Model recipes: models.ts exports models. Lessons: lessons.ts exports lessons. Root owns types, UI, math and integration; source worker owns archive/downloader/corpus/models; curriculum worker owns lessons; experiment worker owns examples/pretraining.

## Review focus
Malformed URL/filter state, absent evidence, incompatible metrics, budget unit errors, and blocked browser storage.

## Progress
2026-11-29: Existing baseline build passes. Reuse current clean checkout per desktop instruction; branch codex/pretraining-topic. No worktree creation or publication. Independent tasks use parallel-agent skill with disjoint ownership; integration remains here. Existing default Python 3.15 lacks dependencies; use available python3.12 and uv in an isolated ignored environment.


## Completion record
2026-11-29: All six tasks complete. 73 PDFs (2,443 pages), 20 chapters / 100 sections, 33 recipes (17 text / 16 multimodal), 418 located recipe facts, 13 protocol-tagged observations, 8 web labs and 2 measured CPU experiments. Independent final review found three issues; regression tests reproduced and verified fixes for offline metadata preservation, chapter focus/scroll and slider range synchronization. See verification.md for final evidence. Work remains on codex/pretraining-topic with no push/deployment.

Ruling: Preserve the current checkout and use a feature branch, following the desktop workspace preference; no new worktree. Ruling: Execute disjoint source, curriculum and CPU experiment tasks using the parallel-agents skill, with UI/integration here. Ruling: Missing recipe fields stay explicitly marked as not extracted, rather than guessed or labeled undisclosed. Consequence: comparison coverage is intentionally incomplete where source extraction has not been performed.
