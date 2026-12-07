# Architecture

Freehand separates a **tiny model-facing loop** from a **complete human-facing shell**.

## Agent loop

```mermaid
flowchart LR
  U[User task] --> S[Session]
  S --> P[Runtime prompt ~200 words]
  P --> M[Frontier model]
  M -->|tool call| B[bash]
  B --> R[tool result]
  R --> T[Editable transcript]
  T --> M
  M -->|final text, no tool| O[Done]
  S -.-> Meter[Meter: context · tokens · cost · time]
  Meter -.-> M
```

Only one tool is exposed: `bash`. Strategy, timeouts, and memory edits are left to the model. Automatic compaction is optional and off by default.

## Process layout

```mermaid
flowchart TB
  subgraph human [Human-facing]
    CLI[cli.py / TUI]
    WEB[freehand web]
    DESK[desktop Electron shell]
    ACP[freehand acp]
  end
  subgraph core [Model-facing core]
    RT[runtime/agent.py]
    PR[providers]
    SH[bash runner]
    TR[transcript file]
  end
  CLI --> RT
  WEB --> RT
  DESK --> WEB
  ACP --> RT
  RT --> PR
  RT --> SH
  RT --> TR
```

| Layer | Location | Notes |
|---|---|---|
| Runtime loop | `src/freehand/runtime/` | Stdlib-only, Python 3.9-importable (benchmark containers) |
| System prompt | `src/freehand/prompt.md` | Keep minimal; changes need evidence |
| CLI / TUI | `src/freehand/cli.py`, `ui.py`, `tui.py` | Interactive + headless |
| Web UI | `src/freehand/web/` | No bundler; includes pen/ink brand animation |
| Desktop | `desktop/` | Electron around `freehand web` |

## Brand ink (web)

```mermaid
flowchart LR
  Outline[Closed SVG outline] --> Pen[freehandPen]
  Pen --> Raw[at k → path with round nib]
  Raw --> Ink[freehandInk wrappers]
  Ink --> Splash[splash / welcome]
  Ink --> Demo[demo/ live page]
```

Raw API: `window.freehandPen(path)` → `{ length, at(k) }`.  
Convenience API: `window.freehandInk.stroke` / `animate` / `writeLayered` / `animateLayered` in `ink.js`.

## Trust boundary

Freehand has **no sandbox**. Trust is a folder-level gate for loading `AGENTS.md` and project skills. Put a container around Freehand when the repo is untrusted — see [container.md](container.md).
