export type Kind = "e-books-and-guides" | "whitepaper" | "industry-reports" | "checklist";
export const kinds: { slug: Kind; name: string; h1: string; lead: string; cta: string }[] = [
  { slug: "e-books-and-guides", name: "E-books and guides", h1: "The partner marketing tech vault", lead: "Practical, step-by-step guides. Free to download.", cta: "Download the guide" },
  { slug: "whitepaper", name: "Whitepapers", h1: "Whitepapers for decision makers", lead: "Longer, evidence-led reading on measurement, fraud and programme design.", cta: "Get the whitepaper" },
  { slug: "industry-reports", name: "Industry reports", h1: "Industry reports", lead: "Benchmarks and trends for partner and performance marketers (illustrative samples for this exercise).", cta: "Get the report" },
  { slug: "checklist", name: "Checklists", h1: "Checklists you can use today", lead: "Work through each list and your progress is saved in your browser.", cta: "Open the checklist" },
];
export type Resource = { slug: string; kind: Kind; title: string; summary: string; pages: number; inside: string[] };
export const resources: Resource[] = [
  { slug: "affiliate-programme-playbook", kind: "e-books-and-guides", title: "The affiliate programme playbook", summary: "From first partner to first thousand: a complete launch and scale guide.", pages: 38, inside: ["Choosing a payout model", "Writing partner terms", "Recruiting and onboarding", "Month-by-month scale plan"] },
  { slug: "guide-to-server-side-tracking", kind: "e-books-and-guides", title: "A marketer's guide to server-side tracking", summary: "Click IDs, postbacks and testing, explained without jargon.", pages: 24, inside: ["Why browsers lose data", "Postback set-up in five steps", "Testing and reconciling", "Common mistakes"] },
  { slug: "influencer-tracking-guide", kind: "e-books-and-guides", title: "The influencer tracking guide", summary: "Links, codes and QR: see which creators really sell.", pages: 20, inside: ["Unique links and codes", "QR codes for video and print", "Reading creator reports", "Contracts and payouts"] },
  { slug: "fraud-field-guide", kind: "e-books-and-guides", title: "The fraud field guide", summary: "Seven fraud patterns and the controls that catch them.", pages: 28, inside: ["Traffic-level fraud", "Conversion fraud", "Programme abuse", "Building a rule set"] },
  { slug: "first-party-measurement-whitepaper", kind: "whitepaper", title: "Measurement after cookies", summary: "How first-party and server-side data change attribution.", pages: 16, inside: ["What changed", "A first-party architecture", "Consent and privacy", "Migration steps"] },
  { slug: "payout-integrity-whitepaper", kind: "whitepaper", title: "Payout integrity", summary: "Why validation, holds and audit trails protect programme budgets.", pages: 14, inside: ["The cost of disputes", "Validation windows", "Audit trails", "Automation patterns"] },
  { slug: "state-of-partner-marketing-report", kind: "industry-reports", title: "State of partner marketing 2026 (sample)", summary: "Illustrative benchmarks on growth, mix and fraud rates.", pages: 32, inside: ["Channel mix", "Payout trends", "Fraud benchmarks", "Predictions"] },
  { slug: "fintech-acquisition-report", kind: "industry-reports", title: "Fintech acquisition benchmarks (sample)", summary: "Illustrative cost and quality benchmarks for finance apps.", pages: 18, inside: ["Cost per funded user", "KYC pass rates", "Source quality", "Case notes"] },
  { slug: "launch-checklist", kind: "checklist", title: "Programme launch checklist", summary: "Everything to set up before your first partner goes live.", pages: 1, inside: [] },
  { slug: "tracking-audit-checklist", kind: "checklist", title: "Tracking audit checklist", summary: "Verify click, conversion and refund tracking end to end.", pages: 1, inside: [] },
  { slug: "fraud-controls-checklist", kind: "checklist", title: "Fraud controls checklist", summary: "Rules and reviews every programme should have.", pages: 1, inside: [] },
];
export const checklists: Record<string, { group: string; items: string[] }[]> = {
  "launch-checklist": [
    { group: "Goals and terms", items: ["Define the events that count as a conversion", "Set the payout model and amounts", "Choose the attribution window", "Write short partner terms", "Decide the return and refund window"] },
    { group: "Tracking", items: ["Install the postback or pixel", "Send a test order and a test refund", "Capture the click ID on landing pages", "Confirm backend totals match reports"] },
    { group: "Partners", items: ["Prepare creatives and links", "Invite a small first group", "Agree a reporting day each week", "Plan the first payout date"] },
    { group: "Protection", items: ["Switch on fraud rules", "Set daily caps on new partners", "Add a broken-link alert"] },
  ],
  "tracking-audit-checklist": [
    { group: "Clicks", items: ["Every link carries a click ID", "Redirects resolve in under a second", "No link passes through more than three hops", "Mobile deep links open the right screen"] },
    { group: "Conversions", items: ["Each goal fires exactly once per event", "Postbacks return a success status", "Order value and currency are correct", "Refunds reverse commission"] },
    { group: "Reporting", items: ["Totals reconcile with your backend", "Time zones match across tools", "Campaign tags appear in reports"] },
  ],
  "fraud-controls-checklist": [
    { group: "Traffic", items: ["Block known bad IP ranges and proxies", "Limit clicks per device per hour", "Flag sudden spikes from one source"] },
    { group: "Conversions", items: ["Block duplicate conversions", "Validate device IDs", "Hold conversions during the return window", "Review the fastest-converting sources"] },
    { group: "Programme", items: ["Keep brand-term rules in partner terms", "Audit coupon codes monthly", "Document how disputes are decided"] },
  ],
};
export const updates = [
  { date: "2026-12-04", type: "New feature", title: "Per-partner fraud thresholds", text: "Set separate limits for each partner and preview the effect on reports before activating a rule." },
  { date: "2026-11-19", type: "Enhancement", title: "Faster reports for large programmes", text: "Reports over millions of rows now load in a fraction of the time, with progressive loading." },
  { date: "2026-11-06", type: "Integration", title: "Wallet payouts connector", text: "Pay partners to digital wallets straight from an approved invoice." },
  { date: "2026-10-23", type: "New feature", title: "Fallback chains for smart links", text: "Add up to five fallback destinations so traffic never lands on a paused offer." },
  { date: "2026-10-09", type: "Enhancement", title: "Clearer invoice statements", text: "Partner statements now show validated, held and rejected conversions separately." },
  { date: "2026-09-25", type: "Integration", title: "Subscription billing events", text: "Trial, paid and renewal events now arrive by webhook." },
  { date: "2026-09-11", type: "New feature", title: "Saved report views and schedules", text: "Save any report view and email it on a schedule." },
  { date: "2026-08-28", type: "Enhancement", title: "Keyboard shortcuts in the dashboard", text: "Jump between campaigns and reports without leaving the keyboard." },
];
export const events = [
  { date: "2027-02-12", name: "Partner Growth Summit", place: "Singapore", kind: "Conference", note: "Booth and a session on assisted conversions." },
  { date: "2027-03-05", name: "Performance Marketing Week", place: "London", kind: "Conference", note: "Open office hours with the product team." },
  { date: "2027-01-22", name: "Live: fraud rules that work", place: "Online", kind: "Webinar", note: "A practical hour with questions at the end." },
  { date: "2027-04-17", name: "Affiliate Leaders Roundtable", place: "New Delhi", kind: "Roundtable", note: "Invite-only discussion for programme owners." },
  { date: "2026-10-14", name: "Marketing Tech Meetup", place: "Noida", kind: "Meetup", note: "Past event: talks on server-side tracking." },
];
