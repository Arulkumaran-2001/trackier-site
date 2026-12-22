export const features = [
  ["Real-time click and conversion tracking", "Every event arrives as it happens."],
  ["Multi-touch attribution", "Share credit across the partner journey."],
  ["Fraud detection and rules", "Block bots, duplicates and bad sources."],
  ["Automated invoicing", "Rules-based payouts with approvals."],
  ["Smart links and deep links", "Route visitors by device and geo."],
  ["Coupon and QR tracking", "Attribute offline and creator sales."],
  ["700+ integrations", "Stores, ad networks, CRMs and analytics."],
  ["Publisher and network APIs", "Pull reports, push conversions."],
  ["White-label partner portal", "Your brand, your login domain."],
  ["Link checker and offer tests", "Catch broken redirects early."],
  ["Custom roles and permissions", "Give each team the right access."],
  ["Dedicated onboarding", "Guided setup and migration help."],
] as const;

export const pricingFaq = [
  { q: "How is pricing decided?", a: "Pricing depends on tracked volume, the number of programmes and the modules you need. The estimator collects those details so we can send a quote that fits." },
  { q: "Do you offer a free trial?", a: "Yes. Start free for 30 days and track your first 10,000 conversions at no cost, with no card needed." },
  { q: "Can agencies manage several clients?", a: "Yes. Run separate programmes and portals per client, each with its own permissions." },
  { q: "Can I change plans later?", a: "Yes. You can move up or down as your volume changes, and we will help migrate your setup." },
  { q: "Which integrations are included?", a: "All integrations are available on every plan, and custom ones can be built on the API." },
];

export const goals = ["Improve attribution accuracy and reporting", "Increase conversions and ROAS", "Launch or scale an affiliate programme", "Automate campaign tracking", "Expand partner base or traffic sources", "Reduce CPA or CAC"];

export const tiers = [
  { id: "launch", name: "Launch", for: "Teams starting a partner programme", pts: ["Up to 100,000 tracked conversions a month", "Core tracking, reports and smart links", "Standard fraud rules", "Email support"] },
  { id: "growth", name: "Growth", for: "Programmes scaling past their first hundred partners", pts: ["Up to 1 million conversions a month", "Multi-touch attribution and automation", "Per-partner fraud rules", "Automated invoicing", "Priority chat support"], hot: true },
  { id: "scale", name: "Scale", for: "Networks and agencies running many programmes", pts: ["Unlimited conversions", "White-label partner portal", "Custom roles, single sign-on and audit logs", "Dedicated onboarding and migration", "Named success manager"] },
];
