import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  reporter: "list",
  use: { baseURL: "http://127.0.0.1:6025" },
  webServer: {
    command: "pnpm run storybook:build && pnpm run storybook:preview",
    url: "http://127.0.0.1:6025",
    reuseExistingServer: !process.env.CI,
    timeout: 180000,
  },
});
