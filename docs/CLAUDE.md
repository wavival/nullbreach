# docs (`@nullbreach/docs`)

Preliminary, noindex Astro documentation site on its own Vercel project, with the `ui` Storybook published under `/storybook`. Repository rules are in the root `CLAUDE.md` and `AGENTS.md`.

- Pages are Markdown under `src/pages/` with `DocsLayout.astro`, rendered from `@nullbreach/ui` at build time only.
- The API reference renders `web/docs/api.md` directly; never copy it here.
- `versions.json` is written by the release workflow; do not edit it by hand.
- Checks: `pnpm --filter @nullbreach/docs run lint|typecheck|test|build`. Changelog: `CHANGELOG.md`, released as `docs-vX.Y.Z`.
