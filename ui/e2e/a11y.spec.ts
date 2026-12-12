import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const STORIES = [
  "atoms-button--primary",
  "atoms-button--ghost",
  "atoms-button--outline",
  "atoms-button--disabled",
  "atoms-button--as-link",
  "atoms-button--wordmark",
  "atoms-button--fields",
  "atoms-button--severities",
  "atoms-button--terminal",
  "molecules-windowframe--window",
  "molecules-windowframe--panel-with-history",
  "molecules-windowframe--field",
  "molecules-windowframe--tags",
  "molecules-windowframe--analyzer",
  "molecules-windowframe--document",
  "organisms-siteheader--header",
  "organisms-siteheader--footer",
  "templates-landing--header",
  "templates-landing--hero",
  "templates-landing--features",
  "templates-landing--steps",
  "templates-landing--profile",
];

test.describe("WCAG 2.2 AA", () => {
  for (const storyId of STORIES) {
    test(`${storyId} has no accessibility violations`, async ({ page }) => {
      await page.goto(`/iframe.html?id=${storyId}&viewMode=story`);
      await page.locator("#storybook-root").waitFor({ state: "visible" });
      const results = await new AxeBuilder({ page })
        .include("#storybook-root")
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();
      expect(results.violations).toEqual([]);
    });
  }
});
