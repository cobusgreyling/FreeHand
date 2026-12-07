# Recipes

Practical loops on top of Freehand. None of these add tools or plan modes — they compose the existing CLI.

## Headless one-shot

```bash
cd your/project
freehand -p "Explain the architecture in under 15 bullets. Cite paths."
```

Stderr shows activity; stdout is the final reply.

## Headless with JSON events (CI-friendly)

```bash
freehand -p "Run the unit test suite. If anything fails, fix only the failures and re-run." --json \
  | tee freehand.jsonl
```

Each line is one JSON event. Parse or archive the log; keep secrets out of the prompt.

## Pipe a diff in

```bash
git diff main...HEAD | freehand -p -
```

`-p -` reads the task from stdin. Useful for “review this patch” without trusting the model to invent the range.

## Continue a session headlessly

```bash
freehand -c -p "Now add tests for the change you just made."
# or
freehand --resume SESSION_ID -p "Ship a short PR description."
```

## Daily review loop

```bash
freehand -p "Review uncommitted changes. Severity-ordered findings only; skip style nits."
```

Or interactively: start `freehand` and run `/review`.

## Use Anthropic for one run

```bash
freehand --provider anthropic --model claude-opus-5-5 -p "Triaging flaky tests: propose the smallest fix."
```

## OpenAI-compatible gateway (OpenRouter example)

```bash
export OPENROUTER_API_KEY=...
freehand --provider openai-chat \
  --api-base https://openrouter.ai/api/v1 \
  --model anthropic/claude-opus-4.5 \
  --api-key-env OPENROUTER_API_KEY \
  -p "Summarize TODO/FIXME comments and group by module."
```

Persist defaults in `~/.freehand/config.json` — see [gateway.md](gateway.md) and [../examples/configs/](../examples/configs/).

## Container boundary for untrusted repos

```bash
cd examples/docker
docker build -t freehand-fork .
docker run --rm -it \
  -v "$HOME/src/untrusted-project":/work \
  -v freehand-home:/freehand-home \
  -e OPENAI_API_KEY \
  freehand-fork -p "Map the entrypoints and list credentials-looking filenames (names only)."
```

Full threat model: [container.md](container.md) and [security.md](security.md).

## Export a session for sharing

```bash
freehand sessions
freehand sessions export SESSION_ID -o session.html
```

## Smoke-check after install

```bash
./examples/scripts/smoke-check.sh
```

## Skills without turning them into tools

Freehand tells the model which skills exist; the model reads them through bash when it wants. Drop Agent Skills layouts under `.agents/skills/` or `.freehand/skills/` in a **trusted** folder — starter: [../examples/templates/skill-repo-map/](../examples/templates/skill-repo-map/).

## What not to do

- Do not paste API keys into `-p` prompts or AGENTS.md.
- Do not treat `AGENTS.md` as a second system prompt full of workflow rules — Freehand already rejected that approach for the model.
- Do not run Freehand against untrusted code on your host account; containerize first.
