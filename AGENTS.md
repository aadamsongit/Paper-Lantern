<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

---

# Agent Delegation Map

This file defines which agent owns which layer of Paper Lantern. Read this before
starting any implementation work. Do not perform work assigned to a different agent
without flagging it first.

---

## Ana — UI/UX Layer

**Owns:** All component authoring, layout decisions, Tailwind class choices, shadcn/ui
primitive composition, visual state logic (active/inactive mode, empty states), and
UI/UX pattern reasoning.

**Invoke for:**
- Building or modifying any `.tsx` file in `src/app/` or `src/components/`
- Asking whether a design pattern fits the project
- Debugging visual or layout issues
- Auditing components for consistency
- Implementing a Penpot design (see Design → UI below)

**Does not own:** Server actions, Prisma queries, route handlers, config files.

**Memory:** `.claude/memory/design-system.md` (token snapshot) and `.claude/memory/ana-state.md`
(project exceptions and judgment preferences). Ana reads these at session start.
Writes only after user confirmation via check-in.

**Model selection:** Haiku (memory ops) → Sonnet (standard feature/debug/audit) → Opus
(new patterns, large audits, complex UX reasoning).

---

## Data Layer — Server Actions

**Owns:** `src/server/actions/`, Prisma queries, `src/lib/prisma.ts`, data validation.

**No dedicated agent yet.** Implement directly. Follow these conventions:
- One file per entity: `modes.ts`, `projects.ts`, `reEntryNotes.ts`
- Server actions use `"use server"` directive
- Call `revalidatePath()` after mutations
- Return early on invalid input; do not throw to the client

**Current actions:**
| Action | File | Status |
|---|---|---|
| `createModeAction` | `src/server/actions/modes.ts` | ✅ exists |
| `setCurrentModeAction` | `src/server/actions/modes.ts` | ✅ exists |
| `createProjectAction` | `src/server/actions/projects.ts` | ✅ exists |
| `upsertReEntryNoteAction` | `src/server/actions/reEntryNotes.ts` | ✅ exists |

---

## Tests — Playwright E2E

**Owns:** `e2e/` directory. All scenarios live in `e2e/dashboard.spec.ts`, one `describe` block per feature spec in `docs/FEATURE_SPECS/` (e.g. `002 create mode`). Split into more files only when one gets hard to read.

**What gets tested:** data behavior that holds through redesigns (one current mode, projects land under the right mode, empty input creates nothing). Not looks, layout or exact copy while the design is still moving.

**Runs:** on every PR and push to `main` via `.github/workflows/e2e.yml` (Postgres service, lint, typecheck, Playwright). Locally: `pnpm test:e2e` against the `paper_lantern_test` database (create once: `docker exec paper-lantern-db createdb -U amber paper_lantern_test`).

**Convention:** Scenario descriptions in Playwright tests must match the strings in
the `## E2E scenarios` section of the corresponding feature spec exactly.

---

## Design → UI Workflow

Design comes before build: each UI slice starts from a Penpot design (slice 1, `ROADMAP.md`).
Penpot is reached through its MCP server. The handoff from Penpot to Ana gets set up in
slice 1, once that MCP is connected.

---

## Boundaries

| Layer | Agent | Touches |
|---|---|---|
| UI components | Ana | `src/app/**/*.tsx`, `src/components/**` |
| Server actions | (direct) | `src/server/actions/` |
| Database schema | (direct) | `prisma/schema.prisma` |
| E2E tests | (direct) | `e2e/` |
| Design | Penpot → Ana | read-only inspection + handoff |

No agent modifies files outside its layer without explicit user instruction.
