---
layout: "@/layouts/DocsLayout.astro"
title: UI library
description: The @nullbreach/ui design system.
---

# UI library

`@nullbreach/ui` (folder `ui/`) is the single source of the NullBreach interface. Browse every component in the [Storybook](/storybook/).

## What it exports

| Export                      | Use                                                                  |
| --------------------------- | -------------------------------------------------------------------- |
| `@nullbreach/ui`            | React components (atoms, molecules, organisms) and `cn`              |
| `@nullbreach/ui/tokens.css` | Foundation tokens as CSS variables (`--nb-*`), usable without React  |
| `@nullbreach/ui/theme.css`  | Tailwind v4 `@theme` mapping of the tokens (`bg-surface`, `text-h3`) |
| `@nullbreach/ui/styles.css` | Precompiled styles of the components, tokens included                |

The components follow Atomic Design with three layers only (no templates: pages compose organisms in the consumer). A layer imports only from the layers below it, and ESLint enforces it.

- **Atoms:** `Brand`, `Button`, `ButtonLink`, `CommandLine`, `DisplayHeading`, `Eyebrow`, `GoogleMark`, `IconTile`, `Input`, `Label`, `Notice`, `PageLoader`, `Prompt`, `SectionLabel`, `SeverityBadge`, `SeverityDot`, `SkipLink`, `Surface`, `Tag`, `TerminalLink`, `Text`, `Textarea`, `WindowFrame`, and the layout primitives `Section`, `Container`, `Stack`, `Cluster`, `Grid`, `GridItem` and `SplitLayout`.
- **Molecules:** `BulletList`, `FeatureCard`, `FormField`, `JsonBlock`, `LanguageSwitch`, `MetricList`, `MobileMenu`, `OutputBlock`, `Panel`, `PasswordInput`, `ProfileCard`, `Prose`, `ScanProgress`, `SectionHeading`, `StepList`, `TagList`.
- **Organisms:** `SiteHeader`, `SiteFooter`, `FindingsPanel`.

The Storybook opens with the **Foundations** pages (colours, typography, spacing, sizes, radius and shadow, motion, layout), generated from `tokens.css`, followed by one entry per component.

## Rules

- Components never import a router. Links take a `linkAs` component; `web` passes a `next/link` adapter.
- Every component renders on the server (`renderToStaticMarkup` is tested), so Astro can render it without client JavaScript.
- Components use only foundation tokens: a missing value becomes a `--nb-*` token first, never a hard-coded size, colour or z-index.
- A product never styles its own version of a component. When one is missing, it is added to `ui/` with a story, a test and an accessibility check.

## Quality gates

- Vitest with coverage thresholds (80% lines, functions and statements, 75% branches).
- Playwright and axe check every story against WCAG 2.2 AA (`pnpm --filter @nullbreach/ui run test:e2e`).
