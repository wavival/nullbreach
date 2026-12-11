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

- **Atoms:** `Brand`, `Button`, `ButtonLink`, `Input`, `PasswordInput`, `Textarea`, `Label`, `Notice`, `Prompt`, `SeverityBadge`, `SeverityDot`, `SkipLink`, `Tag`, `TerminalLink`, `GoogleMark`.
- **Molecules:** `FormField`, `Panel`, `WindowFrame`, `TagList`, `OutputBlock`, `Prose`.
- **Organisms:** `SiteHeader`, `SiteFooter`.

## Rules

- Components never import a router. Links take a `linkAs` component; `web` passes a `next/link` adapter.
- Every component renders on the server (`renderToStaticMarkup` is tested), so Astro can render it without client JavaScript.
- A product never styles its own version of a component. When one is missing, it is added to `ui/` with a story, a test and an accessibility check.

## Quality gates

- Vitest with coverage thresholds (80% lines, functions and statements, 75% branches).
- Playwright and axe check every story against WCAG 2.2 AA (`pnpm --filter @nullbreach/ui run test:e2e`).
