// Copies the @nullbreach/ui Storybook build into dist/storybook, so the docs
// deployment serves it at /storybook. turbo builds it first (turbo.json).
import { cpSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const uiRoot = dirname(
  fileURLToPath(import.meta.resolve("@nullbreach/ui/package.json")),
);
const source = join(uiRoot, "storybook-static");
if (!existsSync(source)) {
  console.error(
    "ui/storybook-static is missing: run `pnpm turbo run build --filter=@nullbreach/docs`.",
  );
  process.exit(1);
}
cpSync(source, "dist/storybook", { recursive: true });
console.log("Published the ui Storybook to dist/storybook.");
