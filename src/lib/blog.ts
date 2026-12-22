import { getCollection, type CollectionEntry } from "astro:content";

export type Post = CollectionEntry<"blog">;
export const PAGE_SIZE = 9;

/** Published posts, newest first. Drafts are left out of every page, list and search result. */
export async function getPosts(): Promise<Post[]> {
  const all = await getCollection("blog", ({ data }) => !data.draft);
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export const categorySlug = (c: string) => c.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export async function getCategories() {
  const counts = new Map<string, number>();
  for (const p of await getPosts()) counts.set(p.data.category, (counts.get(p.data.category) ?? 0) + 1);
  return [...counts].map(([name, count]) => ({ name, slug: categorySlug(name), count })).sort((a, b) => a.name.localeCompare(b.name));
}

export const fmtDate = (d: Date, month: "short" | "long" = "short") => d.toLocaleDateString("en-GB", { day: "numeric", month, year: "numeric", timeZone: "UTC" });

export type CaseStudy = CollectionEntry<"case-studies">;
export type Term = CollectionEntry<"glossary">;

export async function getCases(): Promise<CaseStudy[]> {
  const all = await getCollection("case-studies", ({ data }) => !data.draft);
  return all.sort((a, b) => a.data.order - b.data.order);
}

/** Glossary terms A to Z. Related terms that point to a missing or draft file stop the build. */
export async function getTerms(): Promise<Term[]> {
  const all = (await getCollection("glossary", ({ data }) => !data.draft)).sort((a, b) => a.data.term.localeCompare(b.data.term));
  const ids = new Set(all.map((t) => t.id));
  for (const t of all) for (const r of t.data.related) if (!ids.has(r)) throw new Error(`Glossary "${t.id}" lists a related term that does not exist: "${r}"`);
  return all;
}
