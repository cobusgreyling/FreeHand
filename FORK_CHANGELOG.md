# Fork changelog

Changes unique to [cobusgreyling/FreeHand](https://github.com/cobusgreyling/FreeHand). Upstream product history stays in [CHANGELOG.md](CHANGELOG.md).

## 2026-12-07 — Five approved improvements

1. **README** — Five-minute quickstart plus Mermaid architecture diagrams; link to [docs/architecture.md](docs/architecture.md).
2. **Live ink demo** — `demo/` static app (pen stroke scrub/replay) deployable to GitHub Pages without cloning.
3. **CI on every push** — `.github/workflows/fork-ci.yml` runs lint, JS checks, ink unit tests, and packaging tests on all pushes/PRs; `pages-demo.yml` publishes `demo/`.
4. **Ink convenience wrappers** — `src/freehand/web/ink.js` (`stroke`, `animate`, `writeLayered`, `animateLayered`) over raw `freehandPen`.
5. **Contributor templates** — Inviting PR template, docs/examples issue form, and contact links for upstream + demo.

## 2026-12-07 — Practitioner on-ramp

- Documented fork identity and sync policy in `FORK.md`.
- Reworked the English `README.md` with a clearer value proposition and links to fork docs/examples.
- Added `docs/getting-started.md`, `docs/when-to-use.md`, and `docs/recipes.md`.
- Added `examples/` with sample configs, task prompts, AGENTS/skill templates, headless scripts, and a fork-aware Dockerfile.
- Pointed `install.sh`, `freehand update` git source, and package homepage/issues URLs at this fork.
