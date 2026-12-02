// Everything on the site reads from this file. Edit here, not in the pages.

export const person = {
  name: "Madhu Sudan Vashist",
  credentials: "MBA, MCA",
  currentRole: "Solution Architect and Forward Deployment Expert",
  currentCompany: "AX AI Labs",
  location: "Greater Houston, Texas",
  linkedin: "https://www.linkedin.com/in/madhusudan-vashist",
  email: "madhu.vashist@gmail.com",
};

export type Role = {
  id: string;
  company: string;
  shortName: string;
  title: string;
  /** [year, month] with month 1-12 */
  start: [number, number];
  /** null means the role is current */
  end: [number, number] | null;
  location: string;
  summary?: string;
};

// Newest first.
export const roles: Role[] = [
  {
    id: "ax-ai-labs",
    company: "AX AI Labs",
    shortName: "AX AI Labs",
    title: "Solution Architect / Forward Deployment Expert",
    start: [2026, 1],
    end: null,
    location: "Greater Houston",
  },
  {
    id: "msd-intelligent-solutions",
    company: "MSD Intelligent Solutions",
    shortName: "MSD",
    title: "Chief AI Evangelist",
    start: [2025, 3],
    end: [2025, 12],
    location: "Cypress, Texas",
    summary:
      "Consulted with small and mid-size businesses on AI solutions that agentize their workflows, so people are assisted by intelligent agents and get more value from the processes they already run.",
  },
  {
    id: "general-dynamics",
    company: "General Dynamics Ordnance and Tactical Systems",
    shortName: "General Dynamics",
    title: "Analyst, Sr. Principal Information Technology",
    start: [2011, 8],
    end: [2025, 3],
    location: "Virtual",
    summary: "Digital transformation.",
  },
  {
    id: "accenture",
    company: "Accenture",
    shortName: "Accenture",
    title: "Sr. Development Specialist, Level C",
    start: [2010, 8],
    end: [2011, 8],
    location: "Remote",
    summary:
      "Supported AR, AP, GL, FA, CE and PA, including the flow of cost from purchasing, inventory and supply chain into project accounting.",
  },
  {
    id: "dxc-technology",
    company: "DXC Technology",
    shortName: "DXC",
    title: "Technology Lead, Oracle EBS Implementation Specialist",
    start: [2004, 1],
    end: [2010, 8],
    location: "Remote",
    summary:
      "Supported AR, AP, GL, FA, CE and PA, and the project accounting implementation for GD ATP on release 11.5.10.2. Implemented AR and GL at Gulfstream. TWG chair for DXC/CSC.",
  },
  {
    id: "doubleclick-google",
    company: "DoubleClick / Google",
    shortName: "DoubleClick",
    title: "Technical Support Manager / Technology Lead",
    start: [1999, 5],
    end: [2003, 9],
    location: "Manhattan, New York",
    summary:
      "Supported the Oracle EBS release 11 implementation and the upgrade to release 11.5 as technology lead and techno-functional analyst.",
  },
  {
    id: "oracle",
    company: "Oracle",
    shortName: "Oracle",
    title: "Technical Specialist",
    start: [1997, 5],
    end: [1999, 5],
    location: "Orlando, Florida",
    summary: "Supported AR at Oracle's Orlando WWSC.",
  },
];

export const about = {
  statement: "I make AI practical, safe and measurable for the enterprise.",
  paragraphs: [
    "I\u2019ve spent more than 25 years in enterprise IT, much of it deep in ERP: Oracle E-Business Suite financials, project accounting and the supply chain flows that feed them. That is the ground AI has to work on, and I know it well.",
    "Over the last few years I\u2019ve focused on generative AI, agentic workflows and AI for business strategy, with study at Caltech, MIT Sloan and Wharton. I bridge business, operations and technical teams: translating requirements, defining success metrics, prioritizing use cases and delivering in complex, regulated environments.",
    "My specialty is rapid adoption of AI and machine learning in small and mid-size enterprises.",
  ],
};

export const focusAreas = [
  {
    title: "Roadmaps tied to the numbers",
    body: "AI and automation roadmaps across RPA, GenAI and predictive analytics, aligned to business KPIs and ROI.",
  },
  {
    title: "AI inside operations",
    body: "AI-enhanced quality and deviation systems, predictive risk monitoring, and real-time visibility across supply chains.",
  },
  {
    title: "Adoption, not pilots",
    body: "Change management, governance and training, so AI solutions are adopted and not just piloted.",
  },
];

export const targetRoles = [
  "AI or digital transformation program lead, especially agentic transformation",
  "AI strategy and business consultant, with multimodal analytics",
  "AI product manager or product operations for AI and automation",
];

export const education = [
  {
    school: "Caltech",
    program: "Post Graduate Certificate in Artificial Intelligence and Machine Learning",
    years: "2024",
  },
  {
    school: "Wharton Executive Education",
    program: "Chief Technology Officer Certificate, Technology Management",
    years: "2022 – 2023",
  },
  {
    school: "Wharton Executive Education",
    program: "Technology Management",
    years: "2023",
  },
  {
    school: "MIT Sloan Executive Education",
    program: "AI and Business Strategy",
    years: "2023",
  },
  {
    school: "University of Houston",
    program: "Master of Business Administration",
    years: "2014 – 2016",
  },
];

export const certifications = [
  "Neural Networks and Deep Learning",
  "Improving Deep Neural Networks: Hyperparameter Tuning, Regularization and Optimization",
  "Design, Develop, and Deploy Multi-Agent Systems with CrewAI",
  "Artificial Intelligence: Implications for Business Strategy",
  "Business Analytics: From Data to Insights",
];

export const memberships = [
  "Caltech CTME CIRCLE",
  "Wharton Senior Executive Programs Global Network",
];

export const languages = ["English", "Hindi", "Punjabi"];

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function formatRange(role: Role): string {
  const from = `${MONTHS[role.start[1] - 1]} ${role.start[0]}`;
  const to = role.end ? `${MONTHS[role.end[1] - 1]} ${role.end[0]}` : "present";
  return `${from} – ${to}`;
}
