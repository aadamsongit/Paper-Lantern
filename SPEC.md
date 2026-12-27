# Paper Lantern: SPEC

Status: **draft, updated 2026-12-21.** This is the reference: what and why. Where things stand and what's next: [`ROADMAP.md`](ROADMAP.md).

## 1. Intent

- "I want a deployed, full stack web application which can be turned into a Desktop or Mobile app or both, and that's Paper Lantern." (2026-12-14)
- "I want it to be usable by me from day 1, but I want it to be show-off-able to others ASAP too lol." (2026-12-14)
- "for testers, I'm going to keep that light because this isn't a Feedback Garden type app which needs a ton of validation. in fact, I'm building it mainly for me, though I hope others will enjoy it." (2026-12-14)
- "I believe that it's best to get it built out and looking good, like an actual SaaS product. I can practice with data and other things as system design as I go." (2026-12-06)
- What the app is for: `docs/DOMAIN_NOTES.md` (modes, re-entry, "this isn't a kanban board").
- Design direction (2026-10-21): each mode is a paper lantern; the current mode is the lit one; parked projects are folded/unlit; warm diffused glow, paper and ink. Tagline: "Light one mode at a time."
- After sign-in (2026-12-26, direction, details open): "When a user logs in, they need to see something \"floaty\" and kind of cinematic like (think soft spotlight, wavy animations that float up, sort of like the floating lanterns we had), kind of like a \"Welcome, [Your Name]\" that floats up and off, with a \"Light a [mode]\"/\"See your [modes]\" floating centrally. Then a user scrolls (can be done on phone by finger) and the existing \"mode\" lanterns rise, with the current light mode coming into focus, but also a mode toggle option. only once you click something do you enter any kind of dashboard like space." On many modes: "there could be one part that is a bit more decorative/animated/splash-pagey and then the \"See your [modes]\" or whatever could be like a Pinterest infinite scroll or something if that becomes a problem."
- Landing page (2026-12-14): "a centralized lantern that turns and shines its light in different directions." Rough sketch: lantern in the center, folding-screen panels in an arc, one per mode; the lantern turns, the lit panel unfolds.

## 2. Constraints

- **Design before build.** Every screen is designed in Penpot and approved before it is coded, so surprises get caught in the design, not live.
- **No Figma.** Free Figma's MCP is read-only (2026-12-14). Design tool: Penpot via its MCP.
- **Craft in layers.** One visual element per pass, approved before the next. To fix one part, change only that part.
- **Data layer is not the gate.** CRUD can be built in one go; data-layer depth is practiced as system design along the way (decision 2026-12-06).
- **Stack (existing):** Next.js 16 (App Router; breaking changes, read `node_modules/next/dist/docs/` before writing code), React 19, Prisma 7 + PostgreSQL, Tailwind v4, shadcn/ui, Playwright. pnpm.
- **Public repo.** No personal data in seed/demo content or commits.
- **Assets:** any 3D model, texture or font with a license limit or watermark gets flagged before use; I decide the route.
- Delegation: `AGENTS.md` (Ana owns UI; server actions implemented directly; Playwright per feature spec).

## 3. Scope: v1 (usable by me + show-off-able)

**Part A: my working app (I use it from day 1)**
1. Feature specs 002–006: create mode, create project, set current mode, dashboard of the current mode's projects, re-entry note per project.
2. Sign-in (my account first).
3. Hosted database, deployed on Vercel.
4. Installable from the browser (PWA) on desktop and phone.

**Part B: show-off layer (right after A works end to end)**
5. Landing page with the lantern scene (Three.js).
6. "Try the demo": a visitor clicks into a sample workspace without signing up.

**Testers:** light. Friends try the demo and say what they think. No formal beta.

**Not v1:** custom icons; tasks; parking lot; native desktop/mobile wrappers; offline mode; notifications.

## 4. Tech considerations

**Data**
- Add a `User` (from the auth library) and `Mode.userId`. Projects and notes belong to a user through their mode.
- `setCurrentModeAction` currently sets `isCurrent: false` on **every** mode in the database. With more than one user that clears other people's current mode. Scope it to the signed-in user (patch in slice 7).
- Every action must check that the record belongs to the signed-in user.
- Hosted Postgres: Neon via the Vercel Marketplace (free tier). Local dev keeps docker Postgres. Migrations via `prisma migrate`.

**Auth** (open)
- Recommended: **Better Auth** (open source, Prisma adapter, email/password + GitHub sign-in, supports anonymous/guest users for the demo). Free, data stays in my DB, and it reads well as full-stack work.
- Alternative: Clerk (fastest setup, hosted, free tier; less to show).

**Demo mode**
- Recommended: "Try the demo" creates a guest user seeded with sample modes/projects/notes; guests are deleted after 24 hours by a scheduled job. Each visitor gets their own sandbox, so nobody sees anyone else's edits.
- Seed content: generic sample modes (e.g. Writing, Developer, Art), no personal data.

