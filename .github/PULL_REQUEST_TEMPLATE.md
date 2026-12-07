## Welcome — thank you for contributing

PRs that improve docs, examples, the ink demo, install/DX, or human-facing UX are especially welcome on this fork.
If the change belongs in the core runtime/prompt, prefer opening it on [microsoft/FreeHand](https://github.com/microsoft/FreeHand) and linking both ways.

## Linked issue

<!-- Fixes #<number>, or note briefly why this small fix does not need a prior issue. -->

## What changed (Before / After)

<!-- Describe in a few short sentences of your own words:
- Before: what happens today?
- After: what changes for the user? -->

## Visual proof (UI / TUI / Web / Desktop / export / demo changes)

<!-- Attach a before/after screenshot, terminal snippet, or short recording. Write "N/A" for backend-only changes. -->

## How you verified it

<!-- Tests you added or ran, plus any manual verification you performed. -->

## AI disclosure & checklist

- [ ] AI disclosure: <!-- write "No AI used" or "AI-assisted (personally tested and verified)" -->
- [ ] `uv run pyflakes src tests .github/scripts` prints nothing and relevant tests pass locally (Fork CI runs on every push)
- [ ] Left upstream `CHANGELOG.md` untouched; note fork-only changes in `FORK_CHANGELOG.md` when useful
- [ ] No change to what the model sees (prompt, tool descriptions, status line, notes), or benchmark evidence attached
- [ ] `src/freehand/runtime/` still uses only the standard library and imports on Python 3.9
- [ ] If you changed `pen.js` / `ink.js`, you refreshed `demo/pen.js` and `demo/ink.js` (they must `cmp` equal)
