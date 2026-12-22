// Illustrative integration categories and names written for this exercise; logos are plain monograms.
export const integrationCategories = ["E-commerce", "Ad networks", "CRM and email", "Analytics", "Payments", "Mobile attribution", "Data and automation"] as const;
export type Integration = { name: string; cat: (typeof integrationCategories)[number]; how: "Plugin" | "Postback" | "API" | "Webhook"; blurb: string };
const i = (name: string, cat: Integration["cat"], how: Integration["how"], blurb: string): Integration => ({ name, cat, how, blurb });

export const integrations: Integration[] = [
  i("Storefront Cloud", "E-commerce", "Plugin", "Send orders and refunds from a hosted store."),
  i("Cartline", "E-commerce", "Plugin", "One-click install for order and refund events."),
  i("Marketplace Hub", "E-commerce", "API", "Sync seller orders for marketplace programmes."),
  i("Headless Commerce Kit", "E-commerce", "Webhook", "Order webhooks for custom storefronts."),
  i("Booking Engine", "E-commerce", "Postback", "Booking and cancellation status events."),
  i("Subscription Billing", "E-commerce", "Webhook", "Trial, paid and renewal events."),
  i("Search Ads Manager", "Ad networks", "API", "Import spend and clicks for ROI views."),
  i("Social Ads Suite", "Ad networks", "API", "Cost data for social campaigns."),
  i("Video Ads Studio", "Ad networks", "Postback", "Report video-assisted conversions."),
  i("Native Ads Exchange", "Ad networks", "Postback", "Publisher-level traffic sourcing."),
  i("Display Network Pro", "Ad networks", "API", "Placement-level reporting."),
  i("Influencer Network", "Ad networks", "API", "Creator links and codes in one view."),
  i("Sales CRM", "CRM and email", "API", "Push leads and conversions into deals."),
  i("Email Studio", "CRM and email", "Webhook", "Trigger journeys from partner conversions."),
  i("Marketing Hub", "CRM and email", "API", "Sync contacts and campaign sources."),
  i("Support Desk", "CRM and email", "Webhook", "Open tickets for payout questions."),
  i("Web Analytics", "Analytics", "Postback", "Send conversions to your analytics property."),
  i("Product Analytics", "Analytics", "API", "Join partner source with in-app behaviour."),
  i("Tag Manager", "Analytics", "Webhook", "Fire tags from tracked events."),
  i("BI Dashboards", "Analytics", "API", "Query raw reports from your warehouse."),
  i("Card Payments", "Payments", "Webhook", "Confirm captured payments before payout."),
  i("Wallet Payouts", "Payments", "API", "Pay partners to digital wallets."),
  i("Bank Transfer Rail", "Payments", "API", "Batch payouts by bank transfer."),
  i("Tax Forms Service", "Payments", "API", "Collect partner tax details."),
  i("Mobile Attribution A", "Mobile attribution", "Postback", "Install and in-app event postbacks."),
  i("Mobile Attribution B", "Mobile attribution", "Postback", "Deep-link and install attribution."),
  i("App Store Events", "Mobile attribution", "Webhook", "Purchase and subscription events."),
  i("Warehouse Sync", "Data and automation", "API", "Nightly export to your data warehouse."),
  i("Automation Flows", "Data and automation", "Webhook", "Connect to thousands of apps without code."),
  i("Chat Alerts", "Data and automation", "Webhook", "Send fraud and cap alerts to team chat."),
  i("Spreadsheet Export", "Data and automation", "API", "Scheduled report exports."),
  i("Identity Checks", "Data and automation", "API", "Validate sign-ups before payout."),
];
