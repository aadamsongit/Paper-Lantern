<p align="center">
  <img src="assets/banner.svg" width="640" alt="Paper Lantern: a row of paper lanterns, one lit. Light one mode at a time.">
</p>

<p align="center">A focus tool built around modes instead of the clock.<br>Light the mode you're in, see only the projects that live there, and find a note waiting that says where you left off.</p>

<p align="center">
  <img src="https://img.shields.io/badge/Status-Slice%200%20of%209-ffb060?style=for-the-badge&labelColor=16121a" alt="Status: slice 0 of 9">
  <img src="https://img.shields.io/badge/Specs-6%20feature%20specs-ffb060?style=for-the-badge&labelColor=16121a" alt="6 feature specs">
  <img src="https://img.shields.io/badge/Design-Penpot-ffb060?style=for-the-badge&labelColor=16121a" alt="Design: Penpot">
  <br>
  <img src="https://img.shields.io/badge/Stack-Next.js%2016%20%C2%B7%20React%2019%20%C2%B7%20Prisma%20%C2%B7%20Postgres-e9c58f?style=for-the-badge&labelColor=16121a" alt="Stack: Next.js 16, React 19, Prisma, Postgres">
</p>

<p align="center">
  <a href="#why"><b>Why</b></a> ·
  <a href="#how-it-works"><b>How it works</b></a> ·
  <a href="#where-its-going"><b>Where it's going</b></a> ·
  <a href="#how-its-built"><b>How it's built</b></a>
</p>

## Why

I work in modes: developer, writer, gig worker, reader, artist. Switching between them is where my time goes. Every return means digging through ChatGPT threads, bookmarks and Notion boards to rebuild where I was and what came next.

Paper Lantern keeps that state with the mode it belongs to. When I switch modes, my context comes with me.

## How it works

| | |
|---|---|
| **Light a mode** | One lantern burns at a time. The others fold flat and dim, so the screen holds only what I'm doing now. |
| **Projects live in modes** | Every project belongs to a mode. Light Developer and the dashboard shows Developer's projects and nothing else. |
| **Re-entry notes** | Each project carries one note: where I stopped and the next step. I write it on the way out and read it on the way back in. |

Tasks, boards and due dates are left out of v1 on purpose. The unit here is the mode.

## Where it's going

- **v1:** signed in, deployed, and installable on desktop and phone as a PWA. I use it daily from the first working build.
- **Then:** a landing page with a turning paper lantern in Three.js, and a demo workspace anyone can open without an account.

Progress lives in [`ROADMAP.md`](ROADMAP.md).

## How it's built

<table>
  <tr>
    <td width="50%" valign="top"><h3>Spec first</h3><a href="SPEC.md"><code>SPEC.md</code></a> holds the intent, constraints and acceptance checks. Nothing counts as done until the checks pass.</td>
    <td width="50%" valign="top"><h3>Vertical slices</h3>Each slice ships its UI, server action and Playwright test together. One slice, one issue, one PR.</td>
  </tr>
  <tr>
    <td width="50%" valign="top"><h3>Design before build</h3>Every screen is designed in Penpot and approved before any code gets written.</td>
    <td width="50%" valign="top"><h3>One codebase, every screen</h3>Web first, installable next. Desktop and mobile wrappers come later, only if the PWA falls short.</td>
  </tr>
</table>

<details>
<summary><b>Run it locally</b></summary>
<br>

Requires Node, pnpm and Docker.

```bash
pnpm install
docker compose up -d          # local Postgres on :5432
```

Create `.env`:

```
DATABASE_URL="postgresql://amber:password@localhost:5432/mode_switchboard"
```

```bash
pnpm prisma migrate dev
pnpm dev                      # http://localhost:3000
```
</details>

<details>
<summary><b>Docs</b></summary>
<br>

| Path | What's inside |
|---|---|
| [`SPEC.md`](SPEC.md) | Intent, constraints, scope, decisions |
| [`ROADMAP.md`](ROADMAP.md) | The slices and where things stand |
| [`docs/FEATURE_SPECS/`](docs/FEATURE_SPECS/) | Behavior and test scenarios for each feature |
| [`docs/DOMAIN_NOTES.md`](docs/DOMAIN_NOTES.md) | What modes and re-entry mean here |
</details>

<br>

<p align="center"><sub><a href="LICENSE">AGPL-3.0</a>. Banner set in Cormorant Garamond (<a href="assets/fonts/OFL-Cormorant.txt">SIL Open Font License</a>).</sub></p>
