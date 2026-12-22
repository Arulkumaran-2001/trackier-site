// Plain-text summaries of the site for language-model crawlers (llms.txt and llms-full.txt).
// Both files are generated from the same data and Markdown that build the pages, so they cannot drift.
import { site } from "../data/site";
import { products } from "../data/products";
import { solutions } from "../data/solutions";
import { tiers, pricingFaq, features } from "../data/pricing";
import { alts } from "../data/compare";
import { resources } from "../data/resources";
import { roles } from "../data/company";
import { controls } from "../data/trust";
import { homeFaq, stats } from "../data/site";
import { getPosts, getCases, getTerms, fmtDate } from "./blog";

const abs = (path: string) => `${site.url}${path}`;
const link = (title: string, path: string, note?: string) => `- [${title}](${abs(path)})${note ? `: ${note}` : ""}`;

const NOTE =
  "Pathwise is a demonstration brand. Customer stories, quotes, figures and report titles on this site are illustrative sample content written for a web development exercise, not measured results from real customers.";

export async function buildLlmsTxt(): Promise<string> {
  const posts = await getPosts();
  const cases = await getCases();
  const terms = await getTerms();
  const out: string[] = [];
  out.push(`# ${site.name}`, "", `> ${site.tagline}. ${site.description}`, "", NOTE, "");

  out.push("## Platform");
  for (const p of products) out.push(link(p.name, `/${p.slug}/`, p.summary));
  out.push("", "## Solutions by industry");
  for (const s of solutions) out.push(link(s.name, `/${s.slug}/`, s.short));
  out.push("", "## Pricing and trial");
  out.push(link("Pricing", "/pricing/", "Three plans (Launch, Growth, Scale) with a custom quote based on tracked volume and modules"));
  out.push(link("Free trial", "/free-trial/", "30 days free, first 10,000 conversions at no cost, no card needed"));
  out.push(link("Request a demo", "/request-demo/"));
  out.push(link("ROI calculator", "/roi-calculator/", "Estimate what invalid traffic costs a programme"));
  out.push(link("Affiliate link checker", "/affiliate-link-checker/", "Free redirect tracer for tracking links"));

  out.push("", "## Blog");
  for (const p of posts) out.push(link(p.data.title, `/blog/${p.id}/`, p.data.excerpt));
  out.push("", "## Case studies (sample stories)");
  for (const c of cases) out.push(link(c.data.headline, `/case-studies/${c.id}/`, c.data.summary));
  out.push("", "## Glossary");
  for (const t of terms) out.push(link(t.data.term, `/glossary/${t.id}/`, t.data.short));
  out.push("", "## Comparisons");
  for (const a of alts) out.push(link(`Pathwise vs ${a.name}`, `/compare/${a.slug}/`, a.blurb));
  out.push("", "## Guides and reports");
  for (const r of resources) out.push(link(r.title, r.kind === "checklist" ? `/checklist/#${r.slug}` : `/resources/${r.slug}/`, r.summary));

  out.push("", "## Company and trust");
  out.push(link("About us", "/about-us/"));
  out.push(link("Careers", "/career/"));
  out.push(link("Trust center", "/trust-center/", "Security controls and sub-processors"));
  out.push(link("Security", "/security/"));
  out.push(link("Newsroom", "/newsroom/"));
  out.push(link("Contact", "/contact-us/"));

  out.push("", "## Optional");
  out.push(link("Full text of this site for language models", "/llms-full.txt"));
  out.push(link("Sitemap", "/sitemap.xml"));
  out.push(link("Blog feed (RSS)", "/rss.xml"));
  out.push(link("Privacy policy", "/privacy-policy/"));
  out.push(link("Terms of service", "/terms-of-service/"));
  return out.join("\n") + "\n";
}

const faqBlock = (items: { q: string; a: string }[]) => items.map((f) => `**${f.q}**\n${f.a}`).join("\n\n");

