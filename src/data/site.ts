export const site = {
  name: "Pathwise",
  url: (import.meta.env.SITE ?? "https://pathwise-site.pages.dev").replace(/\/$/, ""),
  tagline: "Partner marketing platform for performance-driven growth",
  description:
    "Track every click and conversion, manage partners, automate payouts and block fraud from one partner marketing platform.",
  // placeholders: no real tracking IDs are shipped. Set PUBLIC_GTM_ID at build time to load a container.
  gtmId: import.meta.env.PUBLIC_GTM_ID ?? "",
};

export type NavLink = { label: string; href: string; hint?: string; icon?: string };

export const platformNav: NavLink[] = [
  { label: "Campaign Management", href: "/campaign-management/", hint: "Launch, bulk-edit and optimise campaigns", icon: "layers" },
  { label: "Marketing Analytics", href: "/marketing-analytics/", hint: "Real-time, first-party reporting", icon: "chart" },
  { label: "Marketing Automation", href: "/marketing-automation/", hint: "Workflows, smart links, link checks", icon: "bolt" },
  { label: "Fraud Prevention", href: "/fraud-prevention/", hint: "Block bad clicks as they happen", icon: "shield" },
  { label: "Automated Invoicing", href: "/automated-invoicing/", hint: "Payout rules and delegated payments", icon: "wallet" },
];

export const solutionsNav: NavLink[] = [
  { label: "E-Commerce", href: "/ecommerce-affiliate-marketing-software/", icon: "cart" },
  { label: "Banking", href: "/bank-affiliate-marketing-software/", icon: "bank" },
  { label: "Fintech", href: "/fintech-affiliate-marketing-software/", icon: "coin" },
  { label: "Travel", href: "/travel-affiliate-management-software/", icon: "plane" },
  { label: "Media & Networks", href: "/media-and-networks/", icon: "network" },
  { label: "SaaS", href: "/saas-affiliate-management-software/", icon: "cloud" },
];

export const companyNav: NavLink[] = [
  { label: "Who We Are", href: "/about-us/" },
  { label: "Compare", href: "/compare-us/" },
  { label: "Careers", href: "/career/" },
  { label: "Newsroom", href: "/newsroom/" },
  { label: "In the News", href: "/in-the-news/" },
  { label: "Events", href: "/events-and-conferences/" },
  { label: "Trust Center", href: "/trust-center/" },
  { label: "Social Impact", href: "/social-impact/" },
  { label: "Contact Us", href: "/contact-us/" },
];

export const resourcesNav: NavLink[] = [
  { label: "Blog", href: "/blog/", hint: "Guides and playbooks" },
  { label: "Case Studies", href: "/case-studies/", hint: "Results from real programmes" },
  { label: "Guides and Reports", href: "/e-books-and-guides/", hint: "E-books, whitepapers, reports" },
  { label: "Checklists", href: "/checklist/", hint: "Interactive and saved on your device" },
  { label: "Datalytics", href: "/datalytics/", hint: "The yearly partner marketing index" },
  { label: "Threads", href: "/threads/", hint: "Short notes from the team" },
  { label: "Peak Season Playbook", href: "/seasonal/", hint: "Plan for Black Friday and sales peaks" },
  { label: "Product Updates", href: "/product-updates/", hint: "What is new" },
  { label: "Glossary", href: "/glossary/", hint: "Terms in plain words" },
  { label: "Integrations", href: "/partner-ecosystem/", hint: "Connect your stack" },
  { label: "Link Checker", href: "/affiliate-link-checker/", hint: "Free redirect tracer" },
  { label: "ROI Calculator", href: "/roi-calculator/", hint: "What bad traffic costs" },
];

export const footerColumns = [
  { title: "Platform", links: platformNav },
  { title: "Solutions", links: solutionsNav },
  { title: "Why Pathwise", links: [...companyNav, { label: "Pricing", href: "/pricing/" }] },
  { title: "Resources", links: resourcesNav },
  {
    title: "Get started",
    links: [
      { label: "Book a Demo", href: "/request-demo/" },
      { label: "Free Trial", href: "/free-trial/" },
    ],
  },
];

export const offices = [
  { title: "Registered office", place: "New Delhi, India" },
  { title: "Branch office", place: "Noida, India" },
  { title: "United States", place: "Delaware, USA" },
];

export const stats = [
  { value: "700+", label: "ready integrations" },
  { value: "2,000+", label: "companies on the platform" },
  { value: "20+", label: "countries" },
  { value: "10,000", label: "conversions free to start" },
];

export const testimonials = [
  { quote: "We moved every partner onto one dashboard and stopped chasing spreadsheets for payouts.", role: "Head of Partnerships", org: "Performance network (sample)" },
  { quote: "Fraud rules per partner cut our invalid traffic within the first fortnight.", role: "Growth Lead", org: "Fintech brand (sample)" },
  { quote: "Hourly reports let us pause weak sources before the day's budget was gone.", role: "Media Buyer", org: "Mobile ad agency (sample)" },
];

export const homeFaq = [
  { q: "What is a partner marketing platform?", a: "It is one place to run affiliate, influencer, network and referral programmes: tracking links, partner onboarding, reporting, fraud checks and payouts." },
  { q: "Can I track more than clicks and sales?", a: "Yes. Track installs, leads, sign-ups, coupon redemptions, QR scans and custom events, then attribute them across touchpoints." },
  { q: "Is there a free trial?", a: "You can start free and track your first 10,000 conversions with a 30-day trial, with no card needed." },
  { q: "Does it connect to my existing tools?", a: "More than 700 integrations cover ad networks, e-commerce platforms, CRMs and analytics tools, and an API covers the rest." },
  { q: "Can agencies manage several clients?", a: "Yes. Separate programmes, white-label portals and per-client permissions keep every account tidy." },
];
