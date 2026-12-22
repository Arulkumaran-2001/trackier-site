import { site } from "../data/site";
import { getPosts } from "../lib/blog";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// Blog feed. Drafts are already left out by getPosts().
export async function GET() {
  const posts = await getPosts();
  const items = posts
    .map((p) => {
      const url = `${site.url}/blog/${p.id}/`;
      return `<item><title>${esc(p.data.title)}</title><link>${url}</link><guid isPermaLink="true">${url}</guid><pubDate>${p.data.date.toUTCString()}</pubDate><category>${esc(p.data.category)}</category><description>${esc(p.data.excerpt)}</description></item>`;
    })
    .join("");
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>Pathwise blog</title><link>${site.url}/blog/</link><description>Guides and playbooks on partner marketing, tracking, fraud and payouts.</description><language>en</language><lastBuildDate>${(posts[0]?.data.date ?? new Date()).toUTCString()}</lastBuildDate><atom:link href="${site.url}/rss.xml" rel="self" type="application/rss+xml"/>${items}</channel></rss>`;
  return new Response(xml, { headers: { "content-type": "application/rss+xml; charset=utf-8" } });
}
