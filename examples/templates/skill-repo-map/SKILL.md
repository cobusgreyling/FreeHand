---
name: repo-map
description: Produce a concise map of a software repository for onboarding.
---

# Repo map skill

When asked to map or onboard someone to this repository:

1. Identify package manager and test entrypoints from lockfiles and CI config.
2. Prefer primary docs (`README`, `ARCHITECTURE`, `docs/`) over guessing.
3. List only directories that matter for day-to-day changes.
4. Call out generated dirs, vendored code, and secrets locations by path pattern (not contents).
5. Keep the final answer short enough to paste into a PR description.
