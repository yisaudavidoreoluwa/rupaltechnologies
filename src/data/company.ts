export interface BrandPillar {
  title: string;
  description: string;
  iconName: "Code2" | "Lightbulb" | "TrendingUp" | "Handshake";
}

export interface WhyChooseItem {
  index: string;
  title: string;
  description: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  subtitle: string;
  description: string;
  outputs: string[];
}

export interface IndustryItem {
  name: string;
  description: string;
  iconName:
    | "Landmark"
    | "Building2"
    | "Truck"
    | "HeartPulse"
    | "ShoppingBag"
    | "Layers";
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface CareerTrack {
  id: string;
  title: string;
  discipline: string;
  location: string;
  summary: string;
  skills: string[];
}

export const brandPillars: BrandPillar[] = [
  {
    title: "Technology",
    description: "Modern architectures built with precision and reliability.",
    iconName: "Code2",
  },
  {
    title: "Innovation",
    description: "Forward-looking solutions grounded in real operational needs.",
    iconName: "Lightbulb",
  },
  {
    title: "Growth",
    description: "Scalable platforms engineered to evolve with your ambition.",
    iconName: "TrendingUp",
  },
  {
    title: "Partnership",
    description: "Long-term collaboration, transparency, and shared outcomes.",
    iconName: "Handshake",
  },
];

export const whyChooseRupal: WhyChooseItem[] = [
  {
    index: "01",
    title: "Innovative & Reliable Solutions",
    description:
      "Clean, tested engineering that balances modern capability with rock-solid operational stability.",
  },
  {
    index: "02",
    title: "Proven Product Delivery",
    description:
      "Real shipped platforms spanning FinTech social networks, multi-agent AI, academic SaaS, security registries, and EdTech PWAs.",
  },
  {
    index: "03",
    title: "Timely Delivery",
    description:
      "Milestone-driven execution with live preview builds, clear ownership, and direct founder-level communication.",
  },
  {
    index: "04",
    title: "Collaboration-Focused Approach",
    description:
      "Structured for client builds, joint ventures, technical partnerships, and investor-ready product execution.",
  },
  {
    index: "05",
    title: "Scalable for Growth",
    description:
      "Modular codebases, cloud-native infrastructure, and hardened database security ready for tomorrow's demand.",
  },
];

export const deliveryProcess: ProcessStep[] = [
  {
    step: "01",
    title: "Discover",
    subtitle: "Clarity before code",
    description:
      "We align stakeholders directly on WhatsApp or email, map real workflows, and define measurable success criteria before committing engineering cycles.",
    outputs: ["Scope & Risk Brief", "User Journey Map", "Technical Constraints"],
  },
  {
    step: "02",
    title: "Architect",
    subtitle: "Sound foundations",
    description:
      "We establish system boundaries, database schemas, security policies (RLS/Auth), and crisp UI direction for early alignment.",
    outputs: ["System Architecture", "Design System Tokens", "Delivery Roadmap"],
  },
  {
    step: "03",
    title: "Engineer",
    subtitle: "Iterative craftsmanship",
    description:
      "Development progresses in focused increments with live preview links, security checks, and transparent milestone updates.",
    outputs: ["Live Preview Builds", "Automated QA Checks", "Deployment Pipelines"],
  },
  {
    step: "04",
    title: "Scale",
    subtitle: "Durable operations",
    description:
      "We launch cleanly to production, instrument reliability and alerts, and stay ready as your platform expands.",
    outputs: ["Production Launch", "Observability Setup", "Ongoing Collaboration"],
  },
];

export const priorityIndustries: IndustryItem[] = [
  {
    name: "FinTech & Financial Services",
    description:
      "Social-credit lending engines, in-feed P2P transfers, payment rails, WebAuthn security, and hardened financial ledgers.",
    iconName: "Landmark",
  },
  {
    name: "AI & Intelligent Automation",
    description:
      "Multi-agent orchestration workspaces, sandboxed execution engines, document-ready AI SaaS, and messaging automation.",
    iconName: "Layers",
  },
  {
    name: "Education & Campus Tech",
    description:
      "Academic research AI tools, educator social PWAs, study streak engagement, and unified digital campus hubs.",
    iconName: "Building2",
  },
  {
    name: "Security & Asset Verification",
    description:
      "Optical IMEI scanning, anti-theft device registries, cryptographic ownership deeds, and stealth safety protocols.",
    iconName: "Truck",
  },
  {
    name: "Commerce & Brand Platforms",
    description:
      "High-contrast corporate platforms, interactive portfolios, ultra-fast micro-sites, and edge-deployed storefronts.",
    iconName: "ShoppingBag",
  },
  {
    name: "Healthcare & Digital Services",
    description:
      "Accessible patient-friendly portals, privacy-first workflow apps, and dependable operational dashboards.",
    iconName: "HeartPulse",
  },
];

export const homeFaqs: FaqItem[] = [
  {
    question: "How do I start a project or collaboration with Rupal Technologies Limited?",
    answer:
      "Connect directly via WhatsApp (wa.me/+2347031452351), mobile (+234 703 145 2351), or email rupalinvestor@gmail.com. Share a short overview of your idea, timeline, or collaboration goal and we will respond directly with next steps.",
  },
  {
    question: "Are you open to partnerships, joint ventures, and investor conversations?",
    answer:
      "Yes. We welcome software implementation contracts, technical co-building partnerships, live private product demos, and strategic investor inquiries through rupalinvestor@gmail.com or WhatsApp.",
  },
  {
    question: "Why don't you list source code links alongside your projects?",
    answer:
      "To protect proprietary intellectual property, client confidentiality, and platform security, we showcase live deployment links and architectural summaries publicly while keeping source code private. Private platform walkthroughs are available on request.",
  },
  {
    question: "Where is Rupal Technologies Limited based, and do you work globally?",
    answer:
      "Headquartered in Lagos, Nigeria, we collaborate remotely and on-site with founders, businesses, and institutions across Africa, Europe, North America, and the Middle East.",
  },
  {
    question: "Who owns custom software built under a client engagement?",
    answer:
      "Under executed project agreements, clients retain full ownership of the custom deliverables created specifically for their organization.",
  },
];

export const engineeringPrinciples = [
  {
    title: "Clarity Over Complexity",
    description:
      "Simple, readable systems outlast clever abstractions. We choose technologies teams can operate confidently years after launch.",
  },
  {
    title: "Security by Architecture",
    description:
      "Passkeys, Row Level Security, tenant isolation, and auditable state changes are foundational—never bolted on at the end.",
  },
  {
    title: "Radical Honesty on Scope & Risk",
    description:
      "We surface trade-offs, technical constraints, and timeline realities early so stakeholders make decisive, informed choices.",
  },
  {
    title: "Built for Real Impact",
    description:
      "We build not just for attention, but to solve tangible operational problems cleanly across web, mobile, and AI.",
  },
];

export const careerTracks: CareerTrack[] = [
  {
    id: "senior-fullstack-engineer",
    title: "Senior Full-Stack Engineer",
    discipline: "Software Engineering",
    location: "Lagos / Hybrid · Remote",
    summary:
      "Architect and deliver production web platforms and APIs using TypeScript, Next.js, Node.js, and Supabase PostgreSQL.",
    skills: ["TypeScript", "Next.js", "Node.js", "Supabase", "System Design"],
  },
  {
    id: "ai-automation-engineer",
    title: "AI & Automation Engineer",
    discipline: "AI & Automation",
    location: "Lagos / Hybrid · Remote",
    summary:
      "Build multi-agent orchestration pipelines, document-ready AI SaaS, and reliable messaging automations.",
    skills: ["TypeScript", "Python", "Gemini AI", "Sandboxes", "Evaluation"],
  },
  {
    id: "cloud-database-engineer",
    title: "Cloud & Database Engineer",
    discipline: "Cloud & Data",
    location: "Lagos / Hybrid · Remote",
    summary:
      "Harden PostgreSQL Row Level Security, Firestore rules, edge deployments, and observable cloud infrastructure.",
    skills: ["PostgreSQL", "RLS", "Vercel", "Docker", "Firebase"],
  },
  {
    id: "product-ui-ux-designer",
    title: "Product Designer (UI/UX)",
    discipline: "Digital Experience",
    location: "Lagos / Hybrid · Remote",
    summary:
      "Craft high-contrast monochrome-and-crimson interfaces, accessible design systems, and crisp mobile-first journeys.",
    skills: ["UI/UX", "Design Systems", "WCAG 2.2 AA", "Dark/Light Tokens"],
  },
];
