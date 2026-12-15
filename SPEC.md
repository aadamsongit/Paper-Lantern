# Paper Lantern: SPEC

Status: **draft for her review, 2026-12-14.** Nothing here is built yet beyond what "Current state" lists.

## 1. Intent (her words)

- "I want a deployed, full stack web application which can be turned into a Desktop or Mobile app or both, and that's Paper Lantern." (2026-12-14)
- "I want it to be usable by me from day 1, but I want it to be show-off-able to others ASAP too lol." (2026-12-14)
- "for testers, I'm going to keep that light because this isn't a Feedback Garden type app which needs a ton of validation. in fact, I'm building it mainly for me, though I hope others will enjoy it." (2026-12-14)
- "I believe that it's best to get it built out and looking good, like an actual SaaS product. I can practice with data and other things as system design as I go." (2026-12-06)
- What the app is for: `docs/DOMAIN_NOTES.md` (modes, re-entry, "this isn't a kanban board").
- Design direction (2026-10-21): each mode is a paper lantern; the current mode is the lit one; parked projects are folded/unlit; warm diffused glow, paper and ink. Tagline: "Light one mode at a time."
- Landing page (2026-12-14): "a centralized lantern that turns and shines its light in different directions." Rough sketch: `portfolio-research/screenshots/2026-12-14/paper-lantern-ring-sketch.html` (lantern center, folding-screen panels in an arc, one per mode; the lantern turns, the lit panel unfolds). Her reaction: "my god, this is cool."

## 2. Constraints

- **Design before build.** Her words: "I like to have the design before I build because I feel like you/Ana are going to do things that annoy me and I'm going to have to catch them live." Every screen is designed in Penpot and approved by her before it is coded.
- **No Figma.** Free Figma's MCP is read-only; she pivoted (2026-12-14). Design tool: Penpot via its MCP.
- **Craft in layers.** One visual element per pass, her OK before the next. To fix one part, change only that part.
- **Data layer is not the gate.** CRUD can be built in one go; data-layer depth is practiced as system design along the way (decision 2026-12-06).
- **Stack (existing):** Next.js 16 (App Router; breaking changes, read `node_modules/next/dist/docs/` before writing code), React 19, Prisma 7 + PostgreSQL, Tailwind v4, shadcn/ui, Playwright. pnpm.
- **Public repo.** No personal data in seed/demo content or commits.
- **Assets:** any 3D model, texture or font with a license limit or watermark gets flagged to her in its own message; she decides the route.
- Delegation: `AGENTS.md` (Ana owns UI; server actions implemented directly; Playwright per feature spec).

## 3. Current state (2026-12-14)

| Area | State |
|---|---|
| Schema | `Mode`, `Project`, `ReEntryNote`, `ProjectStatus` exist. No `User`. |
| Server actions | `createModeAction`, `setCurrentModeAction` exist. Project and re-entry actions not built. |
| UI | `/modes` basic layout. shadcn `button` only. Design system not initialized. |
| Feature specs | `docs/FEATURE_SPECS/001`–`006` written, with E2E scenario strings. |
| Tests | `playwright.config.ts` exists; no `e2e/` folder yet. |
| Auth / deploy / PWA | None. Local DB via `docker-compose.yml`. |
| Last code commit | 2026-10-21. |

## 4. Scope: v1 (usable by her + show-off-able)

**Part A: her working app (use it from day 1)**
1. Slice 1 per feature specs 002–006: create mode, create project, set current mode, dashboard of the current mode's projects, re-entry note per project.
2. Sign-in (her account first).
3. Hosted database, deployed on Vercel.
4. Installable from the browser (PWA) on desktop and phone.

**Part B: show-off layer (right after A works end to end)**
5. Landing page with the lantern scene (Three.js).
6. "Try the demo": a visitor clicks into a sample workspace without signing up.

**Testers:** light. Friends try the demo and say what they think. No formal beta.

**Not v1:** custom icons; tasks; parking lot; native desktop/mobile wrappers; offline mode; notifications.

## 5. Build plan: what can be one-shot vs. layered

| Work | How | Why |
|---|---|---|
| Schema change + remaining server actions + forms for 002–006 | **One build** (after the dashboard design is approved) | Small, well-specced CRUD; specs already define behavior and tests. |
| Playwright tests for 002–006 | **Same build** | Scenario strings already written in the specs. |
| Auth + hosted DB + Vercel deploy | **One build** | Standard setup, mostly config. |
| PWA manifest + icons | **One build** | Small; Next has built-in manifest support. |
| Dashboard visual design | **Layered**, her OK per pass | Her craft call; this is where "annoying" surprises happen. |
| Lantern landing scene | **Layered**: geometry → light → motion/scroll → paper texture → polish | New tech for her; each pass is reviewable. |
| Demo mode | **One build** once the app works | Depends on auth + seed data. |
| QA pass | After Part A, again after Part B | Her smoke test + Playwright suite. |

## 6. Milestones and next steps

