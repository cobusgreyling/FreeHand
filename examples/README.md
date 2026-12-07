# Examples

Opinionated starters for [cobusgreyling/FreeHand](https://github.com/cobusgreyling/FreeHand). They illustrate the Freehand loop; they do not change the runtime prompt or add model tools.

| Path | Purpose |
|---|---|
| [configs/](configs/) | Sample `config.json` snippets (copy keys into `~/.freehand/config.json`) |
| [prompts/](prompts/) | Headless `-p` task texts you can reuse |
| [templates/](templates/) | Project `AGENTS.md` and an Agent Skill layout |
| [scripts/](scripts/) | Install smoke-check and headless helper |
| [docker/](docker/) | Dockerfile that installs **this fork** |

## Quick try

```bash
# after freehand login / check
./examples/scripts/smoke-check.sh
./examples/scripts/headless-task.sh prompts/repo-map.md
```

Read [../docs/getting-started.md](../docs/getting-started.md) and [../docs/recipes.md](../docs/recipes.md) first if you are new.
