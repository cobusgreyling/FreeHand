<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/readme-header-dark.svg?v=bold-2">
    <img src="docs/assets/readme-header-light.svg?v=bold-2" alt="Freehand. Give the model a freehand!" width="640">
  </picture>
</p>

<p align="center">
  <a href="https://microsoft.github.io/FreeHand/"><img alt="Upstream project page" src="https://img.shields.io/badge/upstream-microsoft%2FFreeHand-FF8A2A?style=for-the-badge&labelColor=0B0B0C"></a>
  <a href="https://arxiv.org/abs/2612.02442"><img alt="arXiv" src="https://img.shields.io/badge/arXiv-2612.02442-FF4A4A?style=for-the-badge&logo=arxiv&logoColor=white&labelColor=0B0B0C"></a>
  <a href="https://pypi.org/project/freehand-ai/"><img alt="PyPI" src="https://img.shields.io/pypi/v/freehand-ai?style=for-the-badge&logo=pypi&logoColor=white&labelColor=0B0B0C&color=0E9FD8"></a>
  <a href="pyproject.toml"><img alt="Python 3.10+" src="https://img.shields.io/badge/python-3.10+-D43DD0?style=for-the-badge&logo=python&logoColor=white&labelColor=0B0B0C"></a>
  <a href="LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-3A78FF?style=for-the-badge&labelColor=0B0B0C"></a>
</p>

