export interface TeamMember {
  id: string;
  name: string;
  role: string;
  department: string;
  bio: string;
  image: string;
  imageAlt: string;
  isFounder?: boolean;
}

/**
 * Authentic leadership & practice divisions for Rupal Technologies Limited.
 * No fabricated placeholder employees — Yisau David Oreoluwa is the verified
 * Founder & CEO, paired with Rupal's four uniquely branded core divisions.
 */
export const teamMembers: TeamMember[] = [
  {
    id: "yisau-david-oreoluwa",
    name: "Yisau David Oreoluwa",
    role: "Founder & CEO",
    department: "Executive Leadership",
    bio: "Tactical problem solver, innovator, and entrepreneur focused on building technology that solves real problems with lasting impact.",
    image: "/images/team-founder.jpg",
    imageAlt:
      "Portrait of Yisau David Oreoluwa, Founder and CEO of Rupal Technologies Limited",
    isFounder: true,
  },
  {
    id: "division-software",
    name: "Product & Software Division",
    role: "Web, Mobile & Enterprise Platforms",
    department: "Core Engineering",
    bio: "Building flagship platforms including Rupal, RupalShield, Rupal Convene, and Kaylight Campus Hub with disciplined TypeScript, Next.js, and Supabase engineering.",
    image: "/images/rupal-studio.jpg",
    imageAlt:
      "Rupal Technologies Limited software engineering and product design studio",
  },
  {
    id: "division-ai",
    name: "Applied AI & Automation",
    role: "Multi-Agent & Document Systems",
    department: "Rupal AI Lab",
    bio: "Delivering practical AI products such as Rupal AI, Rupal Scholar, and automated multi-device messaging workflows engineered with strict isolation and guardrails.",
    image: "/images/rupal-ai.jpg",
    imageAlt:
      "Rupal Technologies Limited obsidian and crimson AI orchestration 3D studio stage",
  },
  {
    id: "division-cloud",
    name: "Cloud, Data & Security",
    role: "Infrastructure & Database Reliability",
    department: "Platform Foundations",
    bio: "Hardening PostgreSQL Row Level Security, WebAuthn Passkeys, cloud deployments, and scalable edge architectures keeping live platforms fast and protected.",
    image: "/images/rupal-cloud.jpg",
    imageAlt:
      "Rupal Technologies Limited precision matte-black enterprise compute architecture",
  },
  {
    id: "division-fintech",
    name: "Digital Experience & FinTech",
    role: "High-Contrast UI/UX & Payment Rails",
    department: "Product Craft",
    bio: "Crafting accessible, monochrome-and-crimson interfaces, P2P financial workflows, and frictionless mobile-first user journeys built for institutional trust.",
    image: "/images/rupal-fintech.jpg",
    imageAlt:
      "Rupal Technologies Limited mobile-first financial social network product display",
  },
];
