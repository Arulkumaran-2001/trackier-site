// Built from the site URL so the sitemap links always match the deployed address.
// Search and AI crawlers are all welcome. A crawler that has its own group ignores the "*" group,
// so the private paths are repeated in every group.
const AI_CRAWLERS = [
  "GPTBot", "OAI-SearchBot", "PerplexityBot", "Perplexity-User",
  "Google-Extended", "Applebot-Extended", "CCBot", "Bytespider", "Amazonbot", "meta-externalagent",
];
const PRIVATE = ["/thankyou/", "/api/"];

export function GET({ site }: { site?: URL }) {
  const base = (site?.href ?? "https://pathwise-site.pages.dev/").replace(/\/$/, "");
  const group = (agents: string[]) => `${agents.map((a) => `User-agent: ${a}`).join("\n")}\nAllow: /\n${PRIVATE.map((p) => `Disallow: ${p}`).join("\n")}\n`;
  const body = [group(["*"]), group(AI_CRAWLERS), `Sitemap: ${base}/sitemap.xml\nSitemap: ${base}/sitemap-index.xml\n`].join("\n");
  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
