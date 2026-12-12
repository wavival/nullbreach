# ui (`@nullbreach/ui`)

The design system every NullBreach surface renders from: tokens (`src/styles/tokens.css`), the Tailwind v4 theme (`src/styles/theme.css`) and React components in Atomic Design folders: `atoms`, `molecules` and `organisms` only, with no templates layer (pages compose organisms in the consumer). Layout primitives (`Section`, `Container`, `Stack`, `Cluster`, `Grid`, `SplitLayout`) are atoms. Repository rules are in the root `CLAUDE.md` and `AGENTS.md`.

- Never published: consumers declare `workspace:^X.Y.Z`, so a major release forces each consumer to raise its range in the same PR.
- Components never import a router (links take `linkAs`) and must render with `renderToStaticMarkup`, because `page` and `docs` render them without client JavaScript.
- A layer imports only from the layers below it; ESLint enforces it. A component is built only from the foundation tokens and lower layers, never with a hard-coded value: a missing value becomes a `--nb-*` token in `tokens.css` and its utility in `theme.css` first.
- Every component has its own `<name>.stories.tsx` (`Atoms/<Name>`, `Molecules/<Name>`, `Organisms/<Name>`) and a unit test. `e2e/a11y.spec.ts` audits every story of the built Storybook with axe, so no list needs updating.
- `src/foundations/` holds the `Foundations/*` Storybook pages (colours, typography, spacing, sizes, radius and shadow, motion, layout), read from `tokens.css`; it is not part of the package.
- `base.css` is the optional document base for consumers without Tailwind preflight (`page`, `docs`). Everything the landing needs lives here so `page` and `docs` carry no CSS.
- Props a consumer fills from Astro must be data (strings, arrays, objects), not React nodes.
- Spacing names shadow the container scale in `max-w-*`: widths are spacing tokens too (`max-w-prose`, `max-w-measure`, `max-w-card-width`).
- Checks: `lint`, `typecheck`, `test:coverage` (80/80/80/75), `test:e2e` (axe WCAG 2.2 AA), `storybook:build`. Changelog: `CHANGELOG.md`, released as `ui-vX.Y.Z`.
