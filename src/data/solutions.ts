export type Solution = {
  slug: string; name: string; icon: string; short: string; h1: string; lead: string;
  benefits: { title: string; text: string }[]; steps: { title: string; text: string }[]; stat: { value: string; label: string };
  faq: { q: string; a: string }[];
};

export const solutions: Solution[] = [
  {
    slug: "ecommerce-affiliate-marketing-software", name: "E-Commerce", icon: "cart",
    short: "Expand affiliate reach with 700+ integrations across networks, traffic sources and storefronts.",
    h1: "Pathwise for e-commerce affiliate programmes",
    lead: "See revenue per partner as it happens, adjust payouts in a click and scale what works.",
    benefits: [
      { title: "Real-time revenue tracking", text: "Orders, refunds and basket values flow into the dashboard as they happen." },
      { title: "Agile campaign adjustments", text: "Change payouts or pause a source during a sale without waiting for the next report." },
      { title: "Protection built in", text: "Fraud rules keep coupon abuse and fake orders out of your commission bill." },
    ],
    steps: [{ title: "Connect your store", text: "Use a plugin or API to send orders and refunds." }, { title: "Invite partners", text: "Share tracking links, creatives and coupon codes." }, { title: "Pay on validated sales", text: "Approve after the return window and pay automatically." }],
    stat: { value: "700+", label: "integrations" },
    faq: [{ q: "Does it handle returns?", a: "Yes. Conversions can stay pending until your return window ends, and refunds reverse commission." }, { q: "Can partners use coupon codes?", a: "Yes. Unique codes per partner attribute sales even when no link is clicked." }, { q: "Which platforms connect?", a: "Major storefronts connect by plugin, and anything else connects by API or postback." }],
  },
  {
    slug: "bank-affiliate-marketing-software", name: "Banking", icon: "bank",
    short: "Promote banking products to the audiences that convert best, with dashboards built around your priorities.",
    h1: "Pathwise for banking and lending partners",
    lead: "Real-time reports and strict controls help you promote accounts and cards to the right audience.",
    benefits: [
      { title: "Dashboards by priority", text: "Customise reports around approvals, applications or funded accounts." },
      { title: "Audience quality first", text: "Find the partners and geos whose leads actually convert, and shift spend towards them." },
      { title: "Compliance-minded tracking", text: "Role-based access and audit trails keep sensitive programmes controlled." },
    ],
    steps: [{ title: "Define your funnel", text: "Map lead, application and approval as goals." }, { title: "Set validation rules", text: "Hold events until the bank confirms them." }, { title: "Report and pay", text: "Pay only for approved outcomes." }],
    stat: { value: "Multi-goal", label: "funnel tracking" },
    faq: [{ q: "Can I pay only on approvals?", a: "Yes. Goals can stay pending until your system confirms the outcome." }, { q: "Can access be restricted?", a: "Yes. Permissions are role-based and every change is logged." }, { q: "Can I track several products?", a: "Yes. Run separate programmes for cards, loans and accounts under one login." }],
  },
  {
    slug: "fintech-affiliate-marketing-software", name: "Fintech", icon: "coin",
    short: "Secure fintech acquisition with click-level fraud reports across channels, publishers and geos.",
    h1: "Pathwise for fintech acquisition",
    lead: "Grow sign-ups and funded accounts while keeping fraud and fake KYC attempts out of your numbers.",
    benefits: [
      { title: "Click-level fraud reports", text: "Spot suspicious channels, publishers and geos before they distort cost per acquisition." },
      { title: "Goal-based payouts", text: "Pay on verified sign-up, KYC pass or first deposit." },
      { title: "Fast integrations", text: "Postbacks and APIs connect your app, backend and analytics tools." },
    ],
    steps: [{ title: "Instrument events", text: "Send sign-up, KYC and deposit events by postback." }, { title: "Add fraud rules", text: "Block bad sources automatically." }, { title: "Optimise by quality", text: "Raise payouts for partners who deliver funded users." }],
    stat: { value: "Click-level", label: "fraud visibility" },
    faq: [{ q: "Can I track app installs?", a: "Yes. Mobile attribution is supported with deep links and install postbacks." }, { q: "How are fake sign-ups handled?", a: "Rules and validation hold or reject them before payout." }, { q: "Is there an API?", a: "Yes. Publisher and network APIs cover reports, offers and conversions." }],
  },
  {
    slug: "travel-affiliate-management-software", name: "Travel", icon: "plane",
    short: "Increase bookings with easy campaign creation, fraud checks, payout management and coupon codes.",
    h1: "Pathwise for travel and booking programmes",
    lead: "Handle seasonal peaks, cancellations and many partners without losing sight of margin.",
    benefits: [
      { title: "Seasonal campaigns in minutes", text: "Clone last season's setup, adjust payouts and launch." },
      { title: "Cancellations handled", text: "Hold commission until travel is complete, then pay out." },
      { title: "Coupons that attribute", text: "Give each partner a unique code and see bookings they drive offline too." },
    ],
    steps: [{ title: "Send booking data", text: "Pass booking value and status by postback." }, { title: "Invite partners", text: "Bloggers, comparison sites and agents each get their own link." }, { title: "Pay after travel", text: "Release commission when the trip is complete." }],
    stat: { value: "Peak-ready", label: "seasonal scaling" },
    faq: [{ q: "What about cancelled bookings?", a: "Cancelled bookings reverse the commission automatically." }, { q: "Can I run several currencies?", a: "Yes. Payouts can be set in each partner's currency." }, { q: "Can partners create their own links?", a: "Yes. Partners generate links and deep links in their own panel." }],
  },
  {
    slug: "media-and-networks", name: "Media & Networks", icon: "network",
    short: "Create and manage campaigns, onboard publishers and run payouts for affiliate and media networks.",
    h1: "Own your audience with Pathwise for media and networks",
    lead: "Onboard publishers, route traffic and pay commissions without stitching tools together.",
    benefits: [
      { title: "Bulk offer updates", text: "Change payouts, caps and targeting on many offers together." },
      { title: "Partner management", text: "Onboard faster, track results on custom dashboards and get alerts on KPIs." },
      { title: "Smart routing", text: "Send traffic to the best-performing landing page or offer with smart links." },
    ],
    steps: [{ title: "Onboard publishers", text: "Approval flows and a branded portal." }, { title: "Route traffic", text: "A/B test pages and use fallback rules." }, { title: "Settle payouts", text: "Automated commissions by period." }],
    stat: { value: "White-label", label: "partner portal" },
    faq: [{ q: "Can I run a white-label panel?", a: "Yes. Brand the panel and use your own login domain." }, { q: "How do alerts work?", a: "Set thresholds on KPIs and get notified by email or webhook." }, { q: "Can I A/B test landing pages?", a: "Yes. Split traffic between pages and read the winner from reports." }],
  },
  {
    slug: "saas-affiliate-management-software", name: "SaaS", icon: "cloud",
    short: "Streamline subscription acquisition with campaign tracking, flexible commissions and clear reports.",
    h1: "Pathwise for SaaS affiliate and referral programmes",
    lead: "Reward partners on trials, subscriptions and renewals with commission rules that fit recurring revenue.",
    benefits: [
      { title: "Flexible commission structures", text: "One-time, recurring or tiered commission by plan." },
      { title: "Trial-to-paid attribution", text: "Credit the partner who started the journey, even days later." },
      { title: "Clear performance reports", text: "See which partners bring customers who stay." },
    ],
    steps: [{ title: "Connect billing events", text: "Send trial, paid and renewal events." }, { title: "Set recurring rules", text: "Define how long commission continues." }, { title: "Review retention", text: "Back partners whose customers renew." }],
    stat: { value: "Recurring", label: "commission rules" },
    faq: [{ q: "Can commission recur?", a: "Yes. Pay on each renewal for a set period or for the life of the subscription." }, { q: "Do you attribute free trials?", a: "Yes. Trial starts are tracked and credited when they convert to paid." }, { q: "Can partners see their own stats?", a: "Yes. Partners get a panel with clicks, sign-ups and earnings." }],
  },
];
