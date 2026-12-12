# NullBreach Engineering Guide

@AGENTS.md

@.agents/agent-standard.md

**Last updated:** October 4, 2026

## Product and architecture

NullBreach is a pnpm and Turborepo monorepo with an Astro landing in `page/` (`@nullbreach/page`) and a Next.js App Router product in `web/` (`@nullbreach/web`), the `@nullbreach/ui` design system in `ui/` and a preliminary, noindex docs site in `docs/` (`@nullbreach/docs`). The landing is static and indexable; the product owns authenticated UI and APIs.

- UI and routes: `web/app/` and `web/components/`, composed only from the `@nullbreach/ui` design system in `ui/` (tokens, Tailwind v4 theme, React components, Storybook on port 6025). A missing component is added to `ui/`, never styled locally.
- Public landing: `page/`, including bilingual SEO-facing content, sitemap, robots directives, and structured data.
- Authentication: NextAuth Credentials and optional Google OAuth with JWT sessions in HTTP-only cookies.
- Data: Prisma ORM with separate Vercel Marketplace Prisma Postgres resources for production (`prisma-postgres-amber-crystal`) and staging (`nullbreach-stg-postgres`), with the schema in `web/prisma/schema.prisma`.
- AI: the OpenAI SDK is used only by server-side modules and route handlers.
- Email: Brevo is used server-side for password-reset messages when its production variables are configured.
- Tests: Jest in `web/__tests__/unit` and Playwright in `web/__tests__/e2e`.
- API contract: `web/docs/api.md`.
- Design decisions: `DESIGN.md`.

Do not reintroduce client-side AI keys or browser-managed authentication tokens. Keep the landing static: Astro pages that render `@nullbreach/ui` React components at build time only, never with a `client:*` directive.

## Runtime and commands

Use Node.js 24.x and pnpm 11 (`packageManager`, enabled with Corepack). Every command runs from the root; `pnpm run help` lists them and `--filter=@nullbreach/<web|page|ui|docs>` picks one component.

Develop inside Docker (`compose.yml`, `Dockerfile` target `dev`, `.devcontainer/`): `docker compose up --build`, then `docker compose run --rm web <command>`.

```bash
pnpm run setup
pnpm run verify
pnpm run test:e2e
pnpm dev
```

Use `pnpm run db:migrate` for committed migrations. Local secrets live in `web/.env.local`. Create schema changes with a new Prisma migration and never edit a migration already applied to a shared environment.

## Conventions

- Work branches: `feature/*`, `fix/*`, or `chore/*`.
- Commits: `type(scope): message`, enforced by the shared config in `.commitlintrc.json`, run by lefthook on `commit-msg` and by reusable GitHub workflows.
- Allowed types: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`.
- Allowed scopes: `api`, `ui`, `db`, `auth`, `ci`, `deploy`, `docs`, `config`, `tests`, `security`, `deps`, `core`, `seo`, `a11y`, `billing`, `release`.
- Commit headers and generated documentation must not contain em dashes. No tool checks it: apply it by hand.
- Remove unused dependencies, variables, imports, routes, and documentation in the same change that makes them obsolete.

## Mandatory delivery flow

Only `feature/* -> dev -> stg -> main` is permitted. Never commit directly to an environment branch.

- Work PRs target `dev` and may use squash merge after every required check passes.
- `dev -> stg` and `stg -> main` use promotion PRs.
- Commitlint validates every work commit and the Conventional Commit title of each promotion PR, so historical commits do not block environment synchronization.
- A source commit cannot advance while any required check is pending, failing, cancelled, skipped after failure, or unavailable.
- `stg` must deploy successfully before a `stg -> main` promotion.
- Delete merged work branches locally and remotely after confirming the merge into `dev`.

## Vercel environments

Only two deployable environments are used:

- `preview`: the Vercel Preview environment used only by the `stg` branch.
- `production`: the Vercel production environment bound to `main`.

Automatic Git deployments are disabled in `vercel.json`. GitHub Actions performs all builds, migrations, deployments, health checks, and deployed E2E tests. Do not deploy `dev`, feature branches, Renovate branches, or previews from branches other than `stg`.

The Next.js product is a child microfrontend of `wavival-dev` at `/nullbreach/:path*`. The `web` build copies the `page` build (`web/scripts/publish-landing.mjs`) and publishes the Astro landing and its crawl assets at `/nullbreach` and `/nullbreach/en`; the product owns nested routes. Keep the parent routing contract, `web/lib/paths.ts`, Next.js rewrites, NextAuth configuration, browser links, and API requests synchronized.

Public indexing is limited to the Astro Spanish and English landing routes. The Next.js product is noindex and must not add authenticated routes to a sitemap.

## Secrets and data

- Never commit `.env.local`, `DATABASE_URL`, `NEXTAUTH_SECRET`, `OPENAI_API_KEY`, Vercel tokens, or database credentials.
- Keep `.env.example` explanatory and free of real credentials.
- Variables prefixed with `NEXT_PUBLIC_` are browser-visible and must never contain secrets.
- Treat authentication, authorization, untrusted input, migrations, and CI/CD as security-sensitive changes.

`AGENTS.md` is the authoritative delivery policy for automated agents.

## Shared git flow

<!-- shared-git-flow:start -->

@.claude/shared-git-flow.md

<!-- shared-git-flow:end -->
