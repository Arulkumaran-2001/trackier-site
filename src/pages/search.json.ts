import { products } from "../data/products";
import { solutions } from "../data/solutions";
import { getPosts, getCases, getTerms } from "../lib/blog";
import { alts } from "../data/compare";
import { resources } from "../data/resources";

export async function GET() {
  const posts = await getPosts();
  const cases = (await getCases()).map((e) => ({ slug: e.id, ...e.data }));
  const glossary = (await getTerms()).map((e) => ({ slug: e.id, ...e.data }));
  const items = [
    ...products.map((p) => ({ t: p.name, d: p.summary, u: `/${p.slug}/`, k: "Platform" })),
    ...solutions.map((s) => ({ t: s.name, d: s.short, u: `/${s.slug}/`, k: "Solution" })),
    ...posts.map((p) => ({ t: p.data.title, d: p.data.excerpt, u: `/blog/${p.id}/`, k: "Blog" })),
    ...cases.map((c) => ({ t: c.headline, d: c.summary, u: `/case-studies/${c.slug}/`, k: "Case study" })),
    ...glossary.map((g) => ({ t: g.term, d: g.short, u: `/glossary/${g.slug}/`, k: "Glossary" })),
    ...alts.map((a) => ({ t: `Pathwise vs ${a.name}`, d: a.blurb, u: `/compare/${a.slug}/`, k: "Compare" })),
    ...resources.map((r) => ({ t: r.title, d: r.summary, u: r.kind === "checklist" ? `/checklist/#${r.slug}` : `/resources/${r.slug}/`, k: "Resource" })),
    ...[["Datalytics", "The yearly partner marketing index", "/datalytics/"], ["In the news", "Press coverage and commentary", "/in-the-news/"], ["Threads", "Short practical notes from the team", "/threads/"], ["Peak season playbook", "Plan for Black Friday and sales peaks", "/seasonal/"], ["Product updates", "What is new in the platform", "/product-updates/"], ["Events", "Conferences and webinars", "/events-and-conferences/"], ["Trust center", "Security, privacy and compliance", "/trust-center/"], ["Security", "How data is protected", "/security/"], ["Social impact", "Giving back", "/social-impact/"], ["Pricing", "Get a custom quote", "/pricing/"], ["Book a demo", "Talk to a product specialist", "/request-demo/"], ["Free trial", "30 days, first 10,000 conversions free", "/free-trial/"], ["Integrations", "Search 30+ connectors", "/partner-ecosystem/"], ["Link checker", "Trace redirects for any link", "/affiliate-link-checker/"], ["ROI calculator", "Estimate what bad traffic costs", "/roi-calculator/"], ["Careers", "Open roles", "/career/"], ["Newsroom", "Updates and events", "/newsroom/"], ["About us", "Our story", "/about-us/"], ["Contact", "Send us a message", "/contact-us/"]].map(([t, d, u]) => ({ t, d, u, k: "Page" })),
  ];
  return new Response(JSON.stringify(items), { headers: { "content-type": "application/json" } });
}