> **Fork notice.** This is a public MIT fork of [microsoft/FreeHand](https://github.com/microsoft/FreeHand), maintained by [Cobus Greyling](https://github.com/cobusgreyling). It is **not** an official Microsoft product and is **not** endorsed by Microsoft. See [FORK.md](FORK.md).

<p align="center"><b>English</b> · <a href="README.zh-CN.md">简体中文</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a> · <a href="README.fr.md">Français</a> · <a href="README.es.md">Español</a></p>

# Freehand

**The agent harness that leaves the decisions to the model — with a practitioner on-ramp.**

Freehand gives a frontier model a ~200-word runtime description, **one `bash` tool**, a context file the model edits itself, and a live **meter** for context, tokens, cost, and time. No plan mode. No approval prompts. No twenty-tool kitchen sink.

Against Codex, Claude Code, Gemini CLI, OpenCode, Pi and DeepSeek Harness — on five benchmarks with three model families — upstream Freehand scored highest and cost least in every setting they ran ([paper](https://arxiv.org/abs/2612.02442)).

**Use it with a frontier model.** With weaker models, traditional harnesses still win ([when to use](docs/when-to-use.md)).

[Five-minute quickstart](#five-minute-quickstart) · [Live ink demo](https://cobusgreyling.github.io/FreeHand/) · [Architecture](docs/architecture.md) · [Getting started](docs/getting-started.md) · [Recipes](docs/recipes.md) · [Examples](examples/) · [Usage](docs/usage.md) · [Paper](https://arxiv.org/abs/2612.02442) · [Upstream](https://github.com/microsoft/FreeHand) · [Fork notes](FORK.md)

> Alpha. **Freehand has no sandbox:** the model's commands run with your permissions and nothing asks first. Use a container or VM for code you do not trust ([how](docs/container.md)), and read the [security model](docs/security.md).

<p align="center">
  <img src="docs/assets/readme-header-benchmarks.png" alt="Freehand versus first-party harnesses, OpenCode, Pi and DeepSeek Harness, averaged over five benchmarks with GPT-6-astra and Claude Opus 5.5: best mean score (63.2%), lowest mean cost per task ($3.23) and fastest mean normalized time per task (31.7 minutes).">
</p>

## Five-minute quickstart

```bash
curl -LsSf https://raw.githubusercontent.com/cobusgreyling/FreeHand/main/install.sh | sh
freehand login          # or: freehand login openai | anthropic
freehand check
cd your/project && freehand
```

Headless one-shot: `freehand -p "fix the failing test"`.  
Browser demo of the brand ink stroke (no clone): [cobusgreyling.github.io/FreeHand](https://cobusgreyling.github.io/FreeHand/).  
Deeper path: [docs/getting-started.md](docs/getting-started.md).

## Architecture

Freehand is a **tiny model loop** inside a **complete human shell**:

```mermaid
flowchart LR
  Task[User task] --> Loop[Runtime loop]
  Loop --> Model[Frontier model]
  Model -->|one tool| Bash[bash]
  Bash --> Transcript[Editable transcript]
  Transcript --> Model
  Loop -.-> Meter[Meter: context · tokens · cost · time]
```

```mermaid
flowchart TB
  CLI[CLI / TUI] --> RT[runtime/agent.py]
  Web[freehand web] --> RT
  Desktop[desktop] --> Web
  RT --> Prompt[prompt.md ~200 words]
  RT --> Bash[bash]
  Web --> Ink[pen.js + ink.js brand stroke]
```

Full diagrams and trust boundary: [docs/architecture.md](docs/architecture.md).

## Why this fork

Upstream Freehand proves the research idea. This fork makes the idea **usable on Monday morning**:

| You want | Go here |
|---|---|
| First trusted session in under an hour | [docs/getting-started.md](docs/getting-started.md) |
| Know when *not* to use Freehand | [docs/when-to-use.md](docs/when-to-use.md) |
| Headless / CI / gateway / container loops | [docs/recipes.md](docs/recipes.md) |
| Copy-paste configs, prompts, AGENTS, skills | [examples/](examples/) |
| Live ink demo without cloning | [demo/](demo/) · [GitHub Pages](https://cobusgreyling.github.io/FreeHand/) |
| How this fork relates to Microsoft | [FORK.md](FORK.md) |

The runtime prompt and tool surface stay aligned with upstream so you can keep merging research fixes without inventing a second harness.

<!-- agentopt-series-line:start -->
> 🧭 **Freehand is part of the AgentOpt series** (Microsoft Research): [SkillLens](https://microsoft.github.io/SkillLens/) · [SkillOpt](https://microsoft.github.io/SkillOpt/) · [Resource2Skill](https://microsoft.github.io/Resource2Skill/) · [EnvOpt](https://microsoft.github.io/EnvOpt/) · [EvalOpt](https://microsoft.github.io/EvalOpt/) · **Freehand**. See the [AgentOpt series page](https://microsoft.github.io/SkillOpt/agentopt/).
<!-- agentopt-series-line:end -->

## Install

Supported platforms: **macOS and Linux** (CLI/web also under WSL2). **Native Windows: coming soon** upstream. Desktop builds target macOS and Linux x64; see [desktop/README.md](desktop/README.md).

### From this fork (recommended here)

```bash
curl -LsSf https://raw.githubusercontent.com/cobusgreyling/FreeHand/main/install.sh | sh
```

Or with [uv](https://docs.astral.sh/uv/) already installed:

```bash
uv tool install --python 3.12 git+https://github.com/cobusgreyling/FreeHand
```

`freehand update` upgrades a uv/pipx/pip install. Override the install source anytime with `FREEHAND_INSTALL_SPEC=...`.

### From PyPI / upstream

```bash
pip install freehand-ai
# or track Microsoft main:
# uv tool install --python 3.12 git+https://github.com/microsoft/FreeHand
```

PyPI publishes Microsoft’s `freehand-ai` releases. Use git install from **this** repo when you want the fork docs, examples, and install defaults.

## Quick start (more commands)

```bash
freehand login            # ChatGPT Plus/Pro; or: freehand login openai | anthropic
freehand check            # live harness round-trip
cd your/project
freehand                  # interactive session (trust the folder when asked)
freehand -c               # continue the last session here
freehand -p "fix the failing test"   # headless: activity on stderr, summary on stdout
freehand web              # same sessions in a browser
```

Every command and key: [docs/usage.md](docs/usage.md) · [docs/config.md](docs/config.md).  
Runnable helpers: [examples/scripts/](examples/scripts/). Ink wrappers: `src/freehand/web/ink.js`.

### Desktop app (beta)

<p align="center">
  <img src="docs/assets/desktop-demo.webp" width="900" alt="The Freehand desktop app opens with its animated logo. In the textkit project, the request 'Add a word_count function to textkit.py, with tests.' GPT-6-astra reads the code, adds the function and seven tests, runs them, and reports that all 12 tests pass.">
  <br>
  <sub>GPT-6-astra in the desktop app, from launch. The model's 22 seconds of work play at 2× speed.</sub>
</p>

Unsigned preview installers are on **upstream** [GitHub Releases](https://github.com/microsoft/FreeHand/releases). Because signed and notarized macOS builds are not published yet, drag **Freehand.app** into **Applications** and clear quarantine once:

```bash
xattr -cr /Applications/Freehand.app
```

Or build from this checkout (Node 22.12+, and `freehand` installed):

```bash
git clone https://github.com/cobusgreyling/FreeHand.git && cd FreeHand/desktop
npm install
npm run app
```

## The idea

https://github.com/user-attachments/assets/ed6a45ba-9923-444d-b872-0a55e5368f16

The Bitter Lesson holds that knowledge built into AI systems helps at first and is eventually outgrown by general methods. Mainstream harnesses prescribe strategy, tool suites, timeouts, and compaction thresholds before the model has seen the task. Freehand follows one rule:

**Give the model a shell, its own memory, and a meter — and let it decide everything else.**

<p align="center">
  <img src="docs/assets/harness-overview.png" width="900"
       alt="Mainstream harnesses give the model detailed instructions, 20+ preset tools, runtime reminders and auto-compaction. Freehand gives a ~200-word runtime description and one bash tool; the model prunes its own history.">
</p>

| Decision | Typical harness | Freehand |
|---|---|---|
| How to approach the task | rules and reminders in a long system prompt | descriptive runtime prompt, no rules |
| What tools to use | dozens of pre-designed tools | one `bash` tool; the model builds what it needs |
| How long a command runs | fixed timeouts / poll intervals | model-set timeouts; detached jobs allowed |
| What stays in context | automatic compaction at a threshold | model manages context at runtime |

Automatic compaction is optional and **off by default** ([docs/config.md](docs/config.md#optional-context-compaction); adapted from [pi](https://github.com/badlogic/pi-mono)).

Before the task begins the model sees about **0.35K tokens** and one tool. After every turn it also sees its meter: context size, tokens (cached share), cost, and elapsed time.

The human-facing side is complete: desktop (beta), `freehand web`, and terminal — streaming Markdown, interrupt, sessions/resume, per-turn undo, model switching, cost/context display, HTML export, and [`freehand acp`](docs/acp.md) for editors.

## Results (upstream)

Across 11 settings (five benchmarks × frontier models), Freehand had the highest score and lowest cost in every one, and the shortest mean time per task. Against first-party harnesses it scored **5.1 points higher at 49% lower cost**.

| Benchmark | Model | Freehand (score · cost per task) | First-party harness (score · cost per task) |
|---|---|---|---|
| Terminal-Bench 4 | GPT-6-astra | **57.1%** · **$3.12** | Codex 54.6% · $5.88 |
| | Claude Opus 5.5 | **61.9%** · **$3.38** | Claude Code 54.9% · $4.91 |
| | Gemini 4 Carbon | **57.1%** · **$8.76** | Gemini CLI 49.5% · $13.72 |
| Terminal-Bench Science | GPT-6-astra | **63.8%** · **$7.71** | Codex 58.1% · $12.99 |
| | Claude Opus 5.5 | **55.2%** · **$8.16** | Claude Code 54.3% · $12.86 |
| Agents' Last Exam | GPT-6-astra | **67.5%** · **$1.92** | Codex 63.6% · $4.45 |
| | Claude Opus 5.5 | **66.5%** · **$1.16** | Claude Code 62.2% · $2.29 |
| OSWorld 2.1 | GPT-6-astra | **76.2%** · **$3.96** | Codex 68.3% · $14.94 |
| | Claude Opus 5.5 | **80.1%** · **$2.09** | Claude Code 74.9% · $7.49 |
| AutomationBench | GPT-6-astra | **49.5%** · **$0.56** | Codex 44.8% · $0.89 |
| | Claude Opus 5.5 | **54.4%** · **$0.19** | Claude Code 47.9% · $0.27 |

With lower-tier models the order reverses. Freehand is built for frontier models; details and ablations are in the [paper](https://arxiv.org/abs/2612.02442). How to run benchmarks: [docs/benchmarks.md](docs/benchmarks.md).

## Models and providers

| Provider | How to sign in |
|---|---|
| OpenAI (default) | `freehand login`, or `freehand login openai` / `OPENAI_API_KEY` |
| Anthropic | `freehand login anthropic`, then `freehand --provider anthropic` |
| GitHub Copilot (experimental) | [docs/copilot.md](docs/copilot.md), then `freehand login copilot` |
| Amazon Bedrock | `freehand login bedrock` or `freehand login bedrock-openai` |
| Azure OpenAI / Foundry Claude | `freehand login azure` or `freehand login azure-claude` |
| Google Vertex AI | `pip install 'freehand-ai[vertex]'`, then `freehand login vertex` / `vertex-claude` |
| Any OpenAI-compatible API | `--provider openai-chat --api-base … --api-key-env …` |
| Gateway (LiteLLM, etc.) | [docs/gateway.md](docs/gateway.md) · [examples/configs/](examples/configs/) |

`/model` switches model (and provider) in a running session.

## Security

Freehand is local and acts with **your** permissions. There is no sandbox and no approval prompt.

- Commands run as you — files, network, credentials, environment.
- For untrusted code, use a container: [docs/container.md](docs/container.md) · [examples/docker/](examples/docker/).
- `AGENTS.md` and project skills load only in folders you have **trusted**.
- No telemetry. Freehand talks only to the model service and MCP servers you configure.

Full model: [docs/security.md](docs/security.md). Vulnerabilities: [SECURITY.md](SECURITY.md) (prefer reporting through Microsoft’s process for core harness issues that also affect upstream).

## Development

```bash
git clone https://github.com/cobusgreyling/FreeHand.git && cd FreeHand
uv sync --extra dev
uv run pyflakes src tests
uv run pytest -q
```

Layout and change rules: [CONTRIBUTING.md](CONTRIBUTING.md) · [AGENTS.md](AGENTS.md) · [FORK.md](FORK.md).

<!-- agentopt-series:start -->
## 🧭 AgentOpt Series

Freehand is part of the **AgentOpt** series from Microsoft Research.

| Project | What it does | Paper | Code | Project page |
|---|---|---|---|---|
| SkillLens | Studies what makes model-generated skills useful | [arXiv](https://arxiv.org/abs/2605.23899) | [Code](https://github.com/microsoft/SkillLens) | [Page](https://microsoft.github.io/SkillLens/) |
| SkillOpt | Trains reusable natural-language skills for frozen agents | [arXiv](https://arxiv.org/abs/2605.23904) | [Code](https://github.com/microsoft/SkillOpt) | [Page](https://microsoft.github.io/SkillOpt/) |
| Resource2Skill | Distills tutorials into executable agent skills | [arXiv](https://arxiv.org/abs/2606.29538) | [Code](https://github.com/microsoft/Resource2Skill) | [Page](https://microsoft.github.io/Resource2Skill/) |
| EnvOpt | Builds training environments an agent needs | [arXiv](https://arxiv.org/abs/2611.41901) | [Code](https://github.com/microsoft/EnvOpt) | [Page](https://microsoft.github.io/EnvOpt/) |
| EvalOpt | Evolves evaluators from human feedback | [arXiv](https://arxiv.org/abs/2612.02431) | [Code](https://github.com/microsoft/EvalOpt) | [Page](https://microsoft.github.io/EvalOpt/) |
| **Freehand** | Agent harness that leaves decisions to the model | [arXiv](https://arxiv.org/abs/2612.02442) | [Upstream](https://github.com/microsoft/FreeHand) · [This fork](https://github.com/cobusgreyling/FreeHand) | [Page](https://microsoft.github.io/FreeHand/) |

Overview: [AgentOpt series page](https://microsoft.github.io/SkillOpt/agentopt/).
<!-- agentopt-series:end -->

## Contributing

- **This fork:** issues and PRs welcome for docs, examples, install/DX, and carefully scoped human-facing improvements — see [CONTRIBUTING.md](CONTRIBUTING.md) and [FORK.md](FORK.md).
- **Upstream harness/research:** prefer [microsoft/FreeHand](https://github.com/microsoft/FreeHand) when the change belongs in the core runtime.

## Citation

If you find Freehand useful in your research, please cite the upstream paper:

```bibtex
@article{zeng2026freehand,
  title  = {Freehand: The Bitter Lesson Comes to Agent Harnesses},
  author = {Zeng, Zezi and Zhao, Yuke and Tian, Muzhao and Yang, Yifan and Dai, Qi and Liu, Bei and Qiu, Kai
            and Zhuang, Bohan and Zhu, Jihua and Luo, Chong},
  journal = {arXiv preprint arXiv:2612.02442},
  year   = {2026}
}
```

## Trademarks

This project may contain trademarks or logos for projects, products, or services. Authorized use of Microsoft trademarks or logos is subject to and must follow [Microsoft's Trademark & Brand Guidelines](https://www.microsoft.com/legal/intellectualproperty/trademarks/usage/general). Use of Microsoft trademarks or logos in modified versions of this project must not cause confusion or imply Microsoft sponsorship. Any use of third-party trademarks or logos are subject to those third-party's policies.

This fork is **not affiliated with or endorsed by Microsoft**. Freehand is not affiliated with or endorsed by OpenAI, Anthropic or Google. ChatGPT, Codex, Claude, Claude Code, Gemini and Gemini CLI are trademarks of their owners and are named here only to describe compatibility.

## License

MIT. See [LICENSE](LICENSE). Copyright (c) Microsoft Corporation. Fork documentation and examples in this repository are also offered under MIT.
