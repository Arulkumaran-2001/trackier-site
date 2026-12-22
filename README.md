# Pathwise

A partner marketing platform website: 107 static pages (105 in the sitemap; the thank-you and 404 pages are left out), a small tracking and consent layer, and two serverless endpoints. Built with Astro and Tailwind CSS, hosted on Cloudflare Pages.

All copy, figures, outlets and customer stories are **original sample content** written for this exercise. The brand, logo and visuals are original and drawn in code.

## What is inside

| Area | Pages |
| --- | --- |
| Marketing | Home, pricing, about, careers, contact, request a demo, free trial |
| Platform | Campaign management, analytics, automation, fraud prevention, automated invoicing |
| Solutions | E-commerce, banking, fintech, travel, media and networks, SaaS |
| Resources | Blog, case studies, guides and reports, checklists, glossary (28 terms), integrations, product updates, Datalytics, Threads, peak season playbook |
| Company | Newsroom, in the news, events, trust center, security, social impact, comparison pages |
| Tools | Link checker, ROI calculator, interactive checklists, price estimator |
| Legal | Privacy policy, terms of service, billing policy |

## Requirements

- Node.js 22.23.4 or newer (24 works)
- npm 9.6.5 or newer

## Run it locally

```bash
npm install
cp .env.example .env      # then edit the values you need
npm run dev               # http://localhost:5190
```

To check the production build:

```bash
npm run build             # writes the site to dist/
npm run preview           # http://localhost:5191
npm run check             # type check: should report 0 errors
```

## Settings

Copy `.env.example` to `.env`. Variables that start with `PUBLIC_` are baked into the pages when you build, so rebuild after changing them.

| Variable | Used for | If empty |
| --- | --- | --- |
| `PUBLIC_WHATSAPP_NUMBER` | The WhatsApp chat button. Country code plus number, digits only (for example `919876543210`) | The button opens the contact form with the message filled in |
| `PUBLIC_GTM_ID` | Google Tag Manager container | No tracking script loads |
| `SITE_URL` | Public address of the site, no trailing slash. Sets canonical links, the sitemap and `robots.txt` | A placeholder address is used |

Runtime settings for the serverless endpoints (set in Cloudflare, never in the repository):

| Variable | Used for | If empty |
| --- | --- | --- |
| `CRM_WEBHOOK_URL` | Where new leads are forwarded (HubSpot, Zapier, n8n and similar) | Leads are only written to the function log |
| `TURNSTILE_SECRET` | Cloudflare Turnstile spam check | The check is skipped |

## Project layout

```
src/
  pages/        one file per page; [slug] files build many pages from data
  components/   header, footer, forms, chat widget, dashboard visuals
  content/      Markdown content, one file per item (checked against content.config.ts)
                blog/  case-studies/  glossary/
  lib/blog.ts   helpers: sorting, drafts, categories, related terms, page size
  data/         other content as data: products, solutions, pricing, news...
  scripts/      browser code: forms.ts (validation), ui.ts (custom controls,
                chat, back to top), martech.ts (consent, tracking, lead
                submit), fx.ts (animations and live demos)
  styles/       global.css holds the design tokens and shared components
functions/api/  lead.ts and check-link.ts (Cloudflare Pages Functions)
public/         favicons, home-screen icons, manifest, social image,
                security.txt, _headers (security and cache headers)
```

To add or change a blog post, case study or glossary term, add or edit a Markdown file in `src/content/` (`draft: true` hides it everywhere). The build stops with a clear message if a field is missing, or if a glossary term lists a related term that does not exist. The blog shows 9 posts per page (`PAGE_SIZE` in `src/lib/blog.ts`) with category pages. For other page content, edit the files in `src/data/`. To add a page, add a file in `src/pages/`. Nav and footer links live in `src/data/site.ts`.

## Search and discovery files

| Address | What it is | Source |
|---|---|---|
| `/sitemap.xml` and `/sitemap-index.xml` | Every indexable page (105). The thank-you and 404 pages are left out | `astro.config.mjs` |
| `/robots.txt` | Allows all crawlers, names AI crawlers explicitly, hides `/thankyou/` and `/api/` | `src/pages/robots.txt.ts` |
| `/llms.txt` | Short, linked summary of the site for language models | `src/lib/llms.ts` |
| `/llms-full.txt` | The full text of the site (platform, pricing, glossary, case studies, posts) in one file | `src/lib/llms.ts` |
| `/rss.xml` | Blog feed | `src/pages/rss.xml.ts` |
| `/manifest.webmanifest` and icons | Home-screen install on Android and iOS | `public/` |
| `/.well-known/security.txt` | Where to report a security problem | `public/.well-known/` |

The two text files and the feed are built from the same Markdown and data as the pages, so they update on every build. Pages carry Open Graph and Twitter card tags with a 1200 by 630 image, and structured data for the organisation, site, breadcrumbs, FAQs, articles, glossary terms, software and jobs.

