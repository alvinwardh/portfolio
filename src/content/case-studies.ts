export type Details = {
  summary: string;
  sections: { heading: string; body: string[] }[];
  results?: { value: string; label: string }[];
};

export type CaseStudy = Details & {
  slug: string;
  figure: string;
  title: string;
  context: string;
  role: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "anti-phishing",
    figure: "85%",
    title: "Fewer phishing cases in one quarter",
    context: "Bukalapak, 2020",
    role: "Associate Product Manager II",
    summary: "Phishing on a marketplace changes shape as soon as you block it. We got ahead by treating the rules as something to update constantly.",
    sections: [
      {
        heading: "The problem",
        body: ["Scammers were using the marketplace to reach buyers and take their money. Buyers stood to lose up to IDR 400 million a week, and every case made the platform harder to trust."],
      },
      {
        heading: "What made it hard",
        body: ["The methods kept evolving. A rule that worked one week could be useless soon after, because the people behind the scams adjusted to it. It was a chase, and the goal was to be ahead as often as possible."],
      },
      {
        heading: "What I decided",
        body: [
          "I chose the detection methods and the patterns to look for, based on what the data showed.",
          "Then we kept improving the rules against what was actually happening in the field, instead of treating the first version as finished.",
        ],
      },
    ],
    results: [
      { value: "85%", label: "fewer phishing cases in Q4 2020" },
      { value: "Up to IDR 400M", label: "in weekly buyer losses prevented" },
    ],
  },
  {
    slug: "smartseller",
    figure: "6 → 2",
    title: "Steps to import products and orders",
    context: "SmartSeller by Bukalapak, 2021–22",
    role: "Product Manager, growth team",
    summary: "Sellers who list on several marketplaces needed one place to manage them. Each marketplace worked differently, so the real job was making them agree.",
    sections: [
      {
        heading: "The problem",
        body: ["SmartSeller helps sellers manage products, orders and resellers across channels. Bringing in their products and orders took six steps."],
      },
      {
        heading: "What made it hard",
        body: ["Every marketplace is a third party with its own flow. The same product could look different on each one, so SKUs had to be matched and the data formats standardized before anything could be managed together."],
      },
      {
        heading: "What I decided",
        body: ["I set the number of steps to aim for by benchmarking similar import flows. Then I worked with a UX researcher and a UI/UX designer to make sure we could match it."],
      },
      {
        heading: "What we shipped",
        body: [
          "We rebuilt the import process and took it from six steps to two. We also integrated Lazada, so sellers could manage its products and orders alongside the rest.",
          "During the same period I led the rebrand from Ngorder to SmartSeller, and we launched a chat aggregator that brought marketplace and social media messages into one dashboard.",
        ],
      },
    ],
    results: [
      { value: "6 → 2", label: "steps to import products and orders" },
      { value: "Billions", label: "of rupiah in monthly GMV through the Lazada integration" },
      { value: "Hundreds", label: "of sellers using the Lazada integration" },
    ],
  },
  {
    slug: "price-scraper",
    figure: "10 hrs",
    title: "Saved weekly by a price scraper",
    context: "Bukalapak, 2021–22",
    role: "Product Manager",
    summary: "A price scraper is only as good as the list it works from. Most of the effort went into getting clean input from the people using it.",
    sections: [
      {
        heading: "The problem",
        body: ["Category managers needed to know whether our prices were competitive. Monitoring that across the marketplace took hours every week."],
      },
      {
        heading: "What made it hard",
        body: ["The tool depended on a list the category managers filled in themselves. A wrong format, a duplicate or a typo in that list meant wrong data at the other end."],
      },
      {
        heading: "What I decided",
        body: [
          "I decided to make one standardized Google Sheet the source of truth.",
          "We put simple format and duplicate checks in the sheet itself, so mistakes could be caught before they reached the scraper. The results went to a Google Data Studio dashboard.",
        ],
      },
    ],
    results: [{ value: "Up to 10 hrs", label: "saved per week for the category team" }],
  },
];
