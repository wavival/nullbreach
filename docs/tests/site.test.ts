import { readFileSync, readdirSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { NAVIGATION, isCurrent } from "@/navigation";

const pagesDir = new URL("../src/pages/", import.meta.url);

describe("docs site", () => {
  it("keeps every page out of search engines", () => {
    const layout = readFileSync(
      new URL("../src/layouts/DocsLayout.astro", import.meta.url),
      "utf8",
    );
    expect(layout).toContain('content="noindex, nofollow"');
    const robots = readFileSync(
      new URL("../public/robots.txt", import.meta.url),
      "utf8",
    );
    expect(robots).toContain("Disallow: /");
  });

  it("has a page for every navigation entry", () => {
    const pages = readdirSync(pagesDir).map((file) =>
      file.replace(/\.(md|astro)$/, ""),
    );
    for (const item of NAVIGATION) {
      const name = item.href === "/" ? "index" : item.href.replaceAll("/", "");
      expect(pages).toContain(name);
    }
  });

  it("matches the current page with or without a trailing slash", () => {
    expect(isCurrent("/api/", "/api")).toBe(true);
    expect(isCurrent("/", "/api/")).toBe(false);
  });
});
