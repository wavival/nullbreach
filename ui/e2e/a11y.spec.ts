import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

interface StoryIndex {
  entries: Record<string, { id: string; type: "story" | "docs" }>;
}

// Every story in the built Storybook is audited, so a new story cannot skip it.
test("every story meets WCAG 2.2 AA", async ({ page, request }) => {
  test.setTimeout(600_000);
  const index = (await (await request.get("/index.json")).json()) as StoryIndex;
  const stories = Object.values(index.entries)
    .filter((entry) => entry.type === "story")
    .map((entry) => entry.id);
  expect(stories.length).toBeGreaterThan(0);

  const failures: Record<string, string[]> = {};
  for (const storyId of stories) {
    await page.goto(
      `/iframe.html?id=${storyId}&viewMode=story&globals=a11y.manual:!true`,
    );
    await page.locator("#storybook-root").waitFor({ state: "visible" });
    const results = await new AxeBuilder({ page })
      .include("#storybook-root")
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    if (results.violations.length > 0) {
      failures[storyId] = results.violations.map(
        (violation) => `${violation.id} (${violation.nodes.length})`,
      );
    }
  }
  expect(failures).toEqual({});
});
