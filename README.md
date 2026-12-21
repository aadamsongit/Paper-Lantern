<p align="center">
  <img src="assets/banner.svg" width="100%" alt="Paper Lantern: a row of folded paper lanterns, one lit. Light one mode at a time.">
</p>

This application is built with neurospicy developers in mind.

Many AuDHD management applications focus on time management. Paper Lantern focuses on associating projects with modes. Pick the mode you're in right now, see only the projects that belong to it, and leave yourself a re-entry note so you know where you left off when you come back.

## Status

Early, being built in vertical slices. Where things stand: [`ROADMAP.md`](ROADMAP.md) ("You are here" at the top).

## Stack

Next.js 16 (App Router), React 19, TypeScript, Prisma 7 + PostgreSQL, Tailwind v4, shadcn/ui, Playwright. pnpm.

## Run it locally

Requires Node, pnpm and Docker.

```bash
pnpm install
docker compose up -d          # local Postgres on :5432
```

Create `.env`:

```
DATABASE_URL="postgresql://amber:password@localhost:5432/mode_switchboard"
```

Then:

```bash
pnpm prisma migrate dev
pnpm dev                      # http://localhost:3000
```

## Docs

- [`SPEC.md`](SPEC.md): intent, constraints, scope, decisions
- [`ROADMAP.md`](ROADMAP.md): slices and current status
- [`docs/FEATURE_SPECS/`](docs/FEATURE_SPECS/): behavior and test scenarios per feature
- [`docs/DOMAIN_NOTES.md`](docs/DOMAIN_NOTES.md): what modes and re-entry mean here

# Rules of this Open Source

You push it, you own it, wherever it came from. Be prepared to explain any PRs in a code review or in comments.
