import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  // Set SITE_URL when building for a real address (see README). The default is a placeholder.
  site: process.env.SITE_URL || "https://pathwise-site.pages.dev",
  trailingSlash: "always",
  build: { format: "directory" },
  integrations: [sitemap({ filter: (page) => !page.includes("/thankyou/") })],
  vite: { plugins: [tailwindcss()] },
});
