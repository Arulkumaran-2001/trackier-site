import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// Each Markdown file in src/content/blog is one post. The file name becomes the URL.
const blog = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string().min(10).max(120),
    category: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    read: z.number().int().positive(),
    excerpt: z.string().min(40).max(220),
    draft: z.boolean().default(false),
  }),
});

// One Markdown file per case study. The story is in the front matter so every part is checked.
const caseStudies = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/case-studies" }),
  schema: z.object({
    client: z.string(),
    sector: z.string(),
    headline: z.string().min(10).max(140),
    summary: z.string().min(30).max(240),
    order: z.number().int().default(100),
    metrics: z.array(z.object({ value: z.string(), label: z.string() })).length(3),
    challenge: z.string(),
    solution: z.array(z.string()).min(1),
    result: z.string(),
    draft: z.boolean().default(false),
  }),
});

// One Markdown file per term. The file name is the URL; "related" lists other file names.
const glossary = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/glossary" }),
  schema: z.object({
    term: z.string(),
    short: z.string().min(10).max(160),
    related: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog, "case-studies": caseStudies, glossary };
