---
layout: "@/layouts/DocsLayout.astro"
title: Introduction
description: What NullBreach is and how its repository is organized.
---

# NullBreach documentation

NullBreach is an AI-assisted application security workspace: an authenticated chat about secure development and an OWASP-oriented code analyzer, with a public bilingual landing.

This site is a **preliminary** developer reference. It is not indexed by search engines; the public product lives at [wavival.dev/nullbreach](https://www.wavival.dev/nullbreach).

## Components

| Folder  | Package            | What it is                                                         |
| ------- | ------------------ | ------------------------------------------------------------------ |
| `web/`  | `@nullbreach/web`  | Next.js App Router product and API (auth, chat, analysis)          |
| `page/` | `@nullbreach/page` | Static Astro landing, published by `web` under `/nullbreach`       |
| `ui/`   | `@nullbreach/ui`   | Design system: tokens, Tailwind v4 theme, React components         |
| `docs/` | `@nullbreach/docs` | This site, with the `ui` Storybook under [/storybook](/storybook/) |

## Where to go next

- [Getting started](/getting-started/): run the stack in Docker and the command catalog.
- [Architecture](/architecture/): how the parts fit and where secrets live.
- [API reference](/api/): every route handler and its contract.
- [UI library](/ui/): tokens, components and how to add one.
