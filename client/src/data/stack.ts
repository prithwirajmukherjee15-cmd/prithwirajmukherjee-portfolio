export interface StackTool {
  name: string;
  description: string;
}

export const stackTools: StackTool[] = [
  { name: "Google Analytics 4", description: "End-to-end visibility: where users drop, convert, or bounce." },
  { name: "Airtable", description: "Campaign tracker, content pipeline, and CRM—my flexible control panel." },
  { name: "Apollo", description: "The only tool you need to automate outreach" },
  { name: "Figma", description: "Wireframes, launch visuals, and collab with product—everything starts here." },
  { name: "Google Marketplace", description: "Deploy events, scripts, and experiments without dev hand-holding." },
  { name: "HubSpot", description: "Automate nurture, track pipeline health, and connect marketing to revenue." },
  { name: "Loom", description: "Quick async walkthroughs and top-funnel video CTAs." },
  { name: "Marketo", description: "Automate lead scoring and multi-touch journeys at scale." },
  { name: "Notion", description: "My GTM HQ: research vault, messaging docs, and project plans." },
  { name: "OpenAI", description: "Write copy, structure A/B tests, ideate faster." },
  { name: "PostHog", description: "Product analytics + feature flags with dev-friendly UX." },
  { name: "SEMrush", description: "Uncover high-intent keywords and plug SEO content gaps." },
  { name: "Zapier", description: "Connect everything: leads, Slack alerts, Airtable syncs." },
  { name: "Tag Manager", description: "Track product actions, conversion goals, and A/B events fast." },
  { name: "Lemlist", description: "Personalize outbound with dynamic content. Auto-syncs to CRM." },
  { name: "SQL", description: "Pull cohort reports, funnel performance, and customer insights." },
  { name: "Screaming Frog", description: "Audit site health and surface technical SEO blockers." },
  { name: "Retool", description: "Build internal dashboards—support, feedback, ops—all in one." },
  { name: "WordPress", description: "A fallback CMS for quick content spins." },
];
