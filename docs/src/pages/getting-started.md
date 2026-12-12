---
layout: "@/layouts/DocsLayout.astro"
title: Getting started
description: Run NullBreach locally in Docker and use the command catalog.
---

# Getting started

Development happens inside Docker. The workstation needs Docker and git, nothing else.

## Run the stack

1. Copy `.env.example` to `web/.env.local` and fill the values you need (`pnpm run setup` does it inside the container).
2. Start everything:

   ```bash
   docker compose up --build
   ```

3. Apply the database migrations once:

   ```bash
   docker compose run --rm web pnpm run db:migrate
   ```

| Service | Port  | URL                                 |
| ------- | ----- | ----------------------------------- |
| web     | 3002  | `http://localhost:3002/nullbreach`  |
| page    | 4329  | `http://localhost:4329/nullbreach`  |
| ui      | 6025  | `http://localhost:6025` (Storybook) |
| docs    | 4406  | `http://localhost:4406`             |
| db      | 55470 | PostgreSQL 17                       |

## Command catalog

Every command runs from the repository root; `--filter=@nullbreach/<component>` picks one. `pnpm run help` prints the list.

| Command               | What it does                                                   |
| --------------------- | -------------------------------------------------------------- |
| `pnpm run setup`      | Install, create `web/.env.local`, install git hooks            |
| `pnpm run doctor`     | Check Node, pnpm and the local ports                           |
| `pnpm dev`            | Run every component in development mode                        |
| `pnpm build`          | Production build of every component                            |
| `pnpm run lint`       | ESLint and Prisma schema validation                            |
| `pnpm run typecheck`  | `tsc` and `astro check`                                        |
| `pnpm test`           | Unit tests of every component                                  |
| `pnpm run test:e2e`   | Playwright (web) and the axe accessibility suite (ui)          |
| `pnpm run check`      | Lint, format, typecheck and affected tests: run before pushing |
| `pnpm run verify`     | The full CI quality job                                        |
| `pnpm run db:migrate` | Apply committed Prisma migrations                              |

Components that have nothing to do for a command print `not applicable` and exit successfully.

## Delivery

Work branches (`feature/*`, `fix/*`, `chore/*`) open pull requests into `dev`. `dev` is promoted to `stg` (preview deployment) and `stg` to `main` (production) through promotion pull requests; GitHub Actions is the only deployment path.
