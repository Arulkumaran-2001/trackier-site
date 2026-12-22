// Built from the site URL so the sitemap link always matches the deployed address.
export function GET({ site }: { site?: URL }) {
  const base = (site?.href ?? "https://pathwise-site.pages.dev/").replace(/\/$/, "");
  return new Response(`User-agent: *\nAllow: /\nDisallow: /thankyou/\n\nSitemap: ${base}/sitemap-index.xml\n`, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
