// Checks the toolchain versions and that the local ports are free.
import { execSync } from "node:child_process";
import { readFile } from "node:fs/promises";
import { createServer } from "node:net";

const root = new URL("../", import.meta.url);
const problems = [];

const nvmrc = (await readFile(new URL(".nvmrc", root), "utf8")).trim();
const nodeMajor = process.versions.node.split(".")[0];
if (nodeMajor !== nvmrc) {
  problems.push(`Node ${process.versions.node}, expected ${nvmrc}.x (.nvmrc)`);
}

const manifest = JSON.parse(
  await readFile(new URL("package.json", root), "utf8"),
);
const expectedPnpm = manifest.packageManager.split("@")[1];
let pnpmVersion = "missing";
try {
  pnpmVersion = execSync("pnpm --version", { encoding: "utf8" }).trim();
} catch {}
if (pnpmVersion !== expectedPnpm) {
  problems.push(
    `pnpm ${pnpmVersion}, expected ${expectedPnpm} (packageManager)`,
  );
}

const ports = { web: 3002, page: 4329, ui: 6025, docs: 4406 };
const isFree = (port) =>
  new Promise((resolve) => {
    const server = createServer()
      .once("error", () => resolve(false))
      .once("listening", () => server.close(() => resolve(true)))
      .listen(port, "127.0.0.1");
  });
for (const [component, port] of Object.entries(ports)) {
  if (!(await isFree(port)))
    problems.push(`Port ${port} (${component}) is in use`);
}

if (problems.length > 0) {
  console.error(problems.map((problem) => `- ${problem}`).join("\n"));
  process.exit(1);
}
console.log(`Node ${process.versions.node}, pnpm ${pnpmVersion}, ports free.`);
