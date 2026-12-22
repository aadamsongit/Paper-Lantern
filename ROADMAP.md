# Paper Lantern: Roadmap

**You are here (2026-12-21):** Slice 0 done. Slice 0.5 is next. Mode creation and set-current exist as backend actions plus a basic `/modes` page.

Each slice is vertical: UI + server action + Playwright test. One slice = one issue = one PR. Do them in order; check a slice off when its PR merges.

What and why: [`SPEC.md`](SPEC.md). Feature behavior: `docs/FEATURE_SPECS/`.

| # | Slice | Spec | Issue | Done |
|---|---|---|---|---|
| 0 | Housekeeping: pnpm only, rename, Penpot docs | | #10 | [x] |
| 0.5 | Run it locally + architecture review | | #25 | [x] |
| 1 | Dashboard design in Penpot | | #11 | [x] |
| 2 | Create mode | 002 | #12 | [x] |
| 3 | Set current mode | 004 | #13 | [x] |
| 4 | Create project | 003 | #14 | [x] |
| 5 | Dashboard: current mode's projects | 005 (001 = umbrella) | #15 | [x] |
| 6 | Re-entry note | 006 | #16 | [ ] |
| 7 | Deployed alpha: sign-in, hosted DB, Vercel, PWA | | #17 | [ ] |
| 8 | Landing lantern + try the demo | | #18 | [ ] |
| 9 | QA + light testers | | #19 | [ ] |

Slices 0–6 = working app, local. 7 = I use it daily. 8 = show-off-able. 9 = friends try it.

**Notes**
- Slice 1 gates the UI in slices 2–6 (design before build). Needs the Penpot MCP connected.
- Slices 4 and 6 can reuse the actions on the closed `feat/server-actions` branch (PR #9). They typecheck but were never run against a database.