**Installable app (PWA)**
- `app/manifest.ts`, app icons, theme color. Offline not needed for v1.
- Later, only if needed: Tauri (desktop) / Capacitor (mobile) wrap the same web app.

**Three.js landing**
- Use React Three Fiber + drei (Three.js for React). Load the scene client-side only so it doesn't slow first paint.
- Start with the lantern built from simple shapes in code (like the sketch). A modeled lantern (`.glb`) comes later, only if it earns its place.
- Respect `prefers-reduced-motion` (static lit frame instead of turning) and keep a static image fallback for weak devices.
- Mobile performance budget: test on my phone in slice 8.

**Testing / QA**
- Playwright E2E per feature spec, run against a separate test database.
- Smoke test checklist (by hand, after slice 7): sign up, sign in, create mode, create project, set current, write a note, reload, install on phone.
- Later: GitHub Actions running lint + build + E2E on each push.

**Accessibility**: keyboard-usable forms and mode switching; visible focus; contrast checked on the dark paper-and-ink palette.

## 5. What I'll need to collect or learn along the way

- **Dashboard design** (slice 1, done 2026-12-22): Penpot file "Paper Lantern". Vibe reference: Behance "Lumora Studio" dashboard. Linear stays a reference for interaction patterns only (the feature specs).
- **Lantern look** (2026-12-26): "I'm wanting lanterns and a vibe that is a little \"fancy,\" even if it means we polish some lanterns or 3D up some images/refs I find." The README banner's round paper globes are too small and simple for the app. New references: hers, being gathered.
- **Lantern references** (slice 8): *zoumadeng* (走馬灯, revolving lantern), *byōbu* (folding screen), paper lantern lighting photos.
- **Paper texture** (slice 8): free CC0 textures exist on ambientCG and Poly Haven (no license limits). Flag-and-wait still applies to anything else.
- **Three.js basics** (slice 8): scene, camera, light, mesh; React Three Fiber's model. Learn by layering the landing scene pass by pass, not by course first.
- **Accounts** (slice 7): Vercel (has one), Neon (through Vercel), GitHub OAuth app if using GitHub sign-in.

## 6. Acceptance checks for v1

- [ ] I can sign in on desktop and phone, and install the app on both.
- [ ] Specs 002–006 work end to end on the deployed site; their Playwright scenarios pass.
- [ ] My data is visible only to me; a second account cannot see or change it.
- [ ] Setting a current mode affects only the signed-in user.
- [ ] Landing page shows the turning lantern; reduced-motion users get a still version.
- [ ] "Try the demo" opens a sample workspace without sign-up; guest data clears within 24 hours.
- [ ] Every shipped screen matches an approved Penpot design.
- [ ] `pnpm lint` and `pnpm build` pass.

## 7. Process

Same public workflow as Hashle (`aadamsongit/Hashle-Game`):

- **Work is tracked as issues.** One issue per piece of work, written as *Why / Done when (checklist) / Out of scope*. Each roadmap slice is one issue and one PR.
- **Every change goes on a branch and into a pull request**, docs included: `docs/…`, `fix/…`, `feat/…`, `test/…`. PR body: *What / Verified / Not changed*, with `Closes #n`.
- **Review and merge on GitHub.** Nothing lands on `main` directly.
- Design (Penpot) → approve → build on a branch → PR → review in the running app and on GitHub → merge.
- One step at a time.
- Decisions get recorded here (section 8) as they're made.

## 8. Decisions log

- 2026-12-14: Paper Lantern is the focus; Shigaraki and career-repo work paused.
- 2026-12-14: Figma dropped (free MCP is read-only); Penpot for design-before-build.
- 2026-12-14: v1 = usable by me from day 1 + show-off-able ASAP; testers light.
- 2026-12-15: workflow follows Hashle: issues, a branch and PR per change, merged after review.
- 2026-12-21: milestones replaced by vertical slices (UI + action + test per slice), tracked in `ROADMAP.md`; one slice = one issue = one PR. Earlier milestone issues and PRs closed.
- 2026-12-26: signed-in flow: cinematic welcome (skippable, even the first time; full once a day, short after; reduced motion), lanterns rise on scroll with the current one in focus, dashboard only after a click. Opening a mode lands on its re-entry note first; leaving asks for a one-line note. The Pinterest-style visual grid starts at the modes, not only the projects inside them.
- 2026-12-22: naming split: code and schema keep `Mode`; on-screen copy uses the lantern naming instead of "modes" (word and pass still open).
- 2026-12-14: custom icons are post-v1 (path: names only → curated ink-style icons → uploads with an ink-on-paper filter).

## 9. Open

- Auth provider and sign-in methods.
- Demo mode approach (guest sandbox recommended).
- The on-screen word for a mode.
- Domain name for the deployed app.
