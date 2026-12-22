export type Block = { title: string; text: string; bullets: string[]; mock: "campaigns" | "chart" | "flow" | "shield" | "invoice" | "links" | "qr" | "table" };
export type Product = {
  slug: string; name: string; icon: string; eyebrow: string; h1: string; lead: string; summary: string;
  blocks: Block[]; stats: { value: string; label: string }[]; faq: { q: string; a: string }[];
};

export const products: Product[] = [
  {
    slug: "campaign-management", name: "Campaign Management", icon: "layers", eyebrow: "Campaign Management",
    h1: "Run every campaign from one calm dashboard",
    lead: "Create, launch and tune campaigns in minutes. Wizards, bulk actions and traffic controls take the repetitive work out of partner marketing.",
    summary: "Launch, bulk-edit and optimise campaigns from a single dashboard.",
    blocks: [
      { title: "Campaign wizards", text: "Start from pre-built templates and fill in only what is different. Every setting stays editable, so a launch takes minutes rather than days.", bullets: ["Pre-configured templates for common goals", "Test variations and find the winner", "Clone a campaign with its rules intact"], mock: "campaigns" },
      { title: "Bulk targeting and actions", text: "Change the status of fifty campaigns at once, or upload a CSV to apply the same targeting rules across all of them.", bullets: ["Unified status updates", "CSV-based targeting for geos, devices and carriers", "A full change history for every campaign"], mock: "table" },
      { title: "Allowed traffic channels", text: "Decide exactly which sources can send traffic. Protect your brand and keep budget out of low-quality placements.", bullets: ["Allow or block sites, apps and publisher categories", "Per-partner source controls", "Fewer fraudulent clicks, cleaner data"], mock: "shield" },
    ],
    stats: [{ value: "Minutes", label: "to launch a campaign" }, { value: "Bulk", label: "edits across campaigns" }, { value: "1", label: "dashboard for all partners" }],
    faq: [
      { q: "Can I edit many campaigns at once?", a: "Yes. Select campaigns and change status or apply targeting rules together, or upload a CSV for larger batches." },
      { q: "Do wizards limit what I can configure?", a: "No. Wizards pre-fill sensible defaults, and every setting can still be changed afterwards." },
      { q: "Can I restrict which partners see an offer?", a: "Yes. Offers can be public, private or approval-only, with per-partner caps and payouts." },
    ],
  },
  {
    slug: "marketing-analytics", name: "Marketing Analytics", icon: "chart", eyebrow: "Marketing Analytics",
    h1: "Track and understand every campaign in real time",
    lead: "First-party, server-side and event-based tracking give you numbers you can trust, even as cookies fade.",
    summary: "Real-time, first-party reporting with flexible dashboards.",
    blocks: [
      { title: "Tracking that survives privacy changes", text: "Server-side and cookie-less methods keep attribution accurate without leaning on third-party cookies.", bullets: ["First-party and server-side tracking", "Cookie-less attribution", "Event-based goals for any action"], mock: "chart" },
      { title: "Dashboards that fit your questions", text: "Slice performance by partner, geo, device, segment or goal, and save the views your team checks every morning.", bullets: ["Hourly reports with ROI and spend", "Cohort analysis and global goal tracking", "Scheduled exports and shared links"], mock: "table" },
      { title: "QR codes and coupon tracking", text: "Connect offline and influencer activity to the same reports with smart-link QR codes and unique coupon codes.", bullets: ["QR codes for print, video and in-store", "Unique coupons per partner", "Alerts for coupon misuse"], mock: "qr" },
    ],
    stats: [{ value: "Hourly", label: "reporting" }, { value: "First-party", label: "data you own" }, { value: "Multi-touch", label: "attribution" }],
    faq: [
      { q: "Can I measure offline conversions?", a: "Yes. QR codes and coupon codes tie in-store and print activity back to a partner." },
      { q: "Does tracking depend on cookies?", a: "No. Server-side and cookie-less options are supported alongside standard methods." },
      { q: "Can I build my own reports?", a: "Yes. Choose metrics, group by any dimension, save the view and schedule it by email." },
    ],
  },
  {
    slug: "marketing-automation", name: "Marketing Automation", icon: "bolt", eyebrow: "Marketing Automation",
    h1: "Let the routine work run while you sleep",
    lead: "Workflows, smart links and link tests handle traffic routing, checks and notifications so your team can focus on strategy.",
    summary: "Workflows, smart links and offer checks that run on their own.",
    blocks: [
      { title: "Automated workflows", text: "Build rules that react to caps, conversion rates or fraud signals, and schedule actions for the moment they matter.", bullets: ["If-this-then-that rules per campaign", "Scheduled pauses, caps and payout changes", "Notifications by email or webhook"], mock: "flow" },
      { title: "Smart links and deep links", text: "One link that sends each visitor to the best-fitting offer by device, geo or app install state.", bullets: ["Rotation and fallback rules", "Deep links into your app", "Short links for sharing"], mock: "links" },
      { title: "Offer checker and link tests", text: "Test that every tracking link redirects correctly before and after a campaign goes live.", bullets: ["Hop-by-hop redirect trace", "Scheduled offer test runs", "Alerts when a destination breaks"], mock: "table" },
    ],
    stats: [{ value: "24/7", label: "rule-based automation" }, { value: "Smart", label: "link routing" }, { value: "Auto", label: "offer testing" }],
    faq: [
      { q: "Do I need a developer to build workflows?", a: "No. Workflows are assembled from triggers and actions in the dashboard." },
      { q: "What happens if an offer URL breaks?", a: "The link checker flags it and a fallback rule can route traffic elsewhere." },
      { q: "Can I trigger external tools?", a: "Yes. Workflows can call webhooks to notify chat tools or start work in other systems." },
    ],
  },
  {
    slug: "fraud-prevention", name: "Fraud Prevention", icon: "shield", eyebrow: "Fraud Prevention",
    h1: "Detect, block and protect real traffic",
    lead: "Rules and AI-assisted detection catch click fraud, bots and invalid traffic while it happens, not at the end of the month.",
    summary: "Block invalid clicks and fake conversions in real time.",
    blocks: [
      { title: "Real-time fraud detection", text: "Suspicious activity is stopped as it happens, so bad traffic never reaches your reports or your payouts.", bullets: ["Bot, proxy and duplicate checks", "Geo and device mismatch rules", "Custom rules for each campaign and partner"], mock: "shield" },
      { title: "Fraud reports and analytics", text: "See which sources, geos and devices carry the risk, and act on patterns instead of single clicks.", bullets: ["Click-level fraud reports", "Source and publisher breakdowns", "Trend views over time"], mock: "chart" },
      { title: "Click and conversion validation", text: "Check device IDs, block repeat conversions and hold questionable ones for review before paying out.", bullets: ["Device ID validation", "Duplicate conversion prevention", "Review queues for flagged events"], mock: "table" },
    ],
    stats: [{ value: "Real-time", label: "blocking" }, { value: "Per partner", label: "custom rules" }, { value: "Click-level", label: "reports" }],
    faq: [
      { q: "Will fraud rules block real users?", a: "Rules are tuned per campaign, and flagged events can be reviewed before they are rejected." },
      { q: "Can I set different rules for different partners?", a: "Yes. Every campaign and partner can carry its own fraud profile." },
      { q: "Is fraud handled before payouts?", a: "Yes. Invalid conversions are held or rejected before they reach an invoice." },
    ],
  },
  {
    slug: "automated-invoicing", name: "Automated Invoicing", icon: "wallet", eyebrow: "Automated Invoicing",
    h1: "Pay partners on time without the spreadsheet",
    lead: "Custom payout rules, smart incentives and delegated payments keep partners happy and finance in control.",
    summary: "Payout rules, scaling incentives and delegated payments.",
    blocks: [
      { title: "Payout rules that match your deals", text: "Set flat, tiered or goal-based payouts, and let the platform apply them automatically at the end of each period.", bullets: ["Tiered and goal-based payouts", "Multiple currencies", "Approval steps before release"], mock: "invoice" },
      { title: "Scaling payouts", text: "Reward top performers with rates that rise as their volume does, so growth is shared.", bullets: ["Volume tiers", "Bonus triggers", "Clear partner-facing statements"], mock: "chart" },
      { title: "Delegated payment processing", text: "Hand payments to a provider to stay compliant with tax rules and avoid late transfers.", bullets: ["Provider integrations", "Tax-aware workflows", "A full payment audit trail"], mock: "table" },
    ],
    stats: [{ value: "Auto", label: "invoice generation" }, { value: "Multi", label: "currency payouts" }, { value: "Audit", label: "trail on every payment" }],
    faq: [
      { q: "Can payouts differ by partner?", a: "Yes. Rates, tiers and caps can be set per partner, offer or goal." },
      { q: "Do you support several currencies?", a: "Yes. Invoices and payouts can be handled in multiple currencies." },
      { q: "Can finance approve before money moves?", a: "Yes. Add an approval step so nothing is released without a sign-off." },
    ],
  },
];
