// "Versus" pages compare approaches, not named competitors: spreadsheets, built-in network tracking, and so on.
export type Alt = { slug: string; name: string; blurb: string; verdict: string; pros: string[]; cons: string[]; rows: Record<string, string> };

export const rowLabels = [
  "Real-time click and conversion tracking",
  "Fraud detection and rules",
  "Multi-touch attribution",
  "Automated payouts and invoices",
  "Partner self-serve portal",
  "Integrations and APIs",
  "Setup effort",
  "Scales to many partners",
];
export const ours: Record<string, string> = {
  [rowLabels[0]]: "yes", [rowLabels[1]]: "yes", [rowLabels[2]]: "yes", [rowLabels[3]]: "yes",
  [rowLabels[4]]: "yes", [rowLabels[5]]: "700+ integrations and an API", [rowLabels[6]]: "Hours to days", [rowLabels[7]]: "yes",
};

export const alts: Alt[] = [
  { slug: "spreadsheets", name: "Spreadsheets", blurb: "Manual tracking with exports and formulas.",
    verdict: "Fine for a first pilot. It stops working once partners, payouts and fraud checks multiply.",
    pros: ["Free and familiar", "Total flexibility"], cons: ["Hours of manual work each week", "No fraud checks", "Errors in payouts are easy to miss"],
    rows: { [rowLabels[0]]: "no", [rowLabels[1]]: "no", [rowLabels[2]]: "no", [rowLabels[3]]: "Manual", [rowLabels[4]]: "no", [rowLabels[5]]: "Copy and paste", [rowLabels[6]]: "Minutes", [rowLabels[7]]: "no" } },
  { slug: "ad-network-tracking", name: "Ad-network built-in tracking", blurb: "The reports each ad platform gives you.",
    verdict: "Good for one channel. You still need a neutral view across every partner and channel.",
    pros: ["Already included", "Easy to start"], cons: ["Each platform grades its own homework", "No cross-channel view", "No partner payouts"],
    rows: { [rowLabels[0]]: "yes", [rowLabels[1]]: "Partial", [rowLabels[2]]: "no", [rowLabels[3]]: "no", [rowLabels[4]]: "no", [rowLabels[5]]: "Platform only", [rowLabels[6]]: "Hours", [rowLabels[7]]: "Partial" } },
  { slug: "enterprise-suites", name: "Enterprise marketing suites", blurb: "Large all-in-one suites with long contracts.",
    verdict: "Powerful, but heavy. Teams that want to launch in days often find them slow and costly.",
    pros: ["Very broad feature sets", "Dedicated account teams"], cons: ["Months to implement", "High minimum spend", "Many features you will not use"],
    rows: { [rowLabels[0]]: "yes", [rowLabels[1]]: "yes", [rowLabels[2]]: "yes", [rowLabels[3]]: "yes", [rowLabels[4]]: "yes", [rowLabels[5]]: "Broad, often paid add-ons", [rowLabels[6]]: "Weeks to months", [rowLabels[7]]: "yes" } },
  { slug: "open-source-trackers", name: "Self-hosted open-source trackers", blurb: "Free software you host and maintain yourself.",
    verdict: "Great control if you have engineers to spare. You own uptime, security and every integration.",
    pros: ["No licence fee", "Full source access"], cons: ["You run servers and upgrades", "Fraud tooling is limited", "Integrations are DIY"],
    rows: { [rowLabels[0]]: "yes", [rowLabels[1]]: "Partial", [rowLabels[2]]: "Partial", [rowLabels[3]]: "no", [rowLabels[4]]: "Partial", [rowLabels[5]]: "Community plugins", [rowLabels[6]]: "Days to weeks", [rowLabels[7]]: "Depends on your servers" } },
  { slug: "in-house-build", name: "Building it in-house", blurb: "A custom tracker built by your own engineers.",
    verdict: "Makes sense only if tracking is your product. Otherwise it competes with your roadmap.",
    pros: ["Exactly fits your rules", "Own all data"], cons: ["Months of engineering", "Ongoing maintenance", "Fraud and payouts are hard to get right"],
    rows: { [rowLabels[0]]: "yes", [rowLabels[1]]: "Only what you build", [rowLabels[2]]: "Only what you build", [rowLabels[3]]: "Only what you build", [rowLabels[4]]: "Only what you build", [rowLabels[5]]: "Custom", [rowLabels[6]]: "Months", [rowLabels[7]]: "Depends on your team" } },
  { slug: "link-shorteners", name: "Link shorteners with analytics", blurb: "Short links with basic click counts.",
    verdict: "Handy for sharing. They count clicks but do not track sales, partners or payouts.",
    pros: ["Simple and cheap", "Quick to use"], cons: ["Clicks only, no conversions", "No fraud rules", "No partner management"],
    rows: { [rowLabels[0]]: "Clicks only", [rowLabels[1]]: "no", [rowLabels[2]]: "no", [rowLabels[3]]: "no", [rowLabels[4]]: "no", [rowLabels[5]]: "Limited", [rowLabels[6]]: "Minutes", [rowLabels[7]]: "Partial" } },
];
