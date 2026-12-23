export interface TeamMember {
  id: string;
  name: string;
  role: string;
  department: string;
  bio: string;
  image: string;
  imageAlt: string;
  githubUrl?: string;
  isFounder?: boolean;
}

/**
 * NOTE FOR LAUNCH:
 * Yisau David Oreoluwa is the verified Founder & CEO pulled directly from GitHub.
 * Replace the practice lead names/photos below directly in this file as you add
 * individual public team member profiles.
 */
export const teamMembers: TeamMember[] = [
  {
    id: "yisau-david-oreoluwa",
    name: "Yisau David Oreoluwa",
    role: "Founder & CEO",
    department: "Executive Leadership",
    bio: "Tactical problem solver, innovator, and entrepreneur focused on building technology that solves real problems with lasting impact.",
    image: "/images/team-founder.jpg",
    imageAlt: "Portrait of Yisau David Oreoluwa, Founder and CEO of Rupal Technologies Limited",
    githubUrl: "https://github.com/yisaudavidoreoluwa",
    isFounder: true,
  },
  {
    id: "software-engineering-lead",
    name: "Software Engineering Practice",
    role: "Principal Architecture & Delivery",
    department: "Web, Mobile & Enterprise",
    bio: "Dedicated engineers crafting secure, well-tested TypeScript, Next.js, Node.js, and mobile applications engineered for long-term ownership.",
    image: "/images/team-engineering.jpg",
    imageAlt: "Studio portrait representing the Rupal Technologies software engineering practice leadership",
  },
  {
    id: "ai-automation-lead",
    name: "AI & Automation Practice",
    role: "Applied Intelligence Lead",
    department: "Workflow & Messaging Systems",
    bio: "Specialists turning repetitive manual operations into dependable automated pipelines, grounded AI assistants, and real-time messaging workflows.",
    image: "/images/team-ai.jpg",
    imageAlt: "Studio portrait representing the Rupal Technologies AI and automation practice leadership",
  },
  {
    id: "cloud-database-lead",
    name: "Cloud & Database Practice",
    role: "Infrastructure & Data Reliability",
    department: "PostgreSQL, DevSecOps & Scale",
    bio: "Architects safeguarding uptime, Row Level Security, disaster recovery drills, and reproducible cloud deployments across global edge networks.",
    image: "/images/team-cloud.jpg",
    imageAlt: "Studio portrait representing the Rupal Technologies cloud and database practice leadership",
  },
  {
    id: "digital-experience-lead",
    name: "Digital Experience Practice",
    role: "Product & UI/UX Direction",
    department: "Design Systems & Accessibility",
    bio: "Designers shaping crisp high-contrast interfaces, WCAG-accessible flows, and token-driven design systems that turn complexity into clarity.",
    image: "/images/team-design.jpg",
    imageAlt: "Studio portrait representing the Rupal Technologies digital experience and design leadership",
  },
];