- **M0. Housekeeping** (one sitting, mostly mine)
  - Pick one package manager: both `package-lock.json` and `pnpm-lock.yaml` exist; keep pnpm, delete the npm lock.
  - Rename `package.json` name to `paper-lantern` (GitHub repo is already Paper-Lantern; local folder can stay).
  - Point `CLAUDE.md` at this SPEC; replace the Figma workflow in `AGENTS.md` with Penpot; retire or rewrite `.claude/skills/figma-to-ui` (it names Figma tools that the current server doesn't have).
  - Connect Penpot MCP to Claude Code (she is at the Penpot MCP Server page).
- **M1. Dashboard design** in Penpot: one frame, the current-mode dashboard. Her OK.
- **M2. Working app, local**: schema + actions + UI from the approved design + E2E tests green.
- **M3. Deployed alpha**: auth, hosted DB, Vercel, PWA. She installs it and uses it.
- **M4. Show-off**: lantern landing (layered) + demo mode.
- **M5. QA + light testers.**

**Immediate next step:** M0.

## 7. Tech considerations

**Data**
- Add a `User` (from the auth library) and `Mode.userId`. Projects and notes belong to a user through their mode.
- `setCurrentModeAction` currently sets `isCurrent: false` on **every** mode in the database. With more than one user that clears other people's current mode. Scope it to the signed-in user (patch in M2).
- Every action must check that the record belongs to the signed-in user.
- Hosted Postgres: Neon via the Vercel Marketplace (free tier). Local dev keeps docker Postgres. Migrations via `prisma migrate`.

**Auth** (her pick)
- Recommended: **Better Auth** (open source, Prisma adapter, email/password + GitHub sign-in, supports anonymous/guest users for the demo). Free, data stays in her DB, and it reads well as full-stack work.
- Alternative: Clerk (fastest setup, hosted, free tier; less to show).

**Demo mode**
- Recommended: "Try the demo" creates a guest user seeded with sample modes/projects/notes; guests are deleted after 24 hours by a scheduled job. Each visitor gets their own sandbox, so nobody sees anyone else's edits.
- Seed content: generic sample modes (e.g. Writing, Developer, Art), no personal data.

**Installable app (PWA)**
- `app/manifest.ts`, app icons, theme color. Offline not needed for v1.
- Later, only if needed: Tauri (desktop) / Capacitor (mobile) wrap the same web app.

**Three.js landing**
- Use React Three Fiber + drei (Three.js for React). Load the scene client-side only so it doesn't slow first paint.
- Start with the lantern built from simple shapes in code (like the sketch). A modeled lantern (`.glb`) comes later, only if she wants it.
- Respect `prefers-reduced-motion` (static lit frame instead of turning) and keep a static image fallback for weak devices.
- Mobile performance budget: test on her phone in M4.

**Testing / QA**
- Playwright E2E per feature spec, run against a separate test database.
- Smoke test checklist (her, by hand, after M3): sign up, sign in, create mode, create project, set current, write a note, reload, install on phone.
- Later: GitHub Actions running lint + build + E2E on each push.

**Accessibility**: keyboard-usable forms and mode switching; visible focus; contrast checked on the dark paper-and-ink palette.

## 8. What she'll need to collect or learn along the way

- **References for the dashboard design** (M1): any app screens she likes; the Linear reference from the original specs still stands unless she says otherwise.
- **Lantern references** (M4): *zoumadeng* (走馬灯, revolving lantern), *byōbu* (folding screen), paper lantern lighting photos.
- **Paper texture** (M4): free CC0 textures exist on ambientCG and Poly Haven (no license limits). Flag-and-wait still applies to anything else.
- **Three.js basics** (M4): scene, camera, light, mesh; React Three Fiber's model. Learn by layering the landing scene pass by pass, not by course first.
- **Accounts** (M3): Vercel (has one), Neon (through Vercel), GitHub OAuth app if using GitHub sign-in.

## 9. Acceptance checks for v1

- [ ] She can sign in on desktop and phone, and install the app on both.
- [ ] Specs 002–006 work end to end on the deployed site; their Playwright scenarios pass.
- [ ] Her data is visible only to her; a second account cannot see or change it.
- [ ] Setting a current mode affects only the signed-in user.
- [ ] Landing page shows the turning lantern; reduced-motion users get a still version.
- [ ] "Try the demo" opens a sample workspace without sign-up; guest data clears within 24 hours.
- [ ] Every shipped screen matches a design she approved in Penpot.
- [ ] `pnpm lint` and `pnpm build` pass.

## 10. Process

Same public workflow as Hashle (`aadamsongit/Hashle-Game`):

- **Work is tracked as issues.** One issue per piece of work, written as *Why / Proposal (checklist) / Out of scope / Order*. The milestones in section 6 are issues.
- **Every change goes on a branch and into a pull request**, docs included: `docs/…`, `fix/…`, `feat/…`, `test/…`. PR body: *What / Verified / Not changed*, with `Closes #n`.
- **She reviews and merges.** Nothing lands on `main` directly.
- Design (Penpot) → her OK → build on a branch → PR → she reviews in the running app and on GitHub → merge.
- One step at a time.
- Decisions get recorded here (section 11) in her words as they're made.

## 11. Decisions log

- 2026-12-14: Paper Lantern is the focus; Shigaraki and career-repo work paused.
- 2026-12-14: Figma dropped (free MCP is read-only); Penpot for design-before-build.
- 2026-12-14: v1 = usable by her from day 1 + show-off-able ASAP; testers light.
- 2026-12-15: workflow follows Hashle: issues, a branch and PR per change, she merges.
- 2026-12-14: custom icons are post-v1 (path: names only → curated ink-style icons → uploads with an ink-on-paper filter).

## 12. Open (her call)

- Auth provider and sign-in methods.
- Demo mode approach (guest sandbox recommended).
- Whether Linear stays the dashboard reference.
- Domain name for the deployed app.
