# Changelog

Changes to `page/` (`@nullbreach/page`), released as `page-vX.Y.Z`. Published by `web` under `/nullbreach`.

## Unreleased

- Moved the landing to `page/` and rendered it with `@nullbreach/ui` at build time, with no client JavaScript.
- Dropped the unused React hydration client from the build output and gave the findings panel a group role.
- Added ESLint, Prettier and Vitest checks.
- Removed the landing's own stylesheet (743 lines, 22 hard-coded colours): every section is now composed from `@nullbreach/ui` components.
