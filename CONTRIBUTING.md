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

| Variable                                                   | Used for                                                                                                           |
| ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `APP_ENV`                                                  | `local` on a workstation. `infra:nuke`, `db:reset` and `db:restore` run only when it is `local` and you type `yes` |
| `DATABASE_URL`                                             | Prisma Postgres connection                                                                                         |
| `NEXTAUTH_SECRET`, `NEXTAUTH_URL`                          | NextAuth session signing and the public product URL                                                                |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`                 | Optional Google sign-in                                                                                            |
| `BREVO_API_KEY`, `BREVO_SENDER_EMAIL`, `BREVO_SENDER_NAME` | Password-reset email; without them local development logs the reset URL                                            |
| `OPENAI_API_KEY`, `OPENAI_MODEL`                           | Server-side code analysis and chat                                                                                 |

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

Enforced by the shared config in `.commitlintrc.json`, run by lefthook on `commit-msg` (installed by `pnpm run setup`) and by reusable GitHub workflows.

Allowed types are `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, and `revert`.

Allowed scopes are `api`, `ui`, `db`, `auth`, `ci`, `deploy`, `docs`, `config`, `tests`, `security`, `deps`, `core`, `seo`, `a11y`, `billing` and `release` (only for the release PR).

Do not use em dashes in commit headers or generated documentation; no tool checks it. The lefthook `pre-commit` hook formats staged files with each component's Prettier, `commit-msg` checks the format, and CI adds secret scanning (gitleaks).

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
2. Wait for branch validation, commitlint, `ci / gate` (lint, format, typecheck, coverage and build of each component the PR touches), E2E, static review, dependency audit, and secret scanning. Commitlint validates all work commits and the title of promotion PRs.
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

Update [web/docs/api.md](web/docs/api.md) whenever a route, method, authentication rule, request body, response body, limit, or status code changes. Update `.env.example`, README, CLAUDE, AGENTS, and DESIGN when their documented contract changes. Changes to `page/` must pass `pnpm run typecheck --filter=@nullbreach/page` and remain static, accessible, and indexable.

## Interface changes

`web`, `page` and `docs` build their interface only from `@nullbreach/ui` (`ui/`). Do not style a local look-alike of a component: when one is missing, add it to `ui/` with a story, a unit test and an entry in `ui/e2e/a11y.spec.ts`, then use it. Before opening the PR run `pnpm --filter @nullbreach/ui run test:e2e`, which checks every story against WCAG 2.2 AA. `page` and `docs` render the components at build time only: never add a `client:*` directive.

`docs/` is a preliminary, noindex site. It renders the API reference from `web/docs/api.md`, so keep that file the single source.

## Releases

Each component (`web`, `ui`, `page`, `docs`) has its own version, `CHANGELOG.md` and tag, `<component>-vX.Y.Z`. Add your entry under `## Unreleased` in the changelog of the folder you changed. `release.yml` publishes a `-rc.N` pre-release when `stg` moves and the final version when `main` moves, then opens a `chore(release)` PR into `dev` that writes the changelog sections, the `package.json` versions and `docs/versions.json`. `pnpm run release:dry` runs it as a dry run. It needs the `lumina-w-release` App on this repository (`RELEASE_APP_CLIENT_ID` variable, `RELEASE_APP_PRIVATE_KEY` secret); without them it skips with a notice.

## Security reports

Do not open a public issue containing secrets, personal data, private URLs, or actionable exploit details. Use GitHub's private vulnerability reporting for suspected security issues.

## License

By contributing, you agree that your contribution is licensed under the repository's [MIT License](LICENSE).
