// Ships the framework-neutral tokens and the Tailwind theme next to the
// precompiled styles.css that vite emits.
import { copyFileSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";

const distDir = resolve("dist");
mkdirSync(distDir, { recursive: true });
copyFileSync(resolve("src/styles/tokens.css"), resolve(distDir, "tokens.css"));
copyFileSync(resolve("src/styles/theme.css"), resolve(distDir, "theme.css"));
copyFileSync(resolve("src/styles/base.css"), resolve(distDir, "base.css"));
