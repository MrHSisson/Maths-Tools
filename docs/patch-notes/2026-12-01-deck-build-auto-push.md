Strand: Maths

## 2026-12-01 — Decks push themselves when built

- `npm run deck -- build` now pushes the finished deck to the shared copy, so a new or rebuilt deck is there to open with no separate step. `--no-push` skips it; with no `DEVELOPING_TOOLS_API_KEY` it says so and carries on; a failed push leaves the built file in place. A deck that already exists is merged from its pulled base, as with `push`; one with no base is not overwritten. Publishing is unchanged.
- The deck CLI now starts itself again with `NODE_USE_ENV_PROXY=1` when a proxy is configured. Node's `fetch` ignored the proxy, so in a cloud session the key was never added and every request was a 401.

Agent: Claude Code
Notes: No Build Log block yet.
