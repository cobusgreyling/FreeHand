# Getting started (first hour)

This guide is for people who want Freehand running on a real project today. For command reference see [usage.md](usage.md); for settings see [config.md](config.md).

## 0. What you are installing

Freehand is a **local agent harness**: one loop, one `bash` tool, a short runtime prompt, and a context file the model may edit. It has **no sandbox** and **no approval prompts**. Commands run as you.

Use it when you have a **frontier model** and want the model to choose strategy, tools (via bash), timeouts, and memory. Prefer a first-party harness (Codex, Claude Code, …) if you are on a smaller model — see [when-to-use.md](when-to-use.md).

## 1. Install (5 minutes)

**macOS / Linux / WSL2:**

```bash
curl -LsSf https://raw.githubusercontent.com/cobusgreyling/FreeHand/main/install.sh | sh
```

Or with uv already installed:

```bash
uv tool install --python 3.12 git+https://github.com/cobusgreyling/FreeHand
```

Stable PyPI releases (`pip install freehand-ai`) track Microsoft’s published package; use the git install above for this fork.

Confirm the binary:

```bash
freehand --help
freehand doctor
```

## 2. Sign in (5 minutes)

Pick one:

```bash
freehand login                 # ChatGPT Plus/Pro (OpenAI Responses)
freehand login openai          # OPENAI_API_KEY saved to ~/.freehand/auth.json
freehand login anthropic       # ANTHROPIC_API_KEY
```

Then:

```bash
freehand check                 # tiny live round-trip through the harness
```

If `check` fails, fix credentials before opening a long session. Gateway / Azure / Bedrock / Vertex: [usage.md](usage.md) and [gateway.md](gateway.md).

## 3. First interactive session (15 minutes)

```bash
cd /path/to/your/project
freehand
```

When asked whether to **trust** this folder, say yes only if you want its `AGENTS.md` / skills loaded. Trust is a security boundary, not a preference toggle — see [security.md](security.md).

Try, in order:

1. A read-only question: `Summarize how tests are run in this repo.`
2. `/init` if you have no `AGENTS.md` yet (model drafts one; you edit it).
3. A small change with tests: `Add a failing test for X, then make it pass.`
4. Watch the **meter** (context, tokens, cost, time) after turns — that feedback is part of the design.

Quit with Ctrl-D. Resume later with `freehand -c`.

## 4. Headless once (10 minutes)

From the same project:

```bash
freehand -p "List the top three risky areas in this codebase and why."
```

Activity goes to stderr; the final summary to stdout. For JSON events (CI):

```bash
freehand -p "Run the unit tests and summarize failures." --json
```

Copy-paste recipes: [recipes.md](recipes.md). Runnable scripts: [../examples/scripts/](../examples/scripts/).

## 5. Harden the loop (15 minutes)

1. Put durable preferences in `~/.freehand/AGENTS.md` (global) and/or project `AGENTS.md`.
2. Keep project `AGENTS.md` **short and factual** — Freehand already refuses to decide strategy for the model; do not smuggle a second system prompt into AGENTS.
3. Optional starter templates: [../examples/templates/](../examples/templates/).
4. For untrusted or unattended work, use a container: [container.md](container.md) or [../examples/docker/](../examples/docker/).

## 6. Optional: browser or desktop

```bash
freehand web                   # same sessions in a browser
```

Desktop preview installers are published on **upstream** [microsoft/FreeHand releases](https://github.com/microsoft/FreeHand/releases). Build from source via [../desktop/README.md](../desktop/README.md).

## Checklist

- [ ] `freehand doctor` is clean
- [ ] `freehand check` passes with your provider
- [ ] You know which folders you have trusted
- [ ] You tried one interactive and one headless task
- [ ] You know where sessions live (`~/.freehand/sessions/`)

Next: [recipes.md](recipes.md) · [when-to-use.md](when-to-use.md) · [../examples/](../examples/) · [../FORK.md](../FORK.md)
