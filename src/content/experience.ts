// Text between ** ** is shown in bold.
export type Role = {
  title: string;
  company: string;
  place?: string;
  period: string;
  current?: boolean;
  summary: string;
  points?: string[];
  skills: string[];
};

export const experience: Role[] = [
  {
    title: "Tech Product Manager",
    company: "Try and Review",
    place: "Singapore",
    period: "Jul 2025 – now",
    current: true,
    summary:
      "Lead the tech team end to end for a UGC and marketing technology platform, managing **two developers and one test engineer**.",
    points: [
      "Own delivery from start to finish: gathering requirements, writing PRDs and running acceptance.",
      "Oversee **three platforms** (the core system, the SaaS product and the mobile app on Android and iOS) and their third-party integrations, including **Stripe**.",
      "Set up a standardized **Scrum process** for the team, run in ClickUp.",
      "Building and continuously improving **AI workflow automation** for the team.",
      "Completed the CRM migration to **Customer.io**.",
      "Set up **Metabase** as the business intelligence tool, giving internal teams quick, reliable analytics.",
      "Improve the internal back office with analytics dashboards, automation and fixes to legacy issues, so internal teams work more efficiently.",
      "Manage infrastructure with the engineers, using AWS WAF and CloudWatch, and monitor billing to **optimize costs**.",
      "Working on **social media analytics** that combines web scraping through **Apify** with AI-based analysis.",
    ],
    skills: ["Team Leadership", "PRDs", "Scrum", "ClickUp", "AI Automation", "LLM-Backed Features", "Customer.io", "CRM", "Metabase", "Apify", "Stripe", "AWS WAF", "Amazon CloudWatch", "SaaS", "Mobile App", "Third-Party Integrations", "UGC Platform", "Campaign Operations"],
  },
  {
    title: "Senior Product Manager",
    company: "Allo Fresh",
    place: "Jakarta",
    period: "Feb 2025 – May 2025",
    summary: "Led the Product Catalog squad of six engineers and one designer for an online grocery service.",
    points: [
      "Kept in-app product availability at **100%** across dozens of stores.",
      "Planned and developed a new **warehouse management system**, integrated with Oracle NetSuite and the inventory and order systems.",
      "Set up one standard way to report catalog issues, which cut resolution time by **40%** across three teams.",
    ],
    skills: ["Product Catalog", "Warehouse Management", "Oracle NetSuite", "Inventory Management", "Order Management"],
  },
  {
    title: "Senior Product Manager",
    company: "Bukalapak",
    place: "Jakarta",
    period: "Jan 2023 – Dec 2024",
    summary:
      "Led a demand strategy and operations team of seven, mentored a product manager, and launched products for buyers, sellers and offline stores.",
    points: [
      "Directed a new end-to-end **B2C purchase flow** in the native app, built on Flutter and new microservices.",
      "Launched a self-service kiosk for offline stores in two weeks, cutting checkout from **seven minutes to two**.",
      "Launched **QuickBuy** for mobile credit, which brought in **hundreds of millions of rupiah** in GMV.",
      "Launched **RichBuyer**, an analytics feature in SmartSeller, which contributed **billions of rupiah** in GMV in its first two quarters.",
      "Broke down IT costs for about **400 microservices** and found potential savings worth **billions of rupiah**.",
      "Added OTP verification to the payment flow, filtering of prohibited items in search and real-time monitoring for marketplace orders.",
    ],
    skills: ["B2C Marketplace", "Demand Strategy", "Braze", "Flutter", "Microservices", "Redash", "Analytics", "Mentoring"],
  },
  {
    title: "Product Manager",
    company: "Bukalapak",
    place: "Jakarta",
    period: "Jan 2021 – Dec 2022",
    summary:
      "Led the growth team at SmartSeller, an omnichannel and reseller management tool, and the merchant post-transaction team.",
    points: [
      "Integrated Lazada, which drove **billions of rupiah** in monthly GMV for **hundreds of sellers**.",
      "Cut product and order import from **six steps to two**.",
      "Led the build of a price scraper and dashboard that saved the category team up to **10 hours a week**.",
      "Launched a **chat aggregator** for marketplace and social media messages, and integrated HubSpot as the CRM.",
      "Directed the rebrand from Ngorder to **SmartSeller**.",
      "Kept the refund rate below target.",
    ],
    skills: ["Omnichannel", "Marketplace Integration", "Growth", "HubSpot", "Web Scraping", "Google Data Studio"],
  },
  {
    title: "Associate Product Manager II",
    company: "Bukalapak",
    place: "Jakarta",
    period: "Jan 2020 – Dec 2020",
    summary: "Led a four-person Merchant Policy Ops team, working with Legal and other teams on marketplace policy.",
    points: [
      "Reduced phishing cases by **85%** in Q4 2020, preventing buyer losses of up to **IDR 400 million a week**.",
      "Introduced seller scoring, which cut refunded transactions by **20%** quarter over quarter.",
      "Oversaw the removal of **thousands of fake reviews** a day.",
    ],
    skills: ["Trust & Safety", "Anti-Phishing", "Seller Scoring", "Marketplace Policy"],
  },
  {
    title: "Associate Product Manager I",
    company: "Bukalapak",
    place: "Jakarta",
    period: "Jun 2018 – Dec 2019",
    summary: "Managed BukaIklan, a self-service platform for Google Shopping and Facebook ads.",
    points: [
      "Led internal tools for digital marketing (feed dashboard, search keyword generator, feed experiments) that raised efficiency by **30%** and saved **12 hours a week**.",
      "Worked with Google, Facebook, Branch.io and affiliate networks on product and technical plans.",
    ],
    skills: ["Google Shopping", "Facebook Ads", "Branch.io", "Product Feeds", "SEM"],
  },
  {
    title: "Product Management Tutor, part-time",
    company: "Rakamin Academy",
    place: "Indonesia",
    period: "Sep 2022 – Feb 2024",
    summary: "Wrote and taught material on prototyping, release preparation and product experiments.",
    skills: ["Figma", "User Acceptance Testing", "Usability Testing", "A/B Testing"],
  },
  {
    title: "Business Intelligence Analyst, freelance",
    company: "Gojek",
    place: "Jakarta",
    period: "Jan 2018 – May 2018",
    summary: "Built a dashboard to look into ride allocation issues for GoRide and GoCar.",
    skills: ["Tableau", "Google BigQuery", "Metabase", "Prototyping"],
  },
  {
    title: "Business Analyst Intern",
    company: "Cisco Indonesia",
    place: "Jakarta",
    period: "Jun 2017 – Sep 2017",
    summary:
      "Developed use cases for six Cisco technologies and presented them to Telkom Indonesia, leading to partnership discussions valued at **billions of rupiah**.",
    skills: ["Business Model Canvas", "Competitive Analysis", "Use Cases"],
  },
];
