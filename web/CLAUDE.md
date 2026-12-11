# web (`@nullbreach/web`)

Next.js App Router product and API, served at `/nullbreach/:path*`. Repository rules are in the root `CLAUDE.md` and `AGENTS.md`.

- Screens compose `@nullbreach/ui` only; a missing component goes to `ui/`, never styled here. Links use the `components/NextLink.tsx` adapter.
- Route handlers live in `app/api/`, Prisma in `prisma/`, the API contract in `docs/api.md` and the OpenAPI document in `lib/openapi.ts`.
- The build copies the `page` build into `public/nullbreach` (`scripts/publish-landing.mjs`); never edit that folder.
- Secrets come from `web/.env.local`; never read them from a client component.
- `next dev` writes `web/AGENTS.md` with the Next.js agent notes; it is ignored by git.
- Checks: `pnpm --filter @nullbreach/web run lint|typecheck|test|test:e2e`. Changelog: `CHANGELOG.md`, released as `web-vX.Y.Z`.
