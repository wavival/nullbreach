// Copies the static Astro landing build into public/nullbreach, so the Next.js
// deployment serves /nullbreach and /nullbreach/en as static files.
import { cp, rm, stat } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const pageDist = fileURLToPath(
  new URL("dist/", import.meta.resolve("@nullbreach/page/package.json")),
);
const target = fileURLToPath(
  new URL("public/nullbreach/", new URL("..", import.meta.url)),
);

try {
  await stat(pageDist);
} catch {
  console.error(
    "The landing build is missing. Run `pnpm build` from the repository root (turbo builds page first).",
  );
  process.exit(1);
}

await rm(target, { recursive: true, force: true });
await cp(pageDist, target, { recursive: true });
console.log(`Published the landing build to ${target}`);