## Security headers

`public/_headers` sets these on every page and file:

- **Content-Security-Policy**: scripts, fonts, images and connections only from this site, plus Google Tag Manager (loaded only after consent). Frames, plugins and other form targets are blocked. The build keeps every script as a separate file and the pages use no inline event handlers, so the script rule has no exceptions. Styles still allow inline rules, because many elements carry style attributes.
- **Strict-Transport-Security**, **X-Frame-Options**, **X-Content-Type-Options**, **Referrer-Policy**, **Cross-Origin-Opener-Policy** and a restrictive **Permissions-Policy**.

If you add a third-party script (a chat widget, analytics), add its address to `script-src` and `connect-src` in `public/_headers` or the browser will block it.

## Design rules

- Two fonts: Outfit (headings) and Inter (text).
- Flat navy and teal palette. Green, yellow and red are used only for status.
- Border radius: 8px controls, 12px cards, 16px panels. Pills only for tags and avatars.
- Hover changes colour only. Nothing moves.
- Spacing: sections use 56, 80 and 112px of vertical padding at phone, tablet and desktop widths.

## Forms, tracking and consent

- Every form validates in the page with inline messages (no browser pop-ups) and posts to `/api/lead`.
- `/api/lead` checks the data, rejects bots (hidden field, too-fast submissions, optional Turnstile) and forwards the lead to `CRM_WEBHOOK_URL`.
- `/api/check-link` follows redirects for the link checker and refuses private and internal addresses.
- A consent banner gates analytics. UTM values and the first and last touch are stored and sent with each lead. Add `?debug=1` to any page to see the data layer events.
- On a local machine there is no function runtime, so lead forms continue to the thank-you page and the link checker shows a sample trace.

## Accessibility and quality

- Keyboard-operable menus, custom select lists and chat panel; visible focus; skip link.
- Reduced-motion settings are respected.
- Checked with Lighthouse and axe rules on the live site: 100 for accessibility, best practices and SEO on every page tested. Performance is 100 on pricing, blog and contact pages. On the home page, layout shift is 0.015 or less and desktop performance is 96 to 100. Mobile performance varies between runs (79 to 100, median 95) with the load on the test machine.
- Layout checked from 320px to 1920px wide.

## Deploy to Cloudflare Pages

Direct upload from your computer, no Git needed.

1. Create a free account at https://dash.cloudflare.com and note your account email.
2. Sign in from the command line: `npx wrangler login` (a browser window opens; approve access).
3. Create the project once: `npx wrangler pages project create pathwise-site --production-branch=main`
4. Build with the final address and settings. If your project name is `pathwise-site`, the address is `https://pathwise-site.pages.dev` (Cloudflare shows the real one after step 3):
   PowerShell:
   ```powershell
   $env:SITE_URL = "https://pathwise-site.pages.dev"; npm run build
   ```
   macOS, Linux or Git Bash:
   ```bash
   SITE_URL=https://pathwise-site.pages.dev npm run build
   ```
5. Upload, from the project folder so `functions/` is included: `npx wrangler pages deploy dist --project-name=pathwise-site`
6. Add the runtime settings you need:
   ```bash
   npx wrangler pages secret put CRM_WEBHOOK_URL --project-name=pathwise-site
   npx wrangler pages secret put TURNSTILE_SECRET --project-name=pathwise-site
   ```
   Secrets apply to the next deployment, so run step 5 again after adding them.
7. Open the address and run the checks in the next section.

To update the site later: change files, run steps 4 and 5 again.

### After deploying: checks

- The home page loads over https and the padlock is shown.
- `/sitemap.xml`, `/sitemap-index.xml`, `/robots.txt`, `/llms.txt` and `/rss.xml` show your real address. The text in `public/og-image.png` names the default address, so redraw it if you move to your own domain.
- Submit the demo form. A success page means `/api/lead` works; without `CRM_WEBHOOK_URL` the lead appears under Functions logs in the Cloudflare dashboard.
- Open the link checker and test a real link. Live results (not the sample trace) mean `/api/check-link` works.
- Click the WhatsApp button and send a test message. WhatsApp opens with the text filled in.

### Custom domain

In the Cloudflare dashboard open Workers and Pages, choose the project, then Custom domains, then Set up a domain. Follow the DNS prompt. After it is active, rebuild with `SITE_URL` set to the new address and deploy again.

### Connect Git instead (optional)

If you later put the code in a Git repository, you can connect it under Workers and Pages, Create, Pages, Connect to Git. Use build command `npm run build`, output directory `dist`, and add `SITE_URL`, `PUBLIC_WHATSAPP_NUMBER` and `PUBLIC_GTM_ID` under Settings, Variables. Every push then deploys on its own.
