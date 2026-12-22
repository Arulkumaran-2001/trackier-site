export const roles = [
  { id: "frontend", title: "Frontend Engineer", team: "Engineering", where: "Hybrid, Noida", type: "Full time",
    about: "Build the dashboards and partner portals that thousands of marketers use every day.",
    do: ["Ship fast, accessible interfaces in TypeScript", "Turn complex reports into clear charts and tables", "Work closely with design and product"], need: ["3+ years in modern frontend work", "An eye for detail and performance", "Comfort reading data-heavy UIs"] },
  { id: "martech", title: "Marketing Technology Specialist", team: "Growth", where: "Hybrid, New Delhi", type: "Full time",
    about: "Own tracking, tag management and attribution for our own website and campaigns.",
    do: ["Maintain the tag manager and data layer", "Audit UTM and click-ID capture", "Connect forms to CRM and reporting"], need: ["Hands-on tag manager experience", "Strong knowledge of web analytics", "Care about consent and privacy"] },
  { id: "partner-success", title: "Partner Success Manager", team: "Customer success", where: "Remote, India", type: "Full time",
    about: "Help customers launch and grow partner programmes on the platform.",
    do: ["Guide onboarding and migrations", "Review programme health with customers", "Share product feedback with the team"], need: ["2+ years in affiliate or performance marketing", "Clear written communication", "Comfort with reports and APIs"] },
  { id: "fraud-analyst", title: "Fraud Analyst", team: "Trust", where: "Hybrid, Noida", type: "Full time",
    about: "Study traffic patterns and turn them into rules that protect customer budgets.",
    do: ["Investigate suspicious sources", "Design and test detection rules", "Write clear reports for customers"], need: ["Analytical mindset and SQL", "Curiosity about how fraud evolves", "Patient, methodical work habits"] },
  { id: "content", title: "Content Marketer", team: "Marketing", where: "Remote, India", type: "Full time",
    about: "Explain partner marketing in plain language through guides, posts and case studies.",
    do: ["Plan and write practical guides", "Interview customers and turn results into stories", "Keep the glossary accurate"], need: ["A portfolio of clear writing", "Interest in marketing technology", "Comfort with research"] },
];
export const perks = [
  ["Hybrid work", "Come in when it helps, work from home when it does not.", "globe"],
  ["Learning budget", "Courses, books and conferences every year.", "bolt"],
  ["Health cover", "Cover for you and your family.", "shield"],
  ["Flexible leave", "Time off when you need it, planned with your team.", "clock"],
  ["Recognition", "Wins are celebrated in the open.", "users"],
  ["Fair pay", "Pay bands reviewed every year.", "wallet"],
] as const;
export const news = [
  { date: "2026-11-20", type: "Product", title: "New rules engine lets teams set fraud thresholds per partner", text: "Teams can now tune limits for each partner and see the effect on reports before switching a rule on." },
  { date: "2026-10-28", type: "Company", title: "Platform passes 700 ready integrations", text: "New connectors for subscription billing and wallet payouts bring the library past 700." },
  { date: "2026-09-30", type: "Event", title: "Meet the team at the Partner Growth Summit", text: "Join a live session on measuring assisted conversions, plus open office hours." },
  { date: "2026-09-04", type: "Product", title: "Smart links add fallback chains", text: "If an offer is capped or paused, traffic now moves to the next destination automatically." },
  { date: "2026-08-14", type: "Company", title: "Security review completed for the third year running", text: "An independent review of access controls and data handling finished with no critical findings." },
  { date: "2026-07-22", type: "Event", title: "Webinar: first-party tracking after cookies", text: "A practical session on server-side tracking with questions from the audience." },
];
export const awards = [
  ["Independent security review", "Annual review of controls and data handling (sample entry)"],
  ["Customer choice badge", "Recognised in partner marketing categories (sample entry)"],
  ["Privacy-first practices", "Consent-aware tracking by default (sample entry)"],
];
