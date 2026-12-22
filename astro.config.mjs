import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { writeFileSync } from "node:fs";

// Writes /sitemap.xml next to the generated sitemap-index.xml, so both common addresses work.
const rootSitemap = (site) => ({
  name: "root-sitemap",
  hooks: {
    "astro:build:done": ({ dir, pages }) => {
      const base = site.replace(/\/$/, "");
      const urls = pages.map((p) => p.pathname).filter((p) => !p.startsWith("thankyou") && !p.startsWith("404")).sort()
        .map((p) => "<url><loc>" + base + "/" + p + "</loc></url>").join("");
      writeFileSync(new URL("sitemap.xml", dir), '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + urls + "</urlset>");
    },
  },
});
const SITE = process.env.SITE_URL || "https://pathwise-site.pages.dev";

export default defineConfig({
  // Set SITE_URL when building for a real address (see README). The default is a placeholder.
  site: SITE,
  trailingSlash: "always",
  build: { format: "directory" },
  integrations: [sitemap({ filter: (page) => !page.includes("/thankyou/") }), rootSitemap(SITE)],
  // assetsInlineLimit 0 keeps every script a separate file, so the Content-Security-Policy needs no inline-script exceptions.
  vite: { plugins: [tailwindcss()], build: { assetsInlineLimit: 0 } },
});
