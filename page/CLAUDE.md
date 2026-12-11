# page (`@nullbreach/page`)

Static Astro landing for `/nullbreach` (Spanish) and `/nullbreach/en` (English), the only indexed surface. Repository rules are in the root `CLAUDE.md` and `AGENTS.md`.

- Render `@nullbreach/ui` React components at build time only: never add a `client:*` directive. The `pruneUnreferencedBundles` integration (`src/lib/prune.ts`) drops the hydration client that `@astrojs/react` emits anyway.
- Both languages come from `src/components/Landing.astro`; keep title, description, canonical, hreflang, Open Graph and JSON-LD in step for both.
- Import through the `@/` alias. `src/styles/global.css` holds section layout only, layered under the ui utilities by `src/styles/page.css`.
- Checks: `pnpm --filter @nullbreach/page run lint|typecheck|test|build`. Changelog: `CHANGELOG.md`, released as `page-vX.Y.Z`.
