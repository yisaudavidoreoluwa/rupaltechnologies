export interface ServiceCapability {
  title: string;
  description: string;
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceItem {
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  tagline: string;
  shortSummary: string;
  heroHeadline: string;
  overview: string[];
  iconName:
    | "Code2"
    | "Cpu"
    | "Cloud"
    | "Palette"
    | "ShieldCheck"
    | "Database";
  image: string;
  imageAlt: string;
  capabilities: ServiceCapability[];
  deliverables: string[];
  techStack: string[];
  idealFor: string[];
  relatedCaseStudySlug: string;
  faqs: ServiceFaq[];
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
}

export const services: ServiceItem[] = [
  {
    slug: "software-engineering",
    index: "01",
    title: "Software Engineering",
    shortTitle: "Software",
    tagline: "Web, mobile & enterprise solutions.",
    shortSummary:
      "Custom web platforms, mobile applications, and resilient enterprise systems engineered for security, maintainability, and long-term scale.",
    heroHeadline:
      "Production-grade software engineered for reliability and growth.",
    overview: [
      "At Rupal Technologies Limited, we design and build software systems that carry real operational weight. Whether launching a customer-facing digital product or modernizing a mission-critical enterprise platform, our teams prioritize clean domain modeling, automated testing, and observable architecture from day one.",
      "Every codebase is built to be owned, extended, and scaled with confidence—combining modern frameworks, strict TypeScript discipline, well-documented APIs, and continuous delivery pipelines aligned with your goals.",
    ],
    iconName: "Code2",
    image: "/images/rupal-studio.jpg",
    imageAlt:
      "Rupal Technologies Limited software engineering studio with monochrome and crimson display architecture",
    capabilities: [
      {
        title: "Enterprise Web Platforms",
        description:
          "High-performance B2B portals, SaaS products, customer dashboards, and internal workflow suites built with Next.js, React, and modern server architectures.",
      },
      {
        title: "Cross-Platform & Native Mobile Apps",
        description:
          "Intuitive iOS and Android applications and PWAs engineered for offline resilience, biometric security, and responsive performance across variable network conditions.",
      },
      {
        title: "API & Systems Integration",
        description:
          "Secure REST and GraphQL API layers uniting payment gateways, identity providers, ERPs, banking rails, and third-party SaaS platforms.",
      },
      {
        title: "Legacy System Modernization",
        description:
          "Incremental refactoring that eliminates technical debt and unlocks feature velocity without halting business operations.",
      },
      {
        title: "Automated QA & Release Engineering",
        description:
          "End-to-end test suites, static analysis gates, CI/CD automation, and staged rollouts preventing regressions before production.",
      },
      {
        title: "Security-First Application Design",
        description:
          "WebAuthn Passkeys, role-based access control, OWASP-aligned hardening, audit logging, and data encryption built directly into the application layer.",
      },
    ],
    deliverables: [
      "Technical architecture specification & domain model",
      "Production web and/or mobile application build",
      "Documented REST/GraphQL API contracts",
      "Automated testing & quality gates",
      "CI/CD deployment pipelines & environment runbooks",
      "Post-launch handover & enablement",
    ],
    techStack: [
      "TypeScript",
      "Next.js",
      "React",
      "Node.js",
      "Python",
      "Supabase",
      "PostgreSQL",
      "Firebase",
      "Tailwind CSS",
      "Docker",
    ],
    idealFor: [
      "Growth-stage startups launching flagship digital products",
      "Financial services and regulated enterprises modernizing core portals",
      "Education, security, and retail operators automating workflows",
      "Partners seeking a dedicated engineering collaborator",
    ],
    relatedCaseStudySlug: "rupalbeta",
    faqs: [
      {
        question: "How do you approach a new custom software build?",
        answer:
          "We begin with a focused discovery conversation via WhatsApp or email to clarify business goals, integration boundaries, security requirements, and milestones. Delivery proceeds in transparent increments with live preview deployments.",
      },
      {
        question: "Do we retain full ownership of our custom project?",
        answer:
          "Yes. Under our project agreement, your organization retains full rights and ownership to the custom deliverables built specifically for your engagement.",
      },
      {
        question: "Can we collaborate on an existing product or private MVP?",
        answer:
          "Yes. We collaborate on greenfield builds, co-development partnerships, product rescues, and ongoing platform evolution.",
      },
    ],
    metaTitle: "Software Engineering Services — Web, Mobile & Enterprise",
    metaDescription:
      "Custom web applications, mobile apps, APIs, and enterprise software engineering by Rupal Technologies Limited. Secure, scalable systems built in Lagos for global growth.",
    keywords: [
      "custom software engineering Lagos",
      "enterprise web development Nigeria",
      "mobile app development company",
      "Next.js development agency",
    ],
  },
  {
    slug: "ai-and-automation",
    index: "02",
    title: "AI & Automation",
    shortTitle: "AI & Automation",
    tagline: "Smart solutions for greater efficiency.",
    shortSummary:
      "Multi-agent orchestration, document-ready AI SaaS, and intelligent workflow automation engineered to remove manual bottlenecks safely.",
    heroHeadline:
      "Practical AI and workflow automation built for measurable operations.",
    overview: [
      "Artificial intelligence delivers real value when grounded in clean data, reliable sandboxes, and clear business outcomes. Rupal ships practical AI products—from multi-agent SDLC orchestration to document-ready academic writing and automated messaging systems.",
      "Every automated workflow is designed with privacy boundaries, tenant isolation, human-in-the-loop controls, and transparent quality checks.",
    ],
    iconName: "Cpu",
    image: "/images/rupal-ai.jpg",
    imageAlt:
      "Sculpted obsidian and white 3D studio stage representing Rupal AI multi-agent orchestration",
    capabilities: [
      {
        title: "Multi-Agent AI Orchestration",
        description:
          "Coordinated agent teams with sandboxed execution environments, circuit breakers, and structured handoffs for complex workflows.",
      },
      {
        title: "Document & Research AI",
        description:
          "Grounded document Q&A, academic formatting engines, and structured data extraction pipelines tailored to real content workflows.",
      },
      {
        title: "Messaging & Workflow Automation",
        description:
          "Automated multi-device messaging bots, onboarding sequences, approvals, and event-driven cross-system orchestration.",
      },
      {
        title: "Predictive & Operational Intelligence",
        description:
          "Scoring engines, anomaly detection, and recommendation layers built cleanly on top of your live operational data.",
      },
      {
        title: "AI Guardrails & Tenant Isolation",
        description:
          "Strict access control, prompt safety, schema-validated responses, and monitoring ensuring trustworthy production behavior.",
      },
    ],
    deliverables: [
      "Automation opportunity assessment & architecture blueprint",
      "Data readiness & tenant privacy design",
      "Production AI / automation deployment",
      "Structured output validation & evaluation harness",
      "Operational dashboards & handover guide",
    ],
    techStack: [
      "TypeScript",
      "Python",
      "Gemini AI",
      "E2B Sandboxes",
      "Node.js",
      "Docker",
      "PostgreSQL",
      "Redis",
    ],
    idealFor: [
      "Organizations automating document, research, or support workflows",
      "Founders building AI-native SaaS platforms",
      "Teams deploying multi-device communication automation",
      "Enterprises prioritizing private, isolated AI infrastructure",
    ],
    relatedCaseStudySlug: "rupal-ai",
    faqs: [
      {
        question: "How do you keep proprietary data protected inside AI systems?",
        answer:
          "We design around tenant isolation, role-based access controls, sandboxed execution environments, and zero-leak retrieval boundaries so users access only authorized information.",
      },
      {
        question: "Can we test your existing AI products before collaborating?",
        answer:
          "Yes. Live deployments of Rupal AI and Rupal Scholar are accessible directly from our Projects page, or message us on WhatsApp for a guided walkthrough.",
      },
      {
        question: "Do we need an internal data science team to get started?",
        answer:
          "No. We handle architecture, integration, evaluation, and deployment—handing over clean systems your team can operate immediately.",
      },
    ],
    metaTitle: "AI & Workflow Automation Solutions for Enterprises",
    metaDescription:
      "Deploy multi-agent AI platforms, document-ready AI SaaS, and intelligent workflow automation with Rupal Technologies Limited.",
    keywords: [
      "AI automation company Nigeria",
      "multi-agent AI platform",
      "document AI SaaS development",
      "workflow automation Lagos",
    ],
  },
  {
    slug: "cloud-solutions",
    index: "03",
    title: "Cloud Solutions",
    shortTitle: "Cloud",
    tagline: "Scalable and secure infrastructure.",
    shortSummary:
      "Resilient cloud architecture, edge hosting, DevSecOps automation, and cost-disciplined deployments built for continuous availability.",
    heroHeadline:
      "Cloud infrastructure engineered for uptime, security, and cost discipline.",
    overview: [
      "Modern software is only as dependable as the infrastructure beneath it. Our Cloud Solutions practice designs, migrates, and hardens cloud and edge deployments that stay fast under real demand while keeping monthly costs predictable.",
      "From Vercel edge networks and Supabase cloud backends to containerized Docker services, we treat infrastructure as repeatable, observable engineering.",
    ],
    iconName: "Cloud",
    image: "/images/rupal-cloud.jpg",
    imageAlt:
      "Precision matte-black modular enterprise compute architecture on white stone with crimson optical line",
    capabilities: [
      {
        title: "Edge & Cloud Architecture",
        description:
          "Global CDN delivery, serverless functions, multi-AZ topology design, and low-latency routing tuned for African and global audiences.",
      },
      {
        title: "Cloud Migration & Containerization",
        description:
          "Smooth transitions into Dockerized runtimes, Supabase, Firebase, AWS, GCP, or Vercel with minimal operational friction.",
      },
      {
        title: "CI/CD & DevSecOps Pipelines",
        description:
          "Automated build checks, environment isolation, secret hygiene, and rapid preview deployments for every update.",
      },
      {
        title: "Observability & Reliability",
        description:
          "Structured logs, circuit breakers, uptime checks, and backup recovery drills keeping production systems predictable.",
      },
      {
        title: "Cloud Cost Optimization",
        description:
          "Lean hosting strategies, caching discipline, and smart resource sizing so infrastructure scales cleanly with revenue.",
      },
    ],
    deliverables: [
      "Target cloud & edge deployment architecture",
      "Container & CI/CD pipeline configuration",
      "Security, IAM & secret-management setup",
      "Backup & disaster-recovery documentation",
      "Observability & cost-control guardrails",
    ],
    techStack: [
      "Vercel",
      "Supabase",
      "Firebase",
      "Docker",
      "AWS",
      "Google Cloud",
      "Cloudflare",
      "GitHub Actions",
    ],
    idealFor: [
      "Teams moving from fragile single servers to modern edge/cloud hosting",
      "Products preparing for high-growth traffic and enterprise reviews",
      "Organizations seeking predictable, lean cloud bills",
      "Founders shipping fast multi-environment deployments",
    ],
    relatedCaseStudySlug: "corejoint",
    faqs: [
      {
        question: "Which cloud platforms do you deploy on?",
        answer:
          "We select the right platform for each workload—commonly Vercel, Supabase, Firebase, Cloudflare, AWS, Google Cloud, and Dockerized VPS environments.",
      },
      {
        question: "Can you optimize our current hosting costs?",
        answer:
          "Yes. We review compute usage, caching layers, database queries, and storage tiers to remove waste without degrading uptime.",
      },
      {
        question: "Do you set up preview environments for testing?",
        answer:
          "Every modern build we deliver includes isolated preview environments so stakeholders review changes live before production rollout.",
      },
    ],
    metaTitle: "Cloud Solutions, Edge Hosting & DevSecOps Architecture",
    metaDescription:
      "Scalable, secure cloud architecture, migrations, edge deployments, and cost optimization from Rupal Technologies Limited.",
    keywords: [
      "cloud solutions Lagos",
      "Vercel and Supabase deployment",
      "DevOps engineering Nigeria",
      "cloud infrastructure consulting",
    ],
  },
  {
    slug: "digital-experience",
    index: "04",
    title: "Digital Experience",
    shortTitle: "UI/UX Design",
    tagline: "Stunning UI/UX and product design.",
    shortSummary:
      "High-contrast editorial design, scalable design systems, and WCAG-accessible interfaces crafted for elegance, speed, and conversion.",
    heroHeadline:
      "Interfaces designed for executive clarity, accessibility, and effortless use.",
    overview: [
      "Software earns trust in the first second a user opens it. Our Digital Experience team combines information architecture, disciplined typography, and tactile visual craft to turn complex platforms into intuitive products.",
      "From monochrome-and-crimson brand identities to mobile-first financial apps and fast micro-products, we design interfaces that stay tightly synchronized with production code.",
    ],
    iconName: "Palette",
    image: "/images/rupal-hero.jpg",
    imageAlt:
      "Minimalist sunlit white and black executive desk showcasing crisp digital product design",
    capabilities: [
      {
        title: "Product UI/UX & Mobile-First Design",
        description:
          "Focused onboarding, crisp dashboards, social feeds, and high-trust checkout/transfer flows built for real mobile screens.",
      },
      {
        title: "Corporate & Flagship Websites",
        description:
          "High-contrast, SEO-engineered web experiences communicating institutional authority with instant perceived speed.",
      },
      {
        title: "Design Systems & Token Libraries",
        description:
          "Theme-adaptive Light/Dark tokens, sculpted shadow elevation, typography scales, and reusable accessible UI components.",
      },
      {
        title: "Accessibility & Responsive Craft",
        description:
          "WCAG 2.2 AA contrast verification, keyboard navigation, generous tap targets, and reduced-motion-safe choreography.",
      },
    ],
    deliverables: [
      "User flows & information architecture",
      "High-fidelity responsive UI screens (Light & Dark modes)",
      "Living design system & CSS token library",
      "Accessibility & interaction polish checklist",
    ],
    techStack: [
      "Tailwind CSS",
      "Design Tokens",
      "WCAG 2.2 AA",
      "Motion Choreography",
      "Responsive Systems",
      "Figma",
    ],
    idealFor: [
      "Brands elevating flagship web platforms and investor presence",
      "FinTech, EdTech, and SaaS teams demanding crisp mobile-first UX",
      "Businesses adopting dark/light design systems",
    ],
    relatedCaseStudySlug: "rupal-portfolio",
    faqs: [
      {
        question: "Do you design both corporate websites and product apps?",
        answer:
          "Yes—we craft marketing websites, financial apps, social platforms, AI workspaces, and high-speed micro-sites.",
      },
      {
        question: "Do you include Light & Dark theme systems?",
        answer:
          "Yes. Our modern UI architectures support seamless dual-theme color tokens with zero flash on page load.",
      },
    ],
    metaTitle: "Digital Experience & UI/UX Product Design Services",
    metaDescription:
      "Strategic UI/UX product design, high-contrast brand websites, accessible design systems, and dual-theme engineering by Rupal Technologies Limited.",
    keywords: [
      "UI UX design agency Lagos",
      "product design company Nigeria",
      "accessible web design",
      "design systems",
    ],
  },
  {
    slug: "tech-consulting",
    index: "05",
    title: "Tech Consulting",
    shortTitle: "Consulting",
    tagline: "Expert advice for digital transformation.",
    shortSummary:
      "Clear, vendor-neutral technical advisory covering product strategy, architecture reviews, MVP scoping, and collaboration readiness.",
    heroHeadline:
      "Clear technical judgment for high-stakes digital transformation.",
    overview: [
      "Technology investments succeed when strategy stays anchored to execution reality. Rupal brings direct founder-level architectural judgment to partners, investors, and founders making critical product and infrastructure decisions.",
      "We give honest assessments of trade-offs, security risks, and delivery horizons—free of vendor bias—so every initiative moves forward decisively.",
    ],
    iconName: "ShieldCheck",
    image: "/images/rupal-hq.jpg",
    imageAlt:
      "Luxury monochrome and crimson corporate headquarters facade representing executive technology advisory",
    capabilities: [
      {
        title: "Product Strategy & MVP Scoping",
        description:
          "Turning ambitious concepts into crisp, buildable specifications prioritized by user impact and speed to market.",
      },
      {
        title: "Architecture & Security Audits",
        description:
          "Independent assessments of performance bottlenecks, authentication hygiene, data isolation, and scalability ceilings.",
      },
      {
        title: "Technical Due Diligence",
        description:
          "Objective evaluation of software systems, deployment pipelines, and roadmap feasibility for investors and partners.",
      },
      {
        title: "Strategic Collaboration & Co-Building",
        description:
          "Aligning engineering, design, and business milestones for joint ventures and long-term platform partnerships.",
      },
    ],
    deliverables: [
      "Prioritized technical assessment & risk matrix",
      "Phased product & investment roadmap",
      "Target architecture & stack recommendations",
      "Execution milestones & launch checklist",
    ],
    techStack: [
      "System Architecture",
      "Security Hygiene",
      "NDPA Readiness",
      "MVP Roadmapping",
      "Technical Due Diligence",
    ],
    idealFor: [
      "Founders validating architecture before committing full capital",
      "Investors evaluating technology platforms and partnerships",
      "Organizations modernizing legacy workflows",
    ],
    relatedCaseStudySlug: "rupal-scholar",
    faqs: [
      {
        question: "How quickly can we schedule a consulting or investor call?",
        answer:
          "Reach out directly on WhatsApp (+234 703 145 2351) or email rupalinvestor@gmail.com to book a focused discussion quickly.",
      },
      {
        question: "Are you open to joint ventures and technical partnerships?",
        answer:
          "Yes. Rupal Technologies Limited welcomes product collaborations, enterprise implementations, and strategic investor conversations.",
      },
    ],
    metaTitle: "Technology Consulting & Strategic Advisory",
    metaDescription:
      "Vendor-neutral technology strategy, architecture reviews, technical due diligence, and partnership advisory from Rupal Technologies Limited.",
    keywords: [
      "tech consulting Lagos",
      "digital transformation Nigeria",
      "software architecture advisory",
      "technical due diligence",
    ],
  },
  {
    slug: "database-solutions",
    index: "06",
    title: "Database Solutions",
    shortTitle: "Databases",
    tagline: "Reliable data solutions for your business.",
    shortSummary:
      "High-integrity PostgreSQL, Supabase, and Firestore data modeling, Row Level Security (RLS), performance tuning, and safe schema evolution.",
    heroHeadline:
      "Data architectures built for integrity, speed, and zero-surprise recovery.",
    overview: [
      "Every dependable product rests on trustworthy data. Rupal designs transactional and realtime databases—enforcing Row Level Security (RLS), cryptographic auditability, tested security rules, and predictable query speed as datasets scale.",
      "From financial ledgers powering Rupal’s P2P workflows to IMEI registries in RupalShield and Firestore security rules in Rupal Link, data integrity comes first.",
    ],
    iconName: "Database",
    image: "/images/rupal-fintech.jpg",
    imageAlt:
      "Monochrome financial data interface resting on marble and slate with crimson status accents",
    capabilities: [
      {
        title: "Relational & Realtime Schema Design",
        description:
          "Clean normalized modeling, indexing strategies, and transactional RPCs across PostgreSQL, Supabase, and Firestore.",
      },
      {
        title: "Row Level Security & Access Control",
        description:
          "Strict tenant isolation, tested security rules, and policy-level enforcement protecting sensitive user and financial data.",
      },
      {
        title: "Query Optimization & Scaling",
        description:
          "Bottleneck diagnostics, composite indexing, connection pooling, and caching strategies keeping responses consistently fast.",
      },
      {
        title: "Safe Migrations & Recovery",
        description:
          "Versioned schema evolution, encrypted automated backups, and repeatable restoration planning.",
      },
    ],
    deliverables: [
      "Schema model & indexing strategy",
      "RLS / security rules policy suite",
      "Migration scripts & backup checklist",
      "Performance diagnostics & optimization report",
    ],
    techStack: [
      "PostgreSQL",
      "Supabase",
      "Firestore",
      "Row Level Security",
      "Redis",
      "SQL Optimization",
    ],
    idealFor: [
      "FinTech and registry apps requiring strict audit integrity",
      "Platforms experiencing slow queries as user records grow",
      "Teams hardening multi-tenant database security",
    ],
    relatedCaseStudySlug: "gadgetshield",
    faqs: [
      {
        question: "Do you enforce database security at the row level?",
        answer:
          "Yes. On PostgreSQL/Supabase builds we pair strict Row Level Security (RLS) with parameterized RPC routines, and on Firebase we write tested Firestore security rules.",
      },
      {
        question: "Can you optimize an existing database without a full rewrite?",
        answer:
          "In most cases, targeted indexing, query refactors, RLS cleanup, and caching resolve major bottlenecks cleanly without rewriting your frontend.",
      },
    ],
    metaTitle: "Database Solutions — Architecture, RLS & Optimization",
    metaDescription:
      "Reliable PostgreSQL, Supabase, and Firestore database architecture, Row Level Security, migrations, and performance tuning by Rupal Technologies Limited.",
    keywords: [
      "database solutions Lagos",
      "PostgreSQL Supabase consulting",
      "Row Level Security engineering",
      "database optimization Nigeria",
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return services.find((service) => service.slug === slug);
}

export function getRelatedServices(slugs: string[]): ServiceItem[] {
  return services.filter((service) => slugs.includes(service.slug));
}
