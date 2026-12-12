# page (`@nullbreach/page`)

Static Astro landing for `/nullbreach` (Spanish) and `/nullbreach/en` (English), the only indexed surface. Repository rules are in the root `CLAUDE.md` and `AGENTS.md`.

- Render `@nullbreach/ui` React components at build time only: never add a `client:*` directive. The `pruneUnreferencedBundles` integration (`src/lib/prune.ts`) drops the hydration client that `@astrojs/react` emits anyway.
- Both languages come from `src/components/Landing.astro`; keep title, description, canonical, hreflang, Open Graph and JSON-LD in step for both.
- Import through the `@/` alias. The page has no CSS of its own and no utility classes: `src/styles/page.css` only imports `@nullbreach/ui/styles.css` and `base.css`, and every section is composed from ui components (`Section`, `Grid`, `Stack`, `SectionHeading`, `FindingsPanel` and the rest). A layout the library lacks is added to `ui/`.
- Pass data, never JSX, as props to a ui component: Astro markup is not a React node. Children are fine.
- Checks: `pnpm --filter @nullbreach/page run lint|typecheck|test|build`. Changelog: `CHANGELOG.md`, released as `page-vX.Y.Z`.
