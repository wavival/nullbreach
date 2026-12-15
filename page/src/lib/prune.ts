import type { AstroIntegration } from "astro";
import { readdirSync, readFileSync, rmSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

/**
 * Returns the `_astro/*.js` bundles that no other built file references.
 * @astrojs/react always emits its hydration client, even when no page uses a
 * client:* directive, and the landing ships no component JavaScript.
 */
export function unreferencedBundles(files: Record<string, string>): string[] {
  const names = Object.keys(files);
  return names
    .filter((path) => /(^|\/)_astro\/[^/]+\.js$/.test(path))
    .filter((bundle) => {
      const name = bundle.split("/").pop() as string;
      return !names.some(
        (path) => path !== bundle && files[path].includes(name),
      );
    });
}

/** Astro integration that deletes the unreferenced bundles after a build. */
export function pruneUnreferencedBundles(): AstroIntegration {
  return {
    name: "nullbreach:prune-unreferenced-bundles",
    hooks: {
      "astro:build:done": ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        const files = Object.fromEntries(
          walk(root)
            .filter((path) => TEXT.test(path))
            .map((path) => [relative(root, path), readFileSync(path, "utf8")]),
        );
        for (const bundle of unreferencedBundles(files)) {
          rmSync(join(root, bundle));
          logger.info(`pruned unreferenced ${bundle}`);
        }
      },
    },
  };
}

const TEXT = /\.(html|js|css|xml|txt|json|webmanifest)$/;

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });
}
