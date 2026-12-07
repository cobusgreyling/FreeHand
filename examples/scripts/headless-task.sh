#!/usr/bin/env bash
# Run a headless Freehand task from a prompt file or inline string.
# Usage:
#   ./examples/scripts/headless-task.sh examples/prompts/repo-map.md
#   ./examples/scripts/headless-task.sh "Summarize this repo in 10 bullets"
set -euo pipefail

if [[ $# -lt 1 ]]; then
  echo "usage: $0 <prompt-file-or-text> [extra freehand args...]" >&2
  exit 2
fi

if ! command -v freehand >/dev/null 2>&1; then
  echo "error: freehand not on PATH" >&2
  exit 1
fi

target=$1
shift

if [[ -f "$target" ]]; then
  exec freehand -p "$(cat "$target")" "$@"
fi

exec freehand -p "$target" "$@"
