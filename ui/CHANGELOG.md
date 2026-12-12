# Changelog

Changes to `ui/` (`@nullbreach/ui`), released as `ui-vX.Y.Z`. Not published: consumers use `workspace:^`.

## Unreleased

- Added the landing building blocks so `page` and `docs` need no CSS of their own: `Section`, `Container`, `Grid`, `GridItem`, `SplitLayout`, `Stack`, `Cluster`, `CommandLine`, `DisplayHeading`, `Eyebrow`, `IconTile`, `PageLoader`, `SectionLabel`, `Text`, `BulletList`, `FeatureCard`, `JsonBlock`, `LanguageSwitch`, `MetricList`, `MobileMenu`, `ProfileCard`, `ScanProgress`, `SectionHeading`, `StepList`, `Surface` and `FindingsPanel`, the `keyword`, display text, section spacing and content width tokens, and the `base.css` document base.
- `SiteHeader` gained `sticky`, `width`, `languages`, `cta` and `menuLabel` (collapses the navigation into a menu below md).
- Added the design system: unified `--nb-*` tokens, a Tailwind v4 theme, router-agnostic React components (atoms, molecules, organisms), Storybook on port 6025 and an axe WCAG 2.2 AA suite over every story.
