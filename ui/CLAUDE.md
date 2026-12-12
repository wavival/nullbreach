# ui (`@nullbreach/ui`)

The design system every NullBreach surface renders from: tokens (`src/styles/tokens.css`), the Tailwind v4 theme (`src/styles/theme.css`) and React components in Atomic Design folders. Repository rules are in the root `CLAUDE.md` and `AGENTS.md`.

- Never published: consumers declare `workspace:^X.Y.Z`, so a major release forces each consumer to raise its range in the same PR.
- Components never import a router (links take `linkAs`) and must render with `renderToStaticMarkup`, because `page` and `docs` render them without client JavaScript.
- New components are built only from the tokens and existing atoms and molecules, with a story, a unit test and an entry in `e2e/a11y.spec.ts`.
- `base.css` is the optional document base for consumers without Tailwind preflight (`page`, `docs`). The landing blocks (`Section`, `Grid`, `SplitLayout`, `Stack`, `Cluster`, `FindingsPanel`, `StepList`...) live here so `page` and `docs` carry no CSS; their stories are under `Templates/Landing`.
- Props a consumer fills from Astro must be data (strings, arrays, objects), not React nodes.
- Spacing names shadow the container scale in `max-w-*`: use `max-w-[<size>]`.
- Checks: `lint`, `typecheck`, `test:coverage` (80/80/80/75), `test:e2e` (axe WCAG 2.2 AA), `storybook:build`. Changelog: `CHANGELOG.md`, released as `ui-vX.Y.Z`.
