# Contributing to NullBreach

**Last updated:** October 4, 2026

Thank you for contributing. This process keeps changes secure, traceable, and deployable.

## Prerequisites

- Node.js 24.x
- pnpm 11, enabled with `corepack enable`
- Access to the existing Prisma Postgres resource, or a compatible local PostgreSQL database
- An OpenAI API key for live AI flows

## Setup

```bash
git clone git@github.com:wavival/nullbreach.git
cd nullbreach
cp .env.example web/.env.local
docker compose up --build
docker compose run --rm web pnpm run db:migrate
docker compose run --rm web pnpm run typecheck
```

Install, test, lint and migrate inside the `web` service (`docker compose run --rm web <command>`), never on the workstation. A dependency change is picked up with `docker compose up --build --renew-anon-volumes`.

Replace the safe placeholders in `web/.env.local` with local-only credentials. Never commit that file.

## Branches

Create every work branch from an up-to-date `dev` branch:

```bash
git switch dev
git pull --ff-only
git switch -c feature/short-description
```

Valid prefixes are `feature`, `fix`, and `chore`. Renovate branches (`renovate/*`) are accepted only when Renovate creates them.

## Commits

Use strict Conventional Commits:

```text
feat(auth): add registration validation
fix(api): reject oversized chat questions
chore(docs): document the health endpoint
```

Enforced by `commitlint.config.cjs` and reusable GitHub workflows.

Allowed types are `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, and `revert`.

Allowed scopes are `api`, `ui`, `db`, `auth`, `ci`, `deploy`, `docs`, `config`, `tests`, `security`, `deps`, `core`, `seo`, `a11y`, and `billing`.

Do not use em dashes in commit headers or generated documentation. Local hooks and CI enforce branch names, commit format, and common secret patterns.

## Verification

Run the complete local gate before opening a pull request:

```bash
pnpm run verify
pnpm run test:e2e
pnpm audit --audit-level=critical
```

`pnpm run check` runs the same lint, format, typecheck and affected tests as the CI gate and is the quick check before every push.

Review the full diff for accidental credentials, generated files, dead code, stale documentation, and unrelated changes.

## Pull requests

1. Open work PRs only against `dev`.
2. Wait for branch validation, commitlint, quality, coverage, build, E2E, static review, dependency audit, and secret scanning. Commitlint validates all work commits and the title of promotion PRs.
3. Merge only after every required check succeeds.
4. Promote with `dev -> stg`, then `stg -> main`.
5. Do not merge a promotion while any check or applicable deployment is incomplete.
6. Delete the merged work branch locally and remotely after the merge into `dev` is confirmed.

The `stg` and `main` branches are permanent and must never be deleted.

## Database changes

Create a new migration for every schema change:

```bash
pnpm --filter @nullbreach/web exec prisma migrate dev --name short-description
pnpm run db:validate
```

Never rewrite an applied migration. Deployment workflows run `prisma migrate deploy` before publishing the new artifact.

## API changes

Update [internal/api.md](internal/api.md) whenever a route, method, authentication rule, request body, response body, limit, or status code changes. Update `.env.example`, README, CLAUDE, AGENTS, and DESIGN when their documented contract changes. Changes to `page/` must pass `pnpm run typecheck --filter=@nullbreach/page` and remain static, accessible, and indexable.

## Interface changes

`web`, `page` and `docs` build their interface only from `@nullbreach/ui` (`ui/`). Do not style a local look-alike of a component: when one is missing, add it to `ui/` with a story, a unit test and an entry in `ui/e2e/a11y.spec.ts`, then use it. Before opening the PR run `pnpm --filter @nullbreach/ui run test:e2e`, which checks every story against WCAG 2.2 AA. `page` and `docs` render the components at build time only: never add a `client:*` directive.

`docs/` is a preliminary, noindex site. It renders the API reference from `internal/api.md`, so keep that file the single source.

## Security reports

Do not open a public issue containing secrets, personal data, private URLs, or actionable exploit details. Use GitHub's private vulnerability reporting for suspected security issues.

## License

By contributing, you agree that your contribution is licensed under the repository's [MIT License](LICENSE).
