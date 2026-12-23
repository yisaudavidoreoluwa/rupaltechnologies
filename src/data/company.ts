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
    title: "Expert Development Team",
    description:
      "Multidisciplinary architects, engineers, cloud specialists, and product designers aligned around craft.",
  },
  {
    index: "03",
    title: "Timely Delivery",
    description:
      "Milestone-driven execution with transparent sprint demos, clear ownership, and proactive communication.",
  },
  {
    index: "04",
    title: "Client-Focused Approach",
    description:
      "Every technical decision traces directly back to business goals, user clarity, and total cost of ownership.",
  },
  {
    index: "05",
    title: "Scalable for Growth",
    description:
      "Modular codebases, cloud-native infrastructure, and sound database design ready for tomorrow's demand.",
  },
];

export const deliveryProcess: ProcessStep[] = [
  {
    step: "01",
    title: "Discover",
    subtitle: "Clarity before code",
    description:
      "We align stakeholders, map real workflows, evaluate existing systems, and define measurable success criteria before committing engineering cycles.",
    outputs: ["Scope & Risk Brief", "User Journey Map", "Technical Constraints"],
  },
  {
    step: "02",
    title: "Architect",
    subtitle: "Sound foundations",
    description:
      "Senior engineers and designers establish system boundaries, data schemas, security controls, and interactive UI prototypes for early validation.",
    outputs: ["System Architecture", "Design System Tokens", "Delivery Roadmap"],
  },
  {
    step: "03",
    title: "Engineer",
    subtitle: "Iterative craftsmanship",
    description:
      "Development progresses in crisp two-week increments with automated tests, code reviews, security checks, and live staging builds you can inspect.",
    outputs: ["Working Staging Builds", "Automated QA Suites", "CI/CD Pipelines"],
  },
  {
    step: "04",
    title: "Scale",
    subtitle: "Durable operations",
    description:
      "We orchestrate calm production launches, instrument observability and alerts, hand over clean documentation, and remain available as you grow.",
    outputs: ["Launch Runbooks", "Observability Dashboards", "Team Enablement"],
  },
];

export const priorityIndustries: IndustryItem[] = [
  {
    name: "FinTech & Financial Services",
    description:
      "Ledger-grade settlement platforms, customer onboarding portals, reconciliation automation, and secure API ecosystems.",
    iconName: "Landmark",
  },
  {
    name: "Enterprise & B2B Platforms",
    description:
      "Internal workflow suites, multi-tenant SaaS products, executive analytics dashboards, and legacy system modernization.",
    iconName: "Building2",
  },
  {
    name: "Logistics & Supply Chain",
    description:
      "Fleet telemetry portals, automated manifest processing, route exception workflows, and mobile field operations apps.",
    iconName: "Truck",
  },
  {
    name: "Healthcare & Digital Health",
    description:
      "Accessible patient portals, appointment and intake workflows, privacy-first record systems, and clinical dashboards.",
    iconName: "HeartPulse",
  },
  {
    name: "Commerce & Digital Retail",
    description:
      "Fast multi-channel storefronts, inventory synchronization engines, checkout integrations, and customer retention tools.",
    iconName: "ShoppingBag",
  },
  {
    name: "Growing SMEs & Ventures",
    description:
      "Flagship product launches, brand-elevating corporate platforms, and practical cloud and AI foundations built to scale.",
    iconName: "Layers",
  },
];

export const homeFaqs: FaqItem[] = [
  {
    question: "Where is Rupal Technologies Limited based, and do you work internationally?",
    answer:
      "Our Head Office is in Lagos, Nigeria, and we collaborate seamlessly with organizations across Africa, Europe, North America, and the Middle East using structured remote-first delivery, clear documentation, and overlapping working hours.",
  },
  {
    question: "How do we start a project or advisory engagement?",
    answer:
      "Submit an inquiry through our Partner With Us form, email info@rupaltechnologies.com, or call/message +234 703 145 2351. We respond within one business day to schedule a focused discovery conversation and outline recommended next steps.",
  },
  {
    question: "What engagement models do you offer?",
    answer:
      "Depending on your goals, we work through fixed-scope discovery & architecture sprints, milestone-based end-to-end product delivery, dedicated cross-functional engineering squads, or ongoing cloud, security, and technical advisory retainers.",
  },
  {
    question: "Who owns the code, designs, and cloud infrastructure?",
    answer:
      "You do. Every custom codebase, Figma design system, database schema, and Infrastructure-as-Code repository created under our agreement transfers cleanly to your organization with full documentation.",
  },
  {
    question: "Can you improve or rescue an existing software platform?",
    answer:
      "Yes. Many engagements begin with an independent codebase, performance, or cloud architecture audit—identifying quick stability wins alongside a practical modernization roadmap that keeps your business running.",
  },
];

export const engineeringPrinciples = [
  {
    title: "Clarity Over Complexity",
    description:
      "Simple, readable systems outlast clever abstractions. We choose technologies that teams can operate confidently years after launch.",
  },
  {
    title: "Security by Architecture",
    description:
      "Least-privilege access, encrypted transport, input validation, and auditable state changes are foundational—never bolted on at the end.",
  },
  {
    title: "Radical Honesty on Scope & Risk",
    description:
      "We surface trade-offs, technical constraints, and timeline realities early so executive stakeholders can make informed decisions.",
  },
  {
    title: "Zero Vendor Lock-In",
    description:
      "Clean documentation, standard tooling, and open handover practices ensure your internal teams always stay in command of your technology.",
  },
];

export const careerTracks: CareerTrack[] = [
  {
    id: "senior-fullstack-engineer",
    title: "Senior Full-Stack Engineer",
    discipline: "Software Engineering",
    location: "Lagos / Hybrid · Remote",
    summary:
      "Architect and deliver production web platforms and APIs using TypeScript, Next.js, Node.js, and PostgreSQL with strong automated testing discipline.",
    skills: ["TypeScript", "Next.js", "Node.js", "PostgreSQL", "System Design"],
  },
  {
    id: "ai-automation-engineer",
    title: "AI & Automation Engineer",
    discipline: "AI & Automation",
    location: "Lagos / Hybrid · Remote",
    summary:
      "Build grounded RAG workflows, document extraction pipelines, and reliable event-driven enterprise automations in Python.",
    skills: ["Python", "FastAPI", "LLM Orchestration", "pgvector", "Evaluation"],
  },
  {
    id: "cloud-devops-engineer",
    title: "Cloud & DevSecOps Engineer",
    discipline: "Cloud Solutions",
    location: "Lagos / Hybrid · Remote",
    summary:
      "Design Infrastructure-as-Code environments, CI/CD security gates, and observable multi-AZ deployments across AWS, GCP, or Azure.",
    skills: ["Terraform", "Docker", "AWS / GCP", "GitHub Actions", "Observability"],
  },
  {
    id: "product-ui-ux-designer",
    title: "Senior Product Designer (UI/UX)",
    discipline: "Digital Experience",
    location: "Lagos / Hybrid · Remote",
    summary:
      "Craft high-contrast enterprise interfaces, accessible design systems, and validated user journeys in close partnership with engineering.",
    skills: ["Figma", "Design Systems", "WCAG 2.2 AA", "Prototyping", "UX Research"],
  },
];
