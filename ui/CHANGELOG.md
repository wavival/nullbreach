# Changelog

Changes to `ui/` (`@nullbreach/ui`), released as `ui-vX.Y.Z`. Not published: consumers use `workspace:^`.

## Unreleased

- Restructured the library into atoms, molecules and organisms only: the templates layer is gone, the layout primitives (`Section`, `Container`, `Stack`, `Cluster`, `Grid`, `SplitLayout`) and `Surface` and `WindowFrame` are atoms, and `PasswordInput` is a molecule. ESLint rejects imports from the same or a higher layer.
- One story file per component (`Atoms/<Name>`, `Molecules/<Name>`, `Organisms/<Name>`) and new `Foundations/*` pages generated from `tokens.css`. The axe suite now audits every story listed by the built Storybook.
- Replaced the hard-coded sizes, widths, line heights, z-indexes and patterns in components with new `--nb-*` tokens (spacing, sizes, widths, leading, grid, caret, z-index, scanlines).
- `PasswordInput` gained `showText` and `hideText`, so the visible toggle text matches a translated accessible name.
- `SiteFooter` gained `bottomLinks` and `inset`; `Section` gained `spacing="continued"`; `Cluster` gained `nowrap`.
- Added the landing building blocks so `page` and `docs` need no CSS of their own: `Section`, `Container`, `Grid`, `GridItem`, `SplitLayout`, `Stack`, `Cluster`, `CommandLine`, `DisplayHeading`, `Eyebrow`, `IconTile`, `PageLoader`, `SectionLabel`, `Text`, `BulletList`, `FeatureCard`, `JsonBlock`, `LanguageSwitch`, `MetricList`, `MobileMenu`, `ProfileCard`, `ScanProgress`, `SectionHeading`, `StepList`, `Surface` and `FindingsPanel`, the `keyword`, display text, section spacing and content width tokens, and the `base.css` document base.
- `SiteHeader` gained `sticky`, `width`, `languages`, `cta` and `menuLabel` (collapses the navigation into a menu below md).
- Added the design system: unified `--nb-*` tokens, a Tailwind v4 theme, router-agnostic React components (atoms, molecules, organisms), Storybook on port 6025 and an axe WCAG 2.2 AA suite over every story.
