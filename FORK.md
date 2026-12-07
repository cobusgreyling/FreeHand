# About this fork

This repository is a **public, MIT-licensed fork** of [microsoft/FreeHand](https://github.com/microsoft/FreeHand), maintained by [Cobus Greyling](https://github.com/cobusgreyling).

It is **not** an official Microsoft product and is **not** affiliated with or endorsed by Microsoft.

## Why this fork exists

Upstream Freehand is an excellent research harness: a ~200-word runtime prompt, one `bash` tool, model-owned context, and a meter. What practitioners still need after the paper lands is a sharper on-ramp:

- a clear **value proposition** and when *not* to use Freehand
- a **first-hour guide** that gets you from zero to a trusted session
- **copy-paste recipes** for headless runs, CI, gateways, and containers
- **example configs, prompts, AGENTS.md templates, and skills** that show the intended loop without adding model-side policy

This fork keeps Freehand’s design rule — **minimal for the model, complete for the human** — and invests in the human-facing side of that bargain.

## What stays upstream

| Keep from Microsoft FreeHand | Why |
|---|---|
| Runtime loop, `prompt.md`, tool surface | Changing what the model sees changes benchmark behaviour |
| No plan mode / todo tool / approval prompts | Those decide for the model; out of scope here too |
| Official desktop installers & release binaries | Published on [microsoft/FreeHand releases](https://github.com/microsoft/FreeHand/releases) |
| Paper results and AgentOpt lineage | Cite and link upstream; do not rebrand the research |

## What this fork adds

- Stronger English README with fork identity and a practitioner value prop
- [docs/getting-started.md](docs/getting-started.md) — first session in under an hour
- [docs/when-to-use.md](docs/when-to-use.md) — Freehand vs traditional harnesses
- [docs/recipes.md](docs/recipes.md) — headless, CI, gateway, container, review loops
- [examples/](examples/) — configs, prompts, AGENTS templates, skills, scripts, Dockerfile
- Install / update defaults that point at **this** GitHub repo (`cobusgreyling/FreeHand`)
- [FORK_CHANGELOG.md](FORK_CHANGELOG.md) — fork-only history (upstream `CHANGELOG.md` is left alone for clean merges)

## Relationship to upstream

1. Prefer rebasing or merging `microsoft/FreeHand` `main` regularly.
2. Put fork-only docs and examples under paths that are easy to keep across merges (`FORK.md`, `examples/`, `docs/getting-started.md`, `docs/recipes.md`, `docs/when-to-use.md`, `FORK_CHANGELOG.md`).
3. Open behaviour fixes upstream when they belong there; keep opinionated practitioner material here.
4. For product bugs in the core harness, check [microsoft/FreeHand issues](https://github.com/microsoft/FreeHand/issues) first.

## Install from this fork

```bash
curl -LsSf https://raw.githubusercontent.com/cobusgreyling/FreeHand/main/install.sh | sh
# or
uv tool install --python 3.12 git+https://github.com/cobusgreyling/FreeHand
```

PyPI `freehand-ai` still tracks Microsoft’s published releases. Use git install when you want this fork’s docs, examples, and install defaults.

## License and trademarks

- Code remains **MIT**, Copyright (c) Microsoft Corporation — see [LICENSE](LICENSE).
- Fork documentation additions are also offered under MIT unless a file says otherwise.
- Do not imply Microsoft sponsorship. Follow [Microsoft Trademark & Brand Guidelines](https://www.microsoft.com/legal/intellectualproperty/trademarks/usage/general) for logos and names.
