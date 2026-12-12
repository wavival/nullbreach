# syntax=docker/dockerfile:1.29
# One image for the whole workspace (Container Dependencies Standard):
# deps -> dev (local, CI) -> build -> runtime (local production preview of web).
ARG NODE_IMAGE=node:26-slim@sha256:d1bc497dd8ceb2b022365a924f667bca16d1cfe64079911ede70f426a8346818

FROM ${NODE_IMAGE} AS base
ENV PNPM_HOME=/pnpm \
    PATH=/pnpm:$PATH \
    COREPACK_ENABLE_DOWNLOAD_PROMPT=0 \
    TURBO_TELEMETRY_DISABLED=1 \
    NEXT_TELEMETRY_DISABLED=1
# openssl for the Prisma engines, git for turbo --affected and the hooks.
RUN apt-get update \
 && apt-get install -y --no-install-recommends openssl ca-certificates git \
 && rm -rf /var/lib/apt/lists/*
RUN corepack enable
WORKDIR /repo

FROM base AS deps
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY web/package.json web/
COPY page/package.json page/
COPY ui/package.json ui/
COPY docs/package.json docs/
RUN --mount=type=cache,id=pnpm-store,target=/pnpm/store \
    pnpm install --frozen-lockfile --ignore-scripts

FROM deps AS dev
COPY . .
RUN pnpm run db:generate
CMD ["pnpm", "dev"]

FROM dev AS build
RUN pnpm run build

FROM base AS runtime
ENV NODE_ENV=production
COPY --from=build --chown=root:root /repo /repo
RUN useradd --uid 10001 --create-home app
USER app
EXPOSE 3002
HEALTHCHECK --interval=30s --timeout=5s --start-period=30s \
  CMD node -e "fetch('http://127.0.0.1:3002/nullbreach/api/health').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"
CMD ["pnpm", "--filter", "@nullbreach/web", "start", "--hostname", "0.0.0.0"]
