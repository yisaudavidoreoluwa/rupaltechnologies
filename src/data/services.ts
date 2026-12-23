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
      "At Rupal Technologies Limited, we design and build software systems that carry real operational weight. Whether launching a customer-facing digital product or modernizing a mission-critical enterprise platform, our engineering teams prioritize clean domain modeling, automated testing, and observable architecture from day one.",
      "Every codebase is built to be owned, extended, and scaled with confidence—combining modern frameworks, strict TypeScript discipline, well-documented APIs, and continuous delivery pipelines aligned with your internal teams.",
    ],
    iconName: "Code2",
    image: "/images/service-engineering.jpg",
    imageAlt:
      "Modern software engineering studio with ultrawide monitor displaying clean system architecture and code",
    capabilities: [
      {
        title: "Enterprise Web Platforms",
        description:
          "High-performance B2B portals, SaaS products, customer dashboards, and internal workflow suites built with Next.js, React, and modern server architectures.",
      },
      {
        title: "Cross-Platform & Native Mobile Apps",
        description:
          "Intuitive iOS and Android applications engineered for offline resilience, biometric security, and responsive performance across variable network conditions.",
      },
      {
        title: "API & Systems Integration",
        description:
          "Secure REST and GraphQL API layers uniting payment gateways, identity providers, ERPs, banking rails, and third-party SaaS platforms.",
      },
      {
        title: "Legacy System Modernization",
        description:
          "Incremental refactoring and strangler-fig migrations that eliminate technical debt and unlock feature velocity without halting business operations.",
      },
      {
        title: "Automated QA & Release Engineering",
        description:
          "End-to-end test suites, static analysis gates, CI/CD automation, and staged rollouts designed to prevent regressions before they reach production.",
      },
      {
        title: "Security-First Application Design",
        description:
          "Role-based access control, OWASP-aligned hardening, audit logging, and data encryption built directly into the application layer.",
      },
    ],
    deliverables: [
      "Technical architecture specification & domain model",
      "Production web and/or mobile application source code",
      "Documented REST/GraphQL API contracts (OpenAPI)",
      "Automated unit, integration & end-to-end test suites",
      "CI/CD deployment pipelines & environment runbooks",
      "Post-launch handover & engineering enablement",
    ],
    techStack: [
      "TypeScript",
      "Next.js",
      "React",
      "Node.js",
      "Python",
      "Go",
      "React Native",
      "Flutter",
      "PostgreSQL",
      "GraphQL",
      "Docker",
      "Playwright",
    ],
    idealFor: [
      "Growth-stage startups launching flagship digital products",
      "Financial services and regulated enterprises modernizing core portals",
      "Logistics, retail, and healthcare operators automating field workflows",
      "Organizations seeking a senior external engineering partner",
    ],
    relatedCaseStudySlug: "gadgetshield",
    faqs: [
      {
        question: "How do you approach a new custom software build?",
        answer:
          "We begin with a structured discovery and architecture sprint to clarify business workflows, integration boundaries, security requirements, and non-functional targets. Implementation then proceeds in transparent two-week delivery increments with working staging builds you can review continuously.",
      },
      {
        question: "Do we retain full ownership of the source code and IP?",
        answer:
          "Yes. Upon completion and agreed milestone settlement, your organization owns 100% of the custom source code, documentation, cloud configuration templates, and intellectual property produced during the engagement.",
      },
      {
        question: "Can Rupal work alongside our existing internal developers?",
        answer:
          "Yes. We frequently embed alongside in-house product managers, designers, and engineers—sharing pull requests, documentation, and sprint rituals so knowledge transfers continuously rather than creating vendor lock-in.",
      },
    ],
    metaTitle: "Software Engineering Services — Web, Mobile & Enterprise",
    metaDescription:
      "Custom web applications, mobile apps, APIs, and enterprise software engineering by Rupal Technologies Limited. Secure, scalable systems built in Lagos for global growth.",
    keywords: [
      "custom software engineering Lagos",
      "enterprise web development Nigeria",
      "mobile app development company",
      "API integration services",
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
      "Practical machine learning, intelligent document processing, and workflow automation engineered to remove manual bottlenecks safely.",
    heroHeadline:
      "Practical AI and workflow automation built for measurable operations.",
    overview: [
      "Artificial intelligence delivers real value only when grounded in clean data, reliable guardrails, and clear business outcomes. Rupal helps organizations move past hype by identifying high-leverage operational workflows where automation and applied AI reduce cycle time and human error.",
      "From intelligent document extraction and customer support copilots to event-driven back-office orchestration, we design systems with human-in-the-loop oversight, strict privacy boundaries, and transparent evaluation metrics.",
    ],
    iconName: "Cpu",
    image: "/images/service-ai-cloud.jpg",
    imageAlt:
      "Precision matte-black anodized aluminum compute hardware illuminated by a crisp crimson optical accent line",
    capabilities: [
      {
        title: "Intelligent Workflow Automation",
        description:
          "Automated approval routing, reconciliation flows, onboarding pipelines, and cross-system event triggers replacing repetitive spreadsheet work.",
      },
      {
        title: "Enterprise AI Copilots & RAG",
        description:
          "Grounded retrieval-augmented assistants connected securely to your internal policies, SOPs, product manuals, and operational knowledge bases.",
      },
      {
        title: "Document & Data Extraction",
        description:
          "Automated OCR and structured extraction pipelines for invoices, compliance forms, receipts, and logistics manifests with validation rules.",
      },
      {
        title: "Predictive Analytics & Forecasting",
        description:
          "Demand forecasting, anomaly detection, churn indicators, and operational routing intelligence built on your historical business data.",
      },
      {
        title: "AI Evaluation & Guardrails",
        description:
          "Prompt security, citation verification, latency and cost monitoring, and human escalation workflows that keep automated outputs trustworthy.",
      },
    ],
    deliverables: [
      "Automation opportunity assessment & ROI prioritization matrix",
      "Data readiness & privacy governance blueprint",
      "Working AI/automation pipeline deployed in your cloud environment",
      "Evaluation harness measuring accuracy, latency, and unit cost",
      "Human-in-the-loop review interface & monitoring dashboards",
    ],
    techStack: [
      "Python",
      "FastAPI",
      "OpenAI / Gemini APIs",
      "LangGraph",
      "pgvector",
      "Redis",
      "Temporal",
      "Airflow",
      "scikit-learn",
      "Webhook Orchestration",
    ],
    idealFor: [
      "Operations teams processing high volumes of documents or tickets",
      "Logistics and supply-chain businesses optimizing dispatch decisions",
      "Financial and compliance teams automating verification workflows",
      "Knowledge-heavy organizations unlocking internal documentation",
    ],
    relatedCaseStudySlug: "black-hat-md",
    faqs: [
      {
        question: "How do you keep our proprietary data private when using AI?",
        answer:
          "We architect solutions around strict tenant isolation, enterprise zero-retention API configurations or self-hosted models where required, encrypted vector indexes, and role-based access controls so users only retrieve data they are authorized to see.",
      },
      {
        question: "Do we need a large data science team before starting?",
        answer:
          "No. We start with pragmatic, high-impact workflows that leverage your existing databases and operational tools, pairing clear engineering runbooks with simple interfaces your team can operate confidently.",
      },
      {
        question: "How do you prevent unreliable or fabricated AI outputs?",
        answer:
          "Every generative workflow we ship uses grounded source citations, structured schema validation, automated regression evaluation datasets, and confidence thresholds that route edge cases to human reviewers.",
      },
    ],
    metaTitle: "AI & Workflow Automation Solutions for Enterprises",
    metaDescription:
      "Deploy practical AI copilots, document automation, RAG systems, and intelligent workflow orchestration with Rupal Technologies Limited. Secure, measurable automation.",
    keywords: [
      "AI automation company Nigeria",
      "business workflow automation Lagos",
      "enterprise RAG development",
      "document processing automation",
      "applied AI consulting",
    ],
  },
  {
    slug: "cloud-solutions",
    index: "03",
    title: "Cloud Solutions",
    shortTitle: "Cloud",
    tagline: "Scalable and secure infrastructure.",
    shortSummary:
      "Resilient cloud architecture, Kubernetes orchestration, DevSecOps automation, and cost-disciplined infrastructure across AWS, Azure, and GCP.",
    heroHeadline:
      "Cloud infrastructure engineered for uptime, security, and cost discipline.",
    overview: [
      "Modern software is only as dependable as the infrastructure beneath it. Our Cloud Solutions practice designs, migrates, and hardens cloud foundations that stay resilient under traffic spikes while maintaining clear visibility into every dollar spent.",
      "We treat infrastructure as versioned software—using reproducible IaC templates, zero-trust networking, automated backups, and full-stack observability so deployments remain calm, auditable, and repeatable.",
    ],
    iconName: "Cloud",
    image: "/images/service-ai-cloud.jpg",
    imageAlt:
      "Enterprise cloud compute architecture fins in matte black with refined crimson status illumination",
    capabilities: [
      {
        title: "Cloud Architecture & Well-Architected Reviews",
        description:
          "Multi-AZ and multi-region topology design covering fault tolerance, latency budgets, disaster recovery (RPO/RTO), and compliance alignment.",
      },
      {
        title: "Cloud Migration & Modernization",
        description:
          "Structured lift-and-shift, containerization, and serverless transitions from on-premise servers or fragile single-host setups.",
      },
      {
        title: "DevSecOps & CI/CD Pipelines",
        description:
          "Automated build, security scanning, infrastructure provisioning, and zero-downtime deployment pipelines using GitHub Actions and Terraform.",
      },
      {
        title: "Observability & Incident Readiness",
        description:
          "Centralized logging, distributed tracing, SLO alerting, and documented incident response playbooks that shrink mean time to recovery.",
      },
      {
        title: "FinOps & Cloud Cost Optimization",
        description:
          "Rightsizing, autoscaling guardrails, storage tiering, and reservation strategy that align infrastructure spend directly with business usage.",
      },
    ],
    deliverables: [
      "Target-state cloud architecture & network security diagrams",
      "Infrastructure as Code repository (Terraform / OpenTofu)",
      "Container & CI/CD pipeline templates with secret management",
      "Backup, failover & disaster recovery testing documentation",
      "Observability dashboards, alert rules & cost-control budgets",
    ],
    techStack: [
      "AWS",
      "Google Cloud",
      "Microsoft Azure",
      "Vercel",
      "Terraform",
      "Kubernetes",
      "Docker",
      "GitHub Actions",
      "Cloudflare",
      "OpenTelemetry",
      "Prometheus",
      "Grafana",
    ],
    idealFor: [
      "Organizations outgrowing single-server hosting or manual deployments",
      "Teams preparing for enterprise security reviews and traffic surges",
      "Companies seeking lower cloud bills without sacrificing reliability",
      "Distributed product teams needing standardized CI/CD foundations",
    ],
    relatedCaseStudySlug: "rupallib",
    faqs: [
      {
        question: "Which cloud providers do you support?",
        answer:
          "We are cloud-pragmatic and architect across AWS, Google Cloud Platform, Microsoft Azure, and modern edge platforms such as Vercel and Cloudflare—selecting the platform that best fits your compliance, regional latency, and budget constraints.",
      },
      {
        question: "Can you migrate our existing production system without downtime?",
        answer:
          "Yes. Using parallel staging environments, database replication, staged DNS cutovers, and rollback plans, we migrate production workloads incrementally with minimal or zero service interruption.",
      },
      {
        question: "Do you help control unpredictable cloud bills?",
        answer:
          "Every architecture we deliver includes tagging standards, budget anomaly alerts, autoscaling ceilings, and periodic rightsizing reviews so infrastructure spending stays predictable as demand grows.",
      },
    ],
    metaTitle: "Cloud Solutions, DevOps & Infrastructure Architecture",
    metaDescription:
      "Scalable, secure cloud architecture, migrations, DevSecOps automation, and cost optimization across AWS, Azure, and GCP from Rupal Technologies Limited.",
    keywords: [
      "cloud solutions Lagos",
      "cloud migration Nigeria",
      "DevOps engineering services",
      "AWS architecture consulting",
      "cloud cost optimization",
    ],
  },
  {
    slug: "digital-experience",
    index: "04",
    title: "Digital Experience",
    shortTitle: "UI/UX Design",
    tagline: "Stunning UI/UX and product design.",
    shortSummary:
      "Human-centered product design, scalable design systems, and WCAG-accessible interfaces crafted for clarity, elegance, and conversion.",
    heroHeadline:
      "Interfaces designed for executive clarity, accessibility, and effortless use.",
    overview: [
      "Software earns trust in the first second a user opens it. Our Digital Experience team combines UX research, information architecture, and refined visual craft to turn complex business workflows into calm, intuitive interfaces.",
      "Rather than handing over isolated mockups, we build living component libraries and token-driven design systems that stay tightly synchronized with production code—accelerating every future release while preserving brand authority.",
    ],
    iconName: "Palette",
    image: "/images/hero-workspace.jpg",
    imageAlt:
      "Minimalist sunlit architectural desk showcasing sleek dark-mode digital product dashboard on laptop",
    capabilities: [
      {
        title: "UX Research & Product Discovery",
        description:
          "Stakeholder alignment, user journey mapping, task-flow analysis, and rapid prototyping to validate product decisions before engineering begins.",
      },
      {
        title: "Enterprise UI & Web Design",
        description:
          "High-contrast, editorial web experiences and dense operational dashboards designed to make complex information immediately scannable.",
      },
      {
        title: "Design Systems & Token Libraries",
        description:
          "Modular Figma component libraries paired with accessible code tokens covering typography, spacing, color contrast, and interaction states.",
      },
      {
        title: "Accessibility & Inclusive Design",
        description:
          "WCAG 2.2 AA contrast verification, keyboard navigation architecture, focus state design, and screen-reader-friendly content hierarchy.",
      },
      {
        title: "Interactive Prototyping & Usability Audits",
        description:
          "Clickable prototypes for investor demos and user testing, alongside structured heuristic audits of existing digital products.",
      },
    ],
    deliverables: [
      "User flows, sitemaps & annotated wireframes",
      "High-fidelity responsive UI screens (desktop, tablet, mobile)",
      "Interactive Figma prototype for validation & alignment",
      "Documented Figma design system & UI token specification",
      "Engineering handoff notes & accessibility QA checklist",
    ],
    techStack: [
      "Figma",
      "Design Tokens",
      "Tailwind CSS",
      "Storybook",
      "WCAG 2.2 AA",
      "Motion Prototyping",
      "Information Architecture",
      "Usability Testing",
    ],
    idealFor: [
      "Companies rebranding or elevating flagship customer portals",
      "B2B SaaS teams turning complex workflows into intuitive experiences",
      "New ventures validating product direction through interactive prototypes",
      "Engineering organizations seeking a unified cross-product design system",
    ],
    relatedCaseStudySlug: "rupal-portfolio",
    faqs: [
      {
        question: "Do you design for both marketing websites and complex web apps?",
        answer:
          "Yes. We design high-converting corporate web platforms alongside data-rich SaaS dashboards, mobile applications, admin consoles, and patient or customer portals.",
      },
      {
        question: "How closely do designers work with engineers?",
        answer:
          "Designers and frontend engineers collaborate from wireframing through final visual QA. Component states, responsive breakpoints, accessibility semantics, and loading behaviors are defined together before handoff.",
      },
      {
        question: "Can you redesign an existing product without rebuilding everything?",
        answer:
          "Yes. We often execute progressive UX upgrades—starting with design tokens, navigation clarity, and highest-impact screens so your team delivers visible improvements quickly.",
      },
    ],
    metaTitle: "Digital Experience & UI/UX Product Design Services",
    metaDescription:
      "Strategic UX research, executive UI design, accessible design systems, and interactive prototyping by Rupal Technologies Limited.",
    keywords: [
      "UI UX design agency Lagos",
      "product design company Nigeria",
      "design systems engineering",
      "enterprise dashboard design",
      "accessible web design",
    ],
  },
  {
    slug: "tech-consulting",
    index: "05",
    title: "Tech Consulting",
    shortTitle: "Consulting",
    tagline: "Expert advice for digital transformation.",
    shortSummary:
      "Vendor-neutral advisory covering technology strategy, architecture audits, digital transformation roadmaps, and engineering leadership.",
    heroHeadline:
      "Clear technical judgment for high-stakes digital transformation.",
    overview: [
      "Technology investments fail when strategy drifts away from execution reality. Rupal's Tech Consulting practice brings senior architectural judgment directly to founders, CTOs, and executive teams navigating critical build-or-buy decisions, platform migrations, and organizational scale.",
      "We deliver crisp, evidence-based recommendations—free of vendor bias—so leadership teams can prioritize the highest-value initiatives, de-risk delivery, and build internal technical capability that lasts.",
    ],
    iconName: "ShieldCheck",
    image: "/images/hq-architecture.jpg",
    imageAlt:
      "Contemporary dark-glass and brushed-steel corporate headquarters representing executive technology advisory",
    capabilities: [
      {
        title: "Digital Transformation Roadmaps",
        description:
          "Phased modernization plans connecting executive KPIs, budget realities, operational readiness, and measurable technical milestones.",
      },
      {
        title: "Architecture & Codebase Audits",
        description:
          "Independent reviews of performance bottlenecks, security exposure, scalability limits, and maintainability risks across existing systems.",
      },
      {
        title: "Build-vs-Buy & Vendor Evaluation",
        description:
          "Structured total-cost-of-ownership assessments comparing custom engineering, SaaS platforms, and hybrid integration architectures.",
      },
      {
        title: "Technical Due Diligence",
        description:
          "Pre-investment and pre-acquisition assessments of software assets, engineering processes, cloud spend, and IP hygiene.",
      },
      {
        title: "Security & Compliance Readiness",
        description:
          "Practical gap assessments aligned with OWASP, ISO 27001 principles, and regional data protection obligations including NDPA.",
      },
    ],
    deliverables: [
      "Executive assessment report with prioritized risk matrix",
      "12–24 month phased transformation & investment roadmap",
      "Target enterprise architecture & integration recommendations",
      "Vendor/platform comparison scorecard with TCO modeling",
      "Engineering team structure & delivery governance recommendations",
    ],
    techStack: [
      "Enterprise Architecture",
      "TOGAF Principles",
      "Well-Architected Frameworks",
      "NDPA / GDPR Readiness",
      "OWASP ASVS",
      "Agile / DevOps Governance",
      "TCO Modeling",
    ],
    idealFor: [
      "Executive leaders planning major platform or ERP modernization",
      "Founders needing senior technical architecture guidance before hiring",
      "Enterprises recovering stalled or over-budget software initiatives",
      "Investors evaluating the technical foundation of software companies",
    ],
    relatedCaseStudySlug: "gadgetshield",
    faqs: [
      {
        question: "Is your consulting advice independent of specific software vendors?",
        answer:
          "Yes. We do not earn reseller commissions from cloud providers or SaaS vendors. Recommendations are driven solely by reliability, total cost of ownership, maintainability, and fit for your organization.",
      },
      {
        question: "How long does an architecture or transformation audit take?",
        answer:
          "Focused codebase or cloud audits typically run 2 to 4 weeks, concluding with a written executive briefing, prioritized remediation backlog, and live Q&A session with your leadership and engineering teams.",
      },
      {
        question: "Can Rupal execute the roadmap after consulting concludes?",
        answer:
          "If you choose to continue together, our engineering, cloud, and design teams can transition directly into delivery. You are equally free to execute the roadmap using your internal team or another partner.",
      },
    ],
    metaTitle: "Technology Consulting & Digital Transformation Advisory",
    metaDescription:
      "Vendor-neutral technology strategy, architecture audits, technical due diligence, and digital transformation roadmaps from Rupal Technologies Limited.",
    keywords: [
      "tech consulting Lagos",
      "digital transformation consulting Nigeria",
      "software architecture audit",
      "IT strategy advisory Africa",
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
      "High-integrity database design, performance tuning, zero-downtime migrations, backup resilience, and modern analytics foundations.",
    heroHeadline:
      "Data architectures built for integrity, speed, and zero-surprise recovery.",
    overview: [
      "Every critical business decision rests on trustworthy, responsive data. Rupal designs and hardens transactional and analytical data layers—ensuring queries stay fast as tables grow into hundreds of millions of rows and recovery objectives remain proven rather than assumed.",
      "Whether optimizing an overloaded PostgreSQL cluster, consolidating fragmented legacy databases, or standing up a clean reporting warehouse, we engineer data platforms with strict governance, observability, and repeatable automation.",
    ],
    iconName: "Database",
    image: "/images/case-fintech.jpg",
    imageAlt:
      "Matte-black laptop and phone displaying structured multi-currency enterprise financial data architecture",
    capabilities: [
      {
        title: "Relational & NoSQL Schema Architecture",
        description:
          "Normalized transactional modeling, partitioning strategies, and purposeful indexing across PostgreSQL, MySQL, SQL Server, and MongoDB.",
      },
      {
        title: "Performance Tuning & Query Optimization",
        description:
          "Execution-plan diagnostics, lock contention resolution, connection pooling, caching tiers, and read-replica scaling.",
      },
      {
        title: "Zero-Downtime Database Migrations",
        description:
          "Controlled schema evolution, cross-engine migrations, and dual-write validation preserving referential integrity under live traffic.",
      },
      {
        title: "High Availability & Disaster Recovery",
        description:
          "Point-in-time recovery (PITR), automated failover topologies, encrypted off-site backups, and scheduled restoration drills.",
      },
      {
        title: "Data Warehousing & BI Pipelines",
        description:
          "Reliable ETL/ELT pipelines consolidating operational systems into clean analytics models powering executive reporting and forecasting.",
      },
    ],
    deliverables: [
      "Entity-relationship diagrams & indexing strategy documentation",
      "Versioned migration scripts & rollback procedures",
      "Before-and-after query performance benchmark reports",
      "Automated backup, PITR & failover verification runbooks",
      "Data dictionary & access-control governance policy",
    ],
    techStack: [
      "PostgreSQL",
      "MySQL",
      "Microsoft SQL Server",
      "Redis",
      "MongoDB",
      "BigQuery",
      "ClickHouse",
      "dbt",
      "PgBouncer",
      "Prisma / Drizzle",
    ],
    idealFor: [
      "High-transaction platforms experiencing slow queries or locking issues",
      "Financial and commerce systems requiring strict ACID audit integrity",
      "Growing organizations uniting siloed spreadsheets and databases",
      "Teams hardening disaster recovery ahead of enterprise audits",
    ],
    relatedCaseStudySlug: "gadgetshield",
    faqs: [
      {
        question: "Can you fix slow production queries without rewriting our app?",
        answer:
          "Often, yes. Targeted indexing, query rewrites, connection pooling, materialized views, and caching tiers frequently eliminate the majority of latency bottlenecks without requiring a full application overhaul.",
      },
      {
        question: "How do you validate that our backups actually work?",
        answer:
          "An untested backup is not a recovery plan. We configure automated encrypted backups with point-in-time recovery and establish documented, repeatable restore drills into isolated environments to measure real recovery time.",
      },
      {
        question: "Which databases do you recommend for most new enterprise products?",
        answer:
          "PostgreSQL is our default foundation for most transactional workloads thanks to its ACID rigor, extensibility, JSONB support, and vector capabilities via pgvector—augmented with Redis, ClickHouse, or cloud warehouses where workload patterns warrant.",
      },
    ],
    metaTitle: "Database Solutions — Architecture, Tuning & Migrations",
    metaDescription:
      "Reliable PostgreSQL, SQL Server, MySQL, and analytics database architecture, query optimization, HA/DR, and zero-downtime migrations by Rupal Technologies Limited.",
    keywords: [
      "database solutions Lagos",
      "PostgreSQL consulting Nigeria",
      "database migration services",
      "query optimization specialists",
      "data warehouse engineering",
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return services.find((service) => service.slug === slug);
}

export function getRelatedServices(slugs: string[]): ServiceItem[] {
  return services.filter((service) => slugs.includes(service.slug));
}