export async function buildLlmsFullTxt(): Promise<string> {
  const posts = await getPosts();
  const cases = await getCases();
  const terms = await getTerms();
  const out: string[] = [];
  out.push(`# ${site.name}: full site text`, "", `> ${site.tagline}. ${site.description}`, "", NOTE, "", `Site: ${site.url}`, "");

  out.push("## Key facts", ...stats.map((s) => `- ${s.value} ${s.label}`), "");
  out.push("## Frequently asked questions", "", faqBlock(homeFaq), "");

  out.push("# Platform", "");
  for (const p of products) {
    out.push(`## ${p.name}`, `URL: ${abs(`/${p.slug}/`)}`, "", `${p.h1}. ${p.lead}`, "");
    for (const b of p.blocks) out.push(`### ${b.title}`, b.text, ...b.bullets.map((x) => `- ${x}`), "");
    if (p.stats?.length) out.push(...p.stats.map((s) => `- ${s.value} ${s.label}`), "");
    if (p.faq?.length) out.push("### Questions", "", faqBlock(p.faq), "");
  }

  out.push("# Solutions by industry", "");
  for (const s of solutions) {
    out.push(`## ${s.name}`, `URL: ${abs(`/${s.slug}/`)}`, "", `${s.h1}. ${s.lead}`, "");
    out.push("### Benefits", ...s.benefits.map((b) => `- ${b.title}: ${b.text}`), "");
    out.push("### How it works", ...s.steps.map((b, i) => `${i + 1}. ${b.title}: ${b.text}`), "");
    out.push(`Key figure: ${s.stat.value} ${s.stat.label}`, "");
    if (s.faq?.length) out.push("### Questions", "", faqBlock(s.faq), "");
  }

  out.push("# Pricing", "", `URL: ${abs("/pricing/")}`, "", "Pricing depends on tracked volume, the number of programmes and the modules you need. Public list prices are not published; use the quote estimator or request a demo.", "");
  for (const t of tiers) out.push(`## ${t.name} plan`, `For: ${t.for}`, ...t.pts.map((x) => `- ${x}`), "");
  out.push("## Features across plans", ...features.map(([n, d]) => `- ${n}: ${d}`), "", "## Pricing questions", "", faqBlock(pricingFaq), "");

  out.push("# Comparisons", "");
  for (const a of alts) {
    out.push(`## Pathwise vs ${a.name}`, `URL: ${abs(`/compare/${a.slug}/`)}`, "", a.blurb, "", `Verdict: ${a.verdict}`, "");
    out.push("Strengths of this approach", ...a.pros.map((x) => `- ${x}`), "", "Limits of this approach", ...a.cons.map((x) => `- ${x}`), "");
  }

  out.push("# Glossary", "");
  for (const t of terms) out.push(`## ${t.data.term}`, `URL: ${abs(`/glossary/${t.id}/`)}`, "", t.data.short, "", (t.body ?? "").trim(), "");

  out.push("# Case studies (sample stories)", "");
  for (const c of cases) {
    const d = c.data;
    out.push(`## ${d.headline}`, `URL: ${abs(`/case-studies/${c.id}/`)}`, `Client: ${d.client} (${d.sector})`, "", d.summary, "");
    out.push(...d.metrics.map((m) => `- ${m.value} ${m.label}`), "", `Challenge: ${d.challenge}`, "", "Solution", ...d.solution.map((x) => `- ${x}`), "", `Result: ${d.result}`, "");
  }

  out.push("# Blog", "");
  for (const p of posts) {
    out.push(`## ${p.data.title}`, `URL: ${abs(`/blog/${p.id}/`)}`, `Published: ${fmtDate(p.data.date, "long")} | Category: ${p.data.category} | ${p.data.read} min read`, "", (p.body ?? "").trim(), "");
  }

  out.push("# Guides and reports", "");
  for (const r of resources) out.push(`## ${r.title}`, `Type: ${r.kind} | ${r.pages} pages`, r.summary, "What is inside", ...r.inside.map((x) => `- ${x}`), "");

  out.push("# Careers", "");
  for (const r of roles) out.push(`## ${r.title}`, `${r.team} | ${r.where} | ${r.type}`, r.about, "");

  out.push("# Security and trust", "", `URL: ${abs("/trust-center/")}`, "", ...controls.map((c) => `- ${c.t}: ${c.d}`), "");
  return out.join("\n").replace(/\n{3,}/g, "\n\n") + "\n";
}
