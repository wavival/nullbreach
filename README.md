# NullBreach

> Open-source AppSec guidance and code analysis for developers who need context before remediation.

NullBreach is an MIT-licensed application-security assistant. Its public, bilingual landing is a static Astro subproject; the authenticated product is a Next.js application with Prisma Postgres, NextAuth, and OpenAI.

## Table of contents

- [Product](#product)
  - [Public landing](#public-landing)
  - [Authenticated product](#authenticated-product)
- [Architecture](#architecture)
- [Public resources](#public-resources)
- [Discoverability](#discoverability)
- [Case study](#case-study)
- [Quick start](#quick-start)
- [Quality and security](#quality-and-security)
- [Contributing and license](#contributing-and-license)

## Product

### Public landing

`page/` is a static Astro site for the public `/nullbreach` and `/nullbreach/en` routes. It contains the product overview, technical limits, author information, contact details, structured data, canonical URLs, robots directives, and sitemap.

### Authenticated product

The Next.js application in `web/` owns sign-in, registration, password recovery, chat, code analysis, history, Swagger, health, API routes, authentication, and persistence. It is not indexable.

## Architecture

| Component                                 | Package            | Technology         | Responsibility                        |
| ----------------------------------------- | ------------------ | ------------------ | ------------------------------------- |
| `page/`                                   | `@nullbreach/page` | Astro              | Static, indexable product landing     |
| `ui/`                                     | `@nullbreach/ui`   | React, Tailwind v4 | Design system: tokens and components  |
| `docs/`                                   | `@nullbreach/docs` | Astro              | Preliminary docs site, not indexed    |
| `web/app/`, `web/components/`             | `@nullbreach/web`  | Next.js App Router | Authenticated product interface       |
| `web/app/api/`, `web/lib/`, `web/prisma/` | `@nullbreach/web`  | Next.js, Prisma    | API boundary, auth, AI, persistence   |
| `web/docs/`                               |                    | Markdown           | API reference and roadmap             |
| `internal/`                               |                    | Markdown           | Case study                            |
| `.github/workflows/`                      |                    | GitHub Actions     | Quality, security, and delivery gates |

The repository is a pnpm workspace driven by Turborepo. `web`, `page` and `docs` build their interface only from `@nullbreach/ui` (`pnpm --filter @nullbreach/ui dev` opens its Storybook on port 6025). `docs` (port 4406) renders the developer guide and the API reference from `web/docs/api.md`, publishes the Storybook under `/storybook`, and deploys to its own Vercel project through `deploy-docs.yml` once the `VERCEL_DOCS_PROJECT_ID` secret exists. Every command runs from the root, and `--filter=<package>` picks one component.

The shared public contract is `https://www.wavival.dev/nullbreach`. The build publishes the Astro output as static files in the Next.js deployment, which serves the exact landing paths (`/nullbreach`, `/nullbreach/en`, sitemap, and robots) and preserves `/nullbreach/:path*` for product routes.

## Public resources

- Product: [www.wavival.dev/nullbreach](https://www.wavival.dev/nullbreach)
- English landing: [www.wavival.dev/nullbreach/en](https://www.wavival.dev/nullbreach/en)
- Sign in: [www.wavival.dev/nullbreach/login](https://www.wavival.dev/nullbreach/login)
- English sign in: [www.wavival.dev/nullbreach/en/login](https://www.wavival.dev/nullbreach/en/login)
- Swagger UI: [production](https://www.wavival.dev/nullbreach/swagger) and local (`http://nullbreach.localhost:3002/nullbreach/swagger`)
- OpenAPI document: [production](https://www.wavival.dev/nullbreach/api/openapi) and local (`http://nullbreach.localhost:3002/nullbreach/api/openapi`)
- API reference: [web/docs/api.md](web/docs/api.md)
- Case study: [internal/case-study.md](internal/case-study.md)
- Repository: [github.com/wavival/nullbreach](https://github.com/wavival/nullbreach)
- Crawler guidance: [robots.txt](https://www.wavival.dev/nullbreach/robots.txt), [sitemap](https://www.wavival.dev/nullbreach/sitemap-index.xml), and [llms.txt](https://www.wavival.dev/nullbreach/llms.txt)

The source includes Swagger and OpenAPI routes. The current production deployment returns `404` for them until it is redeployed with the current source.

## Discoverability

The public landing is the indexable surface. It has localized canonical and alternate URLs, Open Graph and Twitter metadata, JSON-LD software and website data, a sitemap, `robots.txt`, and `llms.txt`.

The authenticated product, API, and Swagger routes are `noindex`. This keeps indexed content focused on the public explanation of the project while preserving navigable technical documentation for people who need it.

The landing uses semantic landmarks, a skip link, labeled navigation, visible keyboard focus, descriptive image alternative text, image dimensions, lazy loading, and reduced-motion behavior. It is static and contains no runtime secrets or client-side application data fetches.

## Case study

Read the [NullBreach case study](internal/case-study.md) for the problem scope, architecture, security boundaries, and public technical resources.

## Quick start

### Requirements

- Node.js 24.x
- pnpm 11 (the exact version is `packageManager` in `package.json`; enable it with `corepack enable`)
- PostgreSQL-compatible `DATABASE_URL`

Google sign-in is enabled only when both `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` are configured. See [.env.example](.env.example) for the OAuth callback URLs.

- OpenAI API key for live chat and analysis

### Install and run the product

Development runs in Docker: the workstation needs only Docker and git.

```bash
git clone git@github.com:wavival/nullbreach.git
cd nullbreach
cp .env.example web/.env.local
docker compose up --build
docker compose run --rm web pnpm run db:migrate
```

`compose.yml` starts PostgreSQL (port 55470), web, page, the ui Storybook and docs from the `dev` stage of the `Dockerfile`; `.devcontainer/devcontainer.json` attaches the editor to the `web` service. Every command below runs inside it, for example `docker compose run --rm web pnpm run check`. Outside Docker, the same commands work with Node 24 and `corepack enable`:

```bash
pnpm run setup
pnpm run db:migrate
pnpm dev
```

`pnpm run setup` installs the workspace, creates `web/.env.local` from `.env.example` and installs the git hooks. `pnpm dev` starts the product on `http://nullbreach.localhost:3002/nullbreach`, the landing on `http://nullbreach.localhost:4329/nullbreach`, the ui Storybook on `http://localhost:6025` and the docs on `http://localhost:4406`; `pnpm dev --filter=@nullbreach/page` runs only the landing. `pnpm run help` lists every command.

## Quality and security

```bash
pnpm run verify
pnpm run test:e2e
pnpm audit --audit-level=critical
```

`pnpm run verify` includes Astro checks and build, Next.js validation and build, Prisma validation, TypeScript, formatting, linting, and unit coverage. Playwright tests the authenticated product separately, and `test:e2e` also runs the ui axe suite over every Storybook story.

Read [SECURITY.md](SECURITY.md) before reporting a vulnerability. The landing must remain static and free of secrets; the product reads runtime secrets only from server-side environment variables documented in [.env.example](.env.example).

## Contributing and license

Fork, clone, study, modify, and distribute NullBreach under the [MIT License](LICENSE). Contributions follow [CONTRIBUTING.md](CONTRIBUTING.md); work branches target `dev` and advance only after all required checks pass.
