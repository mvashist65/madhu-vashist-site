// Add a project here and it appears on /portfolio and in the home page teaser.
// Leave `href` out until there is a real page or link to send people to.

export type Project = {
  slug: string;
  title: string;
  summary: string;
  year: number;
  tags: string[];
  href?: string;
};

export const projects: Project[] = [];

// Shown on /portfolio while `projects` is empty. Taken from the About section.
export const plannedTopics = [
  "AI and automation roadmaps aligned to KPIs and ROI",
  "Agentic workflows for small and mid-size businesses",
  "AI integrated with ERP systems",
  "AI-enhanced quality, deviation and risk monitoring",
];
