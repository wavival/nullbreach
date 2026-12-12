# Changelog

## Unreleased

- Added `@nullbreach/ui` (`ui/`), the design system shared by the product, the landing and the docs: unified `--nb-*` tokens, a Tailwind v4 theme, router-agnostic React components, Storybook on port 6025 and an axe WCAG 2.2 AA suite over every story. `web` dropped `tailwind.config.ts` and its local look-alike components; the landing renders the library at build time with no client JavaScript.
- Added a preliminary, noindex documentation site in `docs/` (`@nullbreach/docs`, port 4406) with the `ui` Storybook under `/storybook`, deployed from `stg` and `main` by `deploy-docs.yml` once `VERCEL_DOCS_PROJECT_ID` exists.
- Added the Docker development environment (`Dockerfile`, `compose.yml`, `.devcontainer/`).
- Restructured the repository as a pnpm 11 and Turborepo workspace: the Next.js product moved to `web/` (`@nullbreach/web`), the Astro landing to `page/` (`@nullbreach/page`) and the internal Markdown docs to `internal/`. `npm` and `package-lock.json` are gone; root commands follow the monorepo command catalog (`pnpm run help`), local secrets live in `web/.env.local`, and the Vercel project builds from the `web` root directory.
- Added CodeQL (`codeql.yml`) through the shared `shared-codeql.yml` of `lumina-w/engineering-standards` v1.11.2: JavaScript, TypeScript and workflow code on pushes and pull requests to `dev`, `stg` and `main` and weekly, informational (results in Security > Code scanning).
- Adopted `lumina-w/engineering-standards` v1.11.0: the shared callers moved off `lumina-w/agents@v4`, `ci.yml` reports the `ci / gate` check through `product-ci.yml`, `promote-dev-to-stg.yml` promotes `dev` to `stg`, `.github/CODEOWNERS` follows the standard template, and the repo carries `.agents/agent-standard.md` and `.claude/shared-git-flow.md`, imported from `AGENTS.md` and `CLAUDE.md`.
- Upgraded Next.js and `eslint-config-next` to 16.5.1 and applied `npm audit fix`, clearing the critical and high-severity advisories that failed the dependency audit (36 advisories down to 19 moderate).
- Added `docs/ROADMAP.md` with the pending decisions, security work and product gaps.
- Aligned the landing copy, license line and search keywords with what the code does: AI-assisted analysis instead of static analysis or SAST, and MIT instead of all rights reserved.
- Answered a database failure in password reset with a 503 instead of an unhandled error, and corrected the reset-password section of `docs/api.md`.
- Replaced the stale Supabase mention in the Codex checkpoint with Prisma Postgres.
- Added the Vercel custom `stg` environment and disabled automatic Git deployments.
- Limited deployable environments to `stg` and production from `main`.
- Added database migrations, health checks, and deployed E2E tests to both deployment workflows.
- Pinned runtime dependencies, removed unused Axios code, and resolved high-severity dependency advisories.
- Added input limits, security headers, a database health endpoint, and unit coverage.
- Added English architecture, API, setup, contribution, agent, and environment documentation.
- Added Vercel Microfrontends routing for `wavival.dev/nullbreach` with base-path-aware navigation, authentication, and API calls.
- Separated staging and production into independent Prisma Postgres resources and environment-specific secrets.
- Changed promotion commitlint to validate the Conventional Commit PR title while retaining full commit-range validation for work PRs.

## 2026-09-23

- Allowed Dependabot source branches in branch-flow validation for PRs into `dev`.
- Passed `GITLEAKS_LICENSE` to the gitleaks action.
- Refreshed `.codex/CHECKPOINT.md` after the delivery audit.
- Added commitlint with the NullBreach allowed types and scopes, plus local hook and CI enforcement.
- Restricted work branch naming to `feature/*`, `fix/*`, and `chore/*`.
- Kept auto-merge only for PRs into `dev`, using `PROMOTE_TOKEN`.
- Removed auto-merge workflows for `stg` and `main` so promotion PRs stay manual.
- Added scheduled merged branch cleanup for work branches.
- Added Dependabot configuration for npm and GitHub Actions.
- Updated delivery documentation for the actual Next.js, Prisma, Vercel stack.
- Added the Codex checkpoint for remaining operational findings.
