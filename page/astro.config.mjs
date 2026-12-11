import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://www.wavival.dev",
  base: "/nullbreach",
  output: "static",
  // React renders @nullbreach/ui at build time only: no client:* directive,
  // so the landing ships no component JavaScript.
  integrations: [react(), sitemap()],
});
