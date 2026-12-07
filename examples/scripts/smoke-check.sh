#!/usr/bin/env bash
# Offline + optional live smoke checks after installing Freehand from this fork.
set -euo pipefail

if ! command -v freehand >/dev/null 2>&1; then
  echo "error: freehand not on PATH. Install with:" >&2
  echo "  curl -LsSf https://raw.githubusercontent.com/cobusgreyling/FreeHand/main/install.sh | sh" >&2
  exit 1
fi

echo "== freehand doctor =="
freehand doctor

if [[ "${FREEHAND_LIVE_CHECK:-0}" == "1" ]]; then
  echo "== freehand check (live) =="
  freehand check
else
  echo "Skipping live check. Set FREEHAND_LIVE_CHECK=1 after freehand login to run it."
fi

echo "OK"
