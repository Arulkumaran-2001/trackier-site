// Editorial content for Datalytics, In the news, Threads and the seasonal playbook.
// Everything here is original sample copy written for this exercise. Outlets and figures are illustrative.

export const coverage = [
  { date: "2026-11-24", outlet: "Partner Weekly", kind: "Feature", title: "Why partner teams are moving measurement in-house", excerpt: "A look at first-party tracking, and what changes when the click ID stays on your own domain.", topic: "Measurement" },
  { date: "2026-11-06", outlet: "The Growth Ledger", kind: "Interview", title: "Paying partners on outcomes, not promises", excerpt: "How outcome-based payout rules cut disputes and shorten the monthly close.", topic: "Payouts" },
  { date: "2026-10-19", outlet: "Adstack Review", kind: "Analysis", title: "Fraud is getting cheaper to start and harder to spot", excerpt: "Pattern-based rules beat blocklists once traffic is spread across thousands of sources.", topic: "Fraud" },
  { date: "2026-09-30", outlet: "Commerce Notes", kind: "Mention", title: "Seasonal peaks test every part of a partner programme", excerpt: "Brands that rehearse caps, fallbacks and payouts before the rush stay calm during it.", topic: "Seasonal" },
  { date: "2026-09-12", outlet: "Fintech Daily", kind: "Feature", title: "Lenders look for cleaner acquisition data", excerpt: "Regulated teams want every application traced to a source they can defend.", topic: "Fraud" },
  { date: "2026-08-21", outlet: "Partner Weekly", kind: "Opinion", title: "The attribution window is a policy, not a setting", excerpt: "Choosing a window changes who gets paid. Treat it as a decision, and write it down.", topic: "Measurement" },
];

export const index = {
  title: "The Pathwise Datalytics Index",
  themes: [
    ["Platform signals", "How traffic quality shifts across channels, devices and regions, and which signals predict a good partner early.", "chart"],
    ["Campaign patterns", "Which offer structures, caps and payout models hold up from launch through scale.", "layers"],
    ["Objective trends", "How goals move between installs, leads and revenue, and what that means for reporting.", "bolt"],
    ["Ecosystem shifts", "Where integrations, regulation and privacy changes are reshaping partner marketing.", "network"],
  ] as [string, string, string][],
  signals: [
    ["68%", "of programmes review fraud rules at least monthly"],
    ["3.4x", "typical traffic lift in the peak week against a normal week"],
    ["12 days", "median time from partner signup to first approved conversion"],
    ["41%", "of payout disputes trace back to an unclear attribution window"],
  ] as [string, string][],
};

export const threads = [
  { id: "t1", tag: "Fraud", role: "Fraud operations", title: "Five signs a click farm is hiding in your top partner", posts: [
    "Look at time to convert. Real buyers vary. Scripts convert in the same few seconds every time.",
    "Check device spread. One model and one OS version across thousands of clicks is rarely a coincidence.",
    "Watch the click to install gap. Very short gaps often mean injected clicks, not interest.",
    "Compare cohorts. A partner whose refunds are ten times the average needs a closer look.",
    "Do not block on one signal. Score several, then review what crosses the line.",
  ] },
  { id: "t2", tag: "Measurement", role: "Analytics", title: "How to choose an attribution window you can defend", posts: [
    "Start from the buying cycle. A snack and a mortgage do not share a window.",
    "Pick one default, then allow exceptions by offer. Fewer rules are easier to explain.",
    "Write the window into the partner terms. It is the rule that decides who gets paid.",
    "Review it each quarter against real time-to-convert data.",
  ] },
  { id: "t3", tag: "Payouts", role: "Finance", title: "A payout run that closes in a day, not a week", posts: [
    "Freeze approved conversions on a fixed date so everyone works from the same numbers.",
    "Reconcile before you pay. Fix mismatches at the source, not in the spreadsheet.",
    "Batch by method and currency. Mixed batches are where the errors hide.",
    "Send every partner a statement they can check line by line.",
  ] },
  { id: "t4", tag: "Programme", role: "Partner success", title: "What the first 30 days of a new partner should look like", posts: [
    "Day 1: a working tracking link and one clear offer.",
    "Day 7: a first test conversion, checked end to end.",
    "Day 14: a short review of traffic quality, before spend grows.",
    "Day 30: agree caps, payout terms and the next goal together.",
  ] },
  { id: "t5", tag: "Seasonal", role: "Programme management", title: "Peak week checklist, from someone who has done it", posts: [
    "Set budget and conversion caps early. Peak week is a bad time to learn where the limits are.",
    "Add fallback destinations so a paused offer never sends traffic to a dead page.",
    "Tighten fraud review to daily. Bad traffic grows with the good.",
    "Agree payout timing before the rush, not during it.",
  ] },
  { id: "t6", tag: "Measurement", role: "Engineering", title: "Server-side tracking in plain words", posts: [
    "The browser sends a click ID to your server. Your server tells the platform what happened.",
    "Ad blockers and shorter cookie lives stop affecting the count.",
    "You own the data path, so you can check it, log it and fix it.",
    "Start with one conversion event, prove it matches, then add the rest.",
  ] },
];

export const peak = {
  phases: [
    ["8 weeks out", "Set the plan", "Agree offers, caps and payout timing. Confirm who approves what during the peak.", "layers"],
    ["4 weeks out", "Rehearse", "Test tracking links, fallbacks and postbacks end to end. Fix anything that fails quietly.", "check"],
    ["1 week out", "Tighten", "Move fraud review to daily and set alerts on caps and spend. Brief every partner.", "shield"],
    ["Peak week", "Watch closely", "Check dashboards at set times, pause weak sources fast and move budget to what works.", "chart"],
    ["After the peak", "Close cleanly", "Reconcile conversions, run payouts and write down what you would change.", "wallet"],
  ] as [string, string, string, string][],
  pressure: [
    ["Traffic surges", "Volume jumps within hours. Caps and fallback destinations keep links working when offers fill up.", "/marketing-automation/", "Marketing Automation"],
    ["Fraud rises with it", "More money in play brings more bad actors. Rules that score several signals hold up better than blocklists.", "/fraud-prevention/", "Fraud Prevention"],
    ["Payouts get messy", "Large volumes make disputes costlier. Clear rules and statements keep the close short.", "/automated-invoicing/", "Automated Invoicing"],
  ] as [string, string, string, string][],
  // what to do at each traffic multiple (used by the planner)
  plan: [
    { upto: 1.5, label: "Normal load", steps: ["Keep weekly fraud review.", "Check fallback links once.", "No extra staffing needed."] },
    { upto: 3, label: "Busy week", steps: ["Review fraud rules every two days.", "Set conversion caps on top offers.", "Add a fallback destination to each offer."] },
    { upto: 6, label: "Peak load", steps: ["Review fraud rules daily and set cap alerts.", "Pre-agree payout timing with finance.", "Name one person to pause sources fast."] },
    { upto: 10, label: "Extreme peak", steps: ["Review traffic quality several times a day.", "Rehearse links and postbacks a week early.", "Hold budget in reserve to move to winners.", "Run a short daily standup for the whole week."] },
  ],
};
