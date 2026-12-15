import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import { pruneUnreferencedBundles } from "@/lib/prune";

export default defineConfig({
  site: "https://www.wavival.dev",
  base: "/nullbreach",
  output: "static",
  // React renders @nullbreach/ui at build time only: no client:* directive,
  // so the landing ships no component JavaScript, and the hydration client
  // @astrojs/react emits anyway is pruned after the build.
  integrations: [react(), sitemap(), pruneUnreferencedBundles()],
});
