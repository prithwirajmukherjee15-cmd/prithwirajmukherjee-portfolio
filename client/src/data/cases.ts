export interface CaseStudy {
  slug: string;
  company: string;
  category: "Conversion" | "User Adoption" | "Discoverability" | "Developer Experience";
  title: string;
  tags: string[];
  challenge: string;
  approach: string;
  action: string;
  results: string;
  keyLearning: string;
  metrics: { label: string; value: string; trend?: "up" | "down" | "neutral" }[];
  quote: { text: string; author: string; role: string };
  howIDidIt: string[];
  bgDark?: boolean;
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "coperniq",
    company: "Coperniq",
    category: "Conversion",
    title: "Repositioning & demo funnel for a contractor SaaS platform",
    tags: ["Vertical SaaS", "AI", "B2B"],
    challenge: "Coperniq's product had outgrown its story; the website looked solar-only, the demo form leaked after step one, and paid channels couldn't see which leads became opportunities.",
    approach: "Joined as Product Growth Lead to own positioning, website, and the main demo funnel, treating the homepage, industry pages, and forms as the front door to the Series A pipeline.",
    action: "Repositioned Coperniq beyond solar, rewrote homepage/industry sections, rebuilt a multi-step demo experience with clearer CTAs and structured attribution, and documented the Close → HubSpot → Meta offline conversion loop.",
    results: "+70% increase in qualified demo requests from non-solar trades, 73% drop-off reduction between email capture and full form completion, and cleaner attribution by channel.",
    keyLearning: "For vertical SaaS, moving upmarket needs narrative, funnel, and ad feedback loops that fit every segment you want in pipeline.",
    metrics: [
      { label: "Non-solar demo requests", value: "+70%", trend: "up" },
      { label: "Demo form drop-off", value: "↓73%", trend: "down" },
      { label: "Offline conversions", value: "Better signal", trend: "neutral" },
    ],
    quote: {
      text: "Internal feedback: sales reported fewer 'wrong-fit' demos and clearer expectations going into calls once the new story and funnel were live.",
      author: "Abdullah Al Zandani",
      role: "CEO",
    },
    howIDidIt: [
      "Reframed Coperniq from a solar tool to a multi-trade operating platform across homepage and industry sections.",
      "Redesigned the demo flow with step-based forms, clearer hero CTA, and confirmation states to cut abandonment.",
      "Instrumented Close → HubSpot → Meta offline conversions so campaigns could optimise for SQLs/opportunities.",
    ],
    bgDark: false,
  },
  {
    slug: "pullflow",
    company: "Pullflow",
    category: "User Adoption",
    title: "0 to PMF with a Dev-first GTM strategy",
    tags: ["Devtools", "AI", "B2B SaaS"],
    challenge: "Low early adoption and an unclear onboarding journey for a complex developer workflow tool.",
    approach: "Led GTM, onboarding strategy, and analytics infrastructure with a focus on developer experience.",
    action: "Created persona-based funnels, tracked behavior with PostHog and Retool, and built a crisp investor narrative.",
    results: "Improved user activation by 27%, increased engagement metrics, and secured additional funding based on clear product-market fit indicators.",
    keyLearning: "Developer tools require hyper-specific onboarding paths based on existing workflows, not generic product tours.",
    metrics: [
      { label: "Signups", value: "+43%", trend: "up" },
      { label: "Activation", value: "+27%", trend: "up" },
      { label: "Engagement", value: "+24%", trend: "up" },
    ],
    quote: {
      text: "The persona-based approach completely changed how we think about our product. We're now seeing much better engagement from day one.",
      author: "Zak Mandhro",
      role: "CEO @PullFlow / (ex-Google, Apple; Stanford)",
    },
    howIDidIt: [
      "Conducted 27 user interviews to identify personas and pain points.",
      "Implemented custom event tracking to identify friction points in the onboarding flow.",
      "Created targeted content for each user segment based on their technical background.",
      "Built and tested multiple onboarding pathways using feature flags.",
    ],
    bgDark: true,
  },
  {
    slug: "xord",
    company: "Xord",
    category: "Discoverability",
    title: "SEO-led growth for a Web3 R&D studio",
    tags: ["Web3", "SEO", "Content"],
    challenge: "Crowded crypto SERPs and rising paid CAC were making customer acquisition unsustainable.",
    approach: "Served as SEO and Growth Lead for a five-person squad focused on organic acquisition.",
    action: "Engineered schema, pillar-cluster strategy, and community-driven link-building via Discord.",
    results: "Doubled organic traffic within six months, increased qualified leads by 35%, and reduced overall customer acquisition costs by 23%.",
    keyLearning: "In Web3, technical credibility is a prerequisite—community-driven content performs best when backed by demonstrable expertise.",
    metrics: [
      { label: "Organic traffic", value: "+110%", trend: "up" },
      { label: "MQLs", value: "+35%", trend: "up" },
      { label: "CAC", value: "↓ 23%", trend: "down" },
    ],
    quote: {
      text: "Our content is finally reaching the right people. The structured approach to SEO is transforming our marketing ROI.",
      author: "Arham Tariq",
      role: "Marketing Director @Xord",
    },
    howIDidIt: [
      "Conducted SERP analysis across 150+ crypto and blockchain-related topics.",
      "Developed an internal wiki of technical terminology and educational resources.",
      "Created a Discord reward system for community contributions to content.",
      "Implemented schema markup across all technical documentation.",
    ],
    bgDark: false,
  },
  {
    slug: "alchemy",
    company: "Alchemy",
    category: "Developer Experience",
    title: "Dev-docs SEO & content-ops overhaul",
    tags: ["Developer Docs", "SEO", "Webflow"],
    challenge: "Developer docs were buried in sub-folders with weak indexing and a bottlenecked publishing flow.",
    approach: "Acted as Fractional PMM and Webflow builder focused on technical documentation improvements.",
    action: "Audited doc structure, mapped keyword clusters, set canonical and schema markup, and migrated 200+ pages into Webflow CMS.",
    results: "Increased documentation traffic by 62%, improved search visibility for 20 high-intent keywords, and doubled publishing velocity.",
    keyLearning: "Technical documentation is an overlooked but high-leverage marketing asset that directly impacts product adoption.",
    metrics: [
      { label: "Doc Traffic", value: "↑ 62%", trend: "up" },
      { label: "Top Keywords", value: "+20", trend: "up" },
      { label: "Velocity", value: "2x", trend: "up" },
    ],
    quote: {
      text: "The documentation is now actually helping us close deals. Prospects are finding answers themselves and moving through the funnel faster.",
      author: "Brady O. Werkheiser",
      role: "Growth @Alchemy",
    },
    howIDidIt: [
      "Performed comprehensive SEO audit focusing on technical documentation architecture.",
      "Created templates and style guides for consistent documentation format.",
      "Trained the engineering team on documentation best practices.",
      "Implemented a new publishing workflow to reduce bottlenecks.",
    ],
    bgDark: true,
  },
];
