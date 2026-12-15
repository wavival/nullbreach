import react from "@astrojs/react";
import { fileURLToPath } from "node:url";
import { defineConfig } from "astro/config";

export default defineConfig({
  output: "static",
  // React renders @nullbreach/ui at build time only; pages ship no
  // component JavaScript.
  integrations: [react()],
  vite: {
    resolve: {
      alias: {
        // The API reference lives next to the route handlers, in web/docs/.
        "@web-docs": fileURLToPath(new URL("../web/docs", import.meta.url)),
      },
    },
  },
});
