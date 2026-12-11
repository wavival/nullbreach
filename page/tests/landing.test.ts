import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { GET } from "@/pages/robots.txt";

const src = fileURLToPath(new URL("../src", import.meta.url));

function files(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? files(path) : [path];
  });
}

describe("landing", () => {
  it("ships no client-side component JavaScript", () => {
    for (const file of files(src).filter((f) => f.endsWith(".astro"))) {
      expect(readFileSync(file, "utf8"), file).not.toMatch(/\sclient:[a-z]+/);
    }
  });

  it("renders one h1 and structured data in the shared landing", () => {
    const landing = readFileSync(join(src, "components/Landing.astro"), "utf8");
    expect(landing.match(/<h1[\s>]/g)).toHaveLength(1);
    expect(landing).toContain('type="application/ld+json"');
    expect(landing).toMatch(/rel="canonical"/);
  });

  it("serves the Spanish and English routes from the same component", () => {
    const es = readFileSync(join(src, "pages/index.astro"), "utf8");
    const en = readFileSync(join(src, "pages/en/index.astro"), "utf8");
    expect(es).toContain("@/components/Landing.astro");
    expect(en).toMatch(/lang="en"/);
  });

  it("points robots.txt at the sitemap under the public base path", async () => {
    const response = GET({
      site: new URL("https://www.wavival.dev"),
    } as Parameters<typeof GET>[0]) as Response;
    const body = await response.text();
    expect(body).toContain("Allow: /");
    expect(body).toContain(
      "Sitemap: https://www.wavival.dev/nullbreach/sitemap-index.xml",
    );
  });
});

describe("unreferencedBundles", () => {
  it("drops only the bundles no built file mentions", async () => {
    const { unreferencedBundles } = await import("@/lib/prune");
    expect(
      unreferencedBundles({
        "index.html": '<script src="/nullbreach/_astro/page.abc.js"></script>',
        "_astro/page.abc.js": "import './chunk.def.js'",
        "_astro/chunk.def.js": "export {}",
        "_astro/client.xyz.js": "react-dom",
      }),
    ).toEqual(["_astro/client.xyz.js"]);
  });
});
