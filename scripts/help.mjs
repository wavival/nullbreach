// Prints every root command with its description from package.json.
import { readFile } from "node:fs/promises";

const manifest = JSON.parse(
  await readFile(new URL("../package.json", import.meta.url), "utf8"),
);
const descriptions = manifest.scriptDescriptions ?? {};
const names = Object.keys(manifest.scripts);
const width = Math.max(...names.map((name) => name.length));

console.log("Run from the repository root: pnpm run <command>\n");
for (const name of names) {
  console.log(`  ${name.padEnd(width)}  ${descriptions[name] ?? ""}`);
}
console.log(
  "\nOne component: pnpm run <command> --filter=@nullbreach/<web|page>",
);
