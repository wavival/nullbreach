---
layout: "@/layouts/DocsLayout.astro"
title: Architecture
description: How the NullBreach components fit together.
---

# Architecture

The browser talks only to the Next.js application. Route handlers reach PostgreSQL through Prisma and OpenAI through the official server SDK; no database credential, session secret or OpenAI key reaches a client bundle.

```text
Browser
  -> Astro landing (page/, static, indexable)
  -> Next.js product (web/app, web/components)
  -> Route handlers (web/app/api, web/lib, web/prisma)
     -> NextAuth session validation
     -> Prisma ORM -> Prisma Postgres
     -> OpenAI Responses API
     -> Brevo SMTP API for password resets
```

## Public surface

NullBreach is a child microfrontend of `wavival.dev`, mounted at `/nullbreach`. The `web` build copies the `page` build into its public folder, so one deployment serves the landing (`/nullbreach`, `/nullbreach/en`, sitemap, robots) and the product routes (`/nullbreach/:path*`). Only the landing is indexable.

## Interface

`web`, `page` and `docs` build their interface only from `@nullbreach/ui`. The landing and this site render its React components at build time, with no client JavaScript; the product uses them as regular React components. See [UI library](/ui/).

## Environments

| Branch | Environment       | Database                        |
| ------ | ----------------- | ------------------------------- |
| `stg`  | Vercel Preview    | `nullbreach-stg-postgres`       |
| `main` | Vercel Production | `prisma-postgres-amber-crystal` |

Staging and production never share a database, session secret or OpenAI key.
