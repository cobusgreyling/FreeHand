# When to use Freehand

Freehand is not “another coding agent with a different UI.” It is a deliberate bet on the [Bitter Lesson](https://arxiv.org/abs/2612.02442): less harness policy, more model judgment — **if** the model is strong enough.

## Use Freehand when

| Situation | Why Freehand fits |
|---|---|
| You have a **frontier** model (e.g. GPT-6-astra, Claude Opus 5.5, Gemini 4 Carbon class) | Paper results show Freehand winning on score and cost when the model can decide well |
| The task is **open-ended** (explore a repo, debug across tools, shape its own workflow) | One `bash` tool lets the model invent what it needs |
| You want **cost and context visibility** while the agent works | The meter is always on; the model sees it too |
| You prefer **local-first** sessions with export, undo, and no telemetry | Freehand keeps sessions under `~/.freehand/` |
| You are studying **harness design** or loop engineering | The runtime prompt is ~200 words; easy to reason about |

## Prefer another harness when

| Situation | Better fit |
|---|---|
| You are on a **smaller / cheaper** model | First-party harnesses often score higher (paper: GPT-6 Sol, Claude Sonnet 5.5, DeepSeek flash-class) |
| You need **per-command approval**, plan mode, or forced todos | Freehand will not add those — by design |
| You need a **sandbox** inside the agent | Freehand has none; put a container/VM *around* it ([container.md](container.md)) |
| Your org mandates a **vendor-supported** coding agent | Use that product; keep Freehand for research or personal loops |
| You want Windows-native installs today | Freehand’s CLI targets macOS/Linux/WSL2; native Windows is still upstream roadmap |

## Decision sketch

```text
Need guaranteed approvals / sandbox inside the agent?
  └─ yes → not Freehand (wrap another tool, or containerize carefully)
  └─ no
       Using a frontier model on an open-ended coding/ops task?
         └─ yes → Freehand is a strong default
         └─ no  → try the model vendor's harness first
```

## How this fork talks about “better”

Upstream Freehand reports benchmark wins under controlled settings. This fork does **not** invent new benchmark numbers. “Better” here means:

- faster time-to-first-successful-session
- clearer expectations (when Freehand is the wrong tool)
- reusable examples that match the minimal-harness philosophy

If you change `prompt.md` or tool descriptions, you are no longer comparing to the paper — document that and measure.

## Related reading

- [getting-started.md](getting-started.md)
- [recipes.md](recipes.md)
- Upstream paper: https://arxiv.org/abs/2612.02442
- Upstream repo: https://github.com/microsoft/FreeHand
