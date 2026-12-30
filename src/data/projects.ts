export interface ProjectOutcome {
  label: string;
  value: string;
  detail: string;
}

export interface ProjectItem {
  slug: string;
  repoName: string;
  index: string;
  title: string;
  clientCategory: string;
  statusLabel: string;
  visibility: "Private" | "Public";
  industry: string;
  services: string[];
  image: string;
  imageAlt: string;
  summary: string;
  challenge: string;
  solution: string;
  architectureHighlights: string[];
  outcomes: ProjectOutcome[];
  techStack: string[];
  language: string;
  /** Only live deployment URLs are exposed publicly — source code URLs are intentionally omitted. */
  liveUrl?: string;
  updatedAt: string;
  featured: boolean;
}

/**
 * Complete portfolio of Rupal Technologies Limited's private and public
 * implementations (live site links ONLY — source code links are never displayed).
 *
 * When GITHUB_TOKEN is configured on Vercel, src/lib/github.ts automatically
 * syncs live `homepage` URLs, languages, and any newly added private/public repos.
 */
export const curatedProjects: ProjectItem[] = [
  {
    slug: "rupalbeta",
    repoName: "rupalbeta",
    index: "01",
    title: "Rupal",
    clientCategory: "The Financial Social Network for Nigeria",
    statusLabel: "Private · Flagship",
    visibility: "Private",
    industry: "FinTech & Social",
    services: ["software-engineering", "database-solutions", "digital-experience"],
    image: "/images/rupal-fintech.jpg",
    imageAlt:
      "Rupal mobile-first monochrome financial social network and instant P2P transfer interface with crimson accents",
    summary:
      "A category-defining mobile-first application merging high-fidelity social engagement with a micro-credit engine, instant P2P transfers, local bank transfers, and gamified banking.",
    challenge:
      "Everyday Nigerians juggle disconnected messaging apps, social feeds, and rigid banking portals—making trust-based lending, quick peer transfers, and community financial participation slow and fragmented.",
    solution:
      "Built on Next.js 15+ (App Router), Supabase (PostgreSQL, Auth, Storage, Realtime), Paystack, and Cloudinary media storage, Rupal introduces a proprietary Social Credit Trust Score, WebAuthn Passkeys, Row Level Security (RLS), 4-digit transaction PINs, in-feed transfers, and interactive messaging with financial triggers.",
    architectureHighlights: [
      "Social Credit (Trust Score) engine powering trust-based micro-credit eligibility and automated repayments",
      "In-feed P2P transfers, local bank transfer rails, and interactive messaging with embedded financial actions",
      "Hardened authentication with WebAuthn Passkeys, Supabase Row Level Security (RLS), and 4-digit transaction PINs",
      "Custom monochrome design system with daily tasks, streak gamification, and real-time community feeds",
    ],
    outcomes: [
      {
        label: "Access",
        value: "Live Production",
        detail: "417+ verified deployments with active production builds",
      },
      {
        label: "Security",
        value: "Passkeys + RLS",
        detail: "WebAuthn biometric security paired with transaction PINs",
      },
      {
        label: "Core Stack",
        value: "Next.js 15 + Supabase",
        detail: "Realtime Postgres, Paystack rails & Cloudinary media",
      },
    ],
    techStack: [
      "Next.js 15+",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "Paystack",
      "WebAuthn",
      "Tailwind CSS",
    ],
    language: "TypeScript",
    liveUrl: "https://rupalbetav1-six.vercel.app",
    updatedAt: "2026-09-30",
    featured: true,
  },
  {
    slug: "rupal-ai",
    repoName: "Rupal-Ai",
    index: "02",
    title: "Rupal AI",
    clientCategory: "Autonomous Multi-Agent SDLC & 3D Studio Platform",
    statusLabel: "Private · AI Flagship",
    visibility: "Private",
    industry: "AI & Automation",
    services: ["ai-and-automation", "software-engineering", "cloud-solutions"],
    image: "/images/rupal-ai.jpg",
    imageAlt:
      "Minimalist obsidian and white 3D studio stage representing Rupal AI multi-agent orchestration with crimson light vectors",
    summary:
      "An enterprise AI orchestration workspace uniting Tri-AI 9-team collaboration, an autonomous SDLC engine with E2B sandbox isolation, a 3D Studio Stage, and intelligent Document & File Q&A.",
    challenge:
      "Modern product teams waste hours coordinating fragmented AI prompts, unsecured execution environments, and disconnected document analysis across separate web and mobile tools.",
    solution:
      "Engineered as a full-stack multi-tenant architecture spanning client, mobile, server, and isolated API layers—complete with multi-user auth, tenant isolation, circuit breakers, real-time monitoring, and sandboxed autonomous execution.",
    architectureHighlights: [
      "Tri-AI 9-team orchestration workflow coordinating specialized planning, engineering, and verification agents",
      "Autonomous SDLC engine running securely inside isolated E2B execution sandboxes",
      "Integrated 3D Studio Stage and grounded Document & File Q&A experience across web and mobile",
      "Multi-user authentication, strict tenant isolation, circuit breakers, and built-in monitoring layers",
    ],
    outcomes: [
      {
        label: "Architecture",
        value: "Multi-Tenant",
        detail: "Isolated execution sandboxes with circuit-breaker resilience",
      },
      {
        label: "Surface",
        value: "Web + Mobile",
        detail: "Unified client, mobile, API, and orchestration server layers",
      },
      {
        label: "Status",
        value: "Live Platform",
        detail: "Deployed live for interactive evaluation and collaboration",
      },
    ],
    techStack: [
      "TypeScript",
      "Node.js",
      "AI Orchestration",
      "E2B Sandboxes",
      "3D Studio",
      "Multi-Tenant Auth",
    ],
    language: "TypeScript",
    liveUrl: "https://rupal-ai.vercel.app",
    updatedAt: "2026-12-23",
    featured: true,
  },
  {
    slug: "rupal-scholar",
    repoName: "Rupal-Scholar",
    index: "03",
    title: "Rupal Scholar",
    clientCategory: "Document-Ready AI for Academic Research & Writing",
    statusLabel: "Private · EdTech AI",
    visibility: "Private",
    industry: "EdTech & AI",
    services: ["ai-and-automation", "digital-experience", "software-engineering"],
    image: "/images/rupal-scholar.jpg",
    imageAlt:
      "Sleek matte-black laptop and tablet displaying Rupal Scholar document-ready academic AI layouts with crimson accents",
    summary:
      "A SaaS platform transforming research briefs and study workflows into structured, document-ready academic outputs with disciplined typography and API-backed intelligence.",
    challenge:
      "Students, researchers, and academic teams struggle to turn raw notes and references into properly structured, publication-ready documents using generic chat interfaces.",
    solution:
      "Built as a dedicated document-ready SaaS application with structured server-side API response parsing, bespoke editorial typography, cloud asset handling, and streamlined academic output formatting.",
    architectureHighlights: [
      "Document-ready AI generation pipeline tuned for structured academic papers, briefs, and citations",
      "Resilient server-side API response parsing delivering clean, predictable output formatting",
      "Editorial typography system designed for long-form reading and export clarity",
      "Deployed globally on Vercel for fast, distraction-free academic sessions",
    ],
    outcomes: [
      {
        label: "Category",
        value: "Academic SaaS",
        detail: "Purpose-built for structured, document-ready scholarly work",
      },
      {
        label: "Focus",
        value: "Export Clarity",
        detail: "Clean formatting and refined academic typography",
      },
      {
        label: "Status",
        value: "Live Platform",
        detail: "Publicly reachable live web deployment on Vercel",
      },
    ],
    techStack: ["TypeScript", "React", "Node.js", "AI Document API", "Tailwind CSS"],
    language: "TypeScript",
    liveUrl: "https://rupal-scholar.vercel.app",
    updatedAt: "2026-12-16",
    featured: true,
  },
  {
    slug: "gadgetshield",
    repoName: "Gadgetshield",
    index: "04",
    title: "RupalShield (GadgetShield)",
    clientCategory: "Anti-Theft Gadget Registry & Verification Platform",
    statusLabel: "Live · Security",
    visibility: "Public",
    industry: "Security & Retail",
    services: ["software-engineering", "database-solutions"],
    image: "/images/rupal-shield.jpg",
    imageAlt:
      "Matte-black smartphone and laptop showing the RupalShield optical IMEI scanner and device verification dashboard in monochrome and crimson",
    summary:
      "An anti-theft gadget registry and real-time IMEI verification platform for electronics repair hubs and device owners, featuring a stealth safety protocol and cryptographic ownership deeds.",
    challenge:
      "Electronics repair technicians and second-hand buyers face serious physical and legal risks when unknowingly handling stolen smartphones or laptops. Loud counter alarms endanger staff, while paper receipts are easily forged.",
    solution:
      "Built on Next.js 15, TypeScript, Tailwind CSS, and Supabase PostgreSQL with Row Level Security (RLS), RupalShield pairs HTML5 camera barcode scanning with 15-digit Luhn (Mod 10) IMEI validation, a neutral stealth safety protocol with silent telemetry, cryptographic Digital Ownership Deeds, and printable Police Clearance Dockets.",
    architectureHighlights: [
      "HTML5 camera scanning via BarcodeDetector API paired with a 15-digit Luhn (Mod 10) IMEI validator",
      "Stealth Safety Protocol showing a neutral diagnostic screen with silent telemetry and Clean Hands Exoneration tokens",
      "Supabase PostgreSQL backend hardened with Row Level Security (RLS) and server-side RPCs",
      "Cryptographic Digital Ownership Deeds with one-tap Report Stolen toggles generating printable Police Clearance Dockets",
    ],
    outcomes: [
      {
        label: "Data Security",
        value: "Postgres RLS",
        detail: "Row-level access isolation and RPC enforcement in Supabase",
      },
      {
        label: "Optical Check",
        value: "Luhn + Camera",
        detail: "Real-time hardware IMEI scanning with algorithmic checks",
      },
      {
        label: "Status",
        value: "Live Platform",
        detail: "Production Next.js 15 deployment ready for repair hubs",
      },
    ],
    techStack: [
      "Next.js 15",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "PostgreSQL",
      "BarcodeDetector API",
    ],
    language: "TypeScript",
    liveUrl: "https://gadgetshield.vercel.app",
    updatedAt: "2026-09-23",
    featured: true,
  },
  {
    slug: "rupal-link",
    repoName: "Rupal-Link",
    index: "05",
    title: "Rupal Link",
    clientCategory: "AI-Powered Social Network for Educators & Learners",
    statusLabel: "Private · EdTech PWA",
    visibility: "Private",
    industry: "EdTech & Community",
    services: ["software-engineering", "ai-and-automation", "digital-experience"],
    image: "/images/rupal-scholar.jpg",
    imageAlt:
      "Refined monochrome editorial workspace representing the Rupal Link social learning platform for educators",
    summary:
      "An installable Progressive Web App (PWA) connecting educators and learners through curated feeds, story navigation, post previews, daily study streaks, and Gemini AI assistance.",
    challenge:
      "General-purpose social platforms drown educational discussions in distractions and lack structured tools for daily learning continuity and educator collaboration.",
    solution:
      "Engineered as a Firebase-backed PWA with strict, unit-tested Firestore security rules, Gemini AI integration, smooth story/feed navigation, rich post previews, and daily study streak mechanics.",
    architectureHighlights: [
      "Installable Progressive Web App (PWA) built for fast mobile access across campus networks",
      "Strict Firestore security rules accompanied by automated rule test coverage",
      "Gemini AI integration assisting educators and learners directly inside the platform",
      "Daily study streaks, story & feed navigation, and crisp post preview flows",
    ],
    outcomes: [
      {
        label: "Platform",
        value: "PWA + AI",
        detail: "Firebase realtime backend paired with Gemini AI",
      },
      {
        label: "Security",
        value: "Tested Rules",
        detail: "Automated Firestore rules test suite in repository",
      },
      {
        label: "Access",
        value: "Private Build",
        detail: "Request a guided walkthrough via WhatsApp or email",
      },
    ],
    techStack: ["TypeScript", "Firebase", "Firestore Rules", "Gemini AI", "PWA"],
    language: "TypeScript",
    updatedAt: "2026-12-16",
    featured: false,
  },
  {
    slug: "rupalconvene",
    repoName: "rupalconvene",
    index: "06",
    title: "Rupal Convene",
    clientCategory: "Enterprise Conference & Collaborative Workspace",
    statusLabel: "Private · Live Platform",
    visibility: "Private",
    industry: "Community & Events",
    services: ["software-engineering", "digital-experience", "cloud-solutions"],
    image: "/images/rupal-studio.jpg",
    imageAlt:
      "Minimalist modern software studio showcasing the Rupal Convene enterprise conferencing platform",
    summary:
      "An enterprise-grade conference and collaborative workspace platform purpose-built for the synergy between technical engineering teams and strategic business partners / investors.",
    challenge:
      "High-stakes technical and investor collaborations often fragment across video links, scattered notes, and disconnected storage tools that slow down decision-making.",
    solution:
      "Engineered privately with Next.js, TypeScript, WebRTC conferencing, Supabase DB & Auth, Cloudinary media storage, and built-in live speech transcription—with strict participant deduplication across database and WebRTC presence.",
    architectureHighlights: [
      "WebRTC conferencing engine with strict participant deduplication across database and real-time presence",
      "Built-in live speech transcription capturing technical and strategic sessions accurately",
      "Supabase database & authentication paired with Cloudinary uploads and dedicated room APIs",
      "Production-ready Vercel deployment engineered for seamless executive and engineering collaboration",
    ],
    outcomes: [
      {
        label: "Availability",
        value: "Live Production",
        detail: "46 verified deployments running live on Vercel",
      },
      {
        label: "Conferencing",
        value: "WebRTC + Voice",
        detail: "Deduplicated presence with integrated speech transcription",
      },
      {
        label: "Focus",
        value: "Teams & Investors",
        detail: "Purpose-built for technical and strategic partner sessions",
      },
    ],
    techStack: [
      "Next.js",
      "TypeScript",
      "WebRTC",
      "Supabase",
      "Cloudinary",
      "Speech Transcription",
    ],
    language: "TypeScript",
    liveUrl: "https://rupalconvene.vercel.app",
    updatedAt: "2026-10-30",
    featured: true,
  },
  {
    slug: "kaylight-campus-hub",
    repoName: "Kaylight-Campus-Hub",
    index: "07",
    title: "Kaylight Campus Hub",
    clientCategory: "Federal Polytechnic Ile-Oluji Student Campus Hub",
    statusLabel: "Private · Live PWA",
    visibility: "Private",
    industry: "EdTech & Operations",
    services: ["software-engineering", "database-solutions", "digital-experience"],
    image: "/images/rupal-studio.jpg",
    imageAlt:
      "Clean daylight engineering studio representing the Kaylight Campus Hub Progressive Web App",
    summary:
      "A production-ready Progressive Web App built for students at the Federal Polytechnic Ile-Oluji, featuring the Academic Vault marketplace for verified past questions and mobile-first campus utilities.",
    challenge:
      "Campus communities often rely on scattered group chats and printed notices, making verified past questions, timely updates, and student resources hard to discover reliably.",
    solution:
      "Architected privately as a fast Next.js and Supabase Progressive Web App with a clean mobile-optimized 2×2 card grid, WhatsApp integration, and the Academic Vault marketplace for verified study materials.",
    architectureHighlights: [
      "Academic Vault marketplace providing verified past questions for students",
      "Supabase backend & authentication with publishable key support and clean schema separation",
      "Mobile-optimized 2×2 grid card layout tuned for fast campus smartphone access",
      "Integrated WhatsApp support routing connecting students effortlessly",
    ],
    outcomes: [
      {
        label: "Availability",
        value: "Live PWA",
        detail: "Production deployment live on Vercel",
      },
      {
        label: "Marketplace",
        value: "Academic Vault",
        detail: "Verified past questions organized for easy student access",
      },
      {
        label: "UX",
        value: "Mobile-First",
        detail: "2×2 responsive grid designed for smartphone speed",
      },
    ],
    techStack: ["Next.js", "TypeScript", "Supabase", "PWA", "Tailwind CSS"],
    language: "TypeScript",
    liveUrl: "https://kaylight-campus-hub.vercel.app",
    updatedAt: "2026-11-30",
    featured: true,
  },
  {
    slug: "corejoint",
    repoName: "corejoint",
    index: "08",
    title: "CoreJoint",
    clientCategory: "Social Platform for Tech Founders & Investors",
    statusLabel: "Live · Founder Network",
    visibility: "Public",
    industry: "Founders & Investors",
    services: ["software-engineering", "tech-consulting", "cloud-solutions"],
    image: "/images/rupal-cloud.jpg",
    imageAlt:
      "Precision matte-black modular enterprise compute architecture on white stone representing CoreJoint",
    summary:
      "A social network connecting tech founders and investors directly, powered by modularized client and server AI logic and real-time Firestore feed synchronization.",
    challenge:
      "Tech founders and startup investors lack a focused, signal-rich social network built specifically around real-time discovery, founder updates, and trusted direct connections.",
    solution:
      "Engineered on TypeScript, Node.js, Firebase Auth, and Firestore with modularized client & server AI logic for scalability, strict Firestore security rules, and rapid 5-second background feed sync.",
    architectureHighlights: [
      "Real-time Firestore social feed accelerated with 5-second background sync intervals",
      "Modularized client and server AI logic structured for clean scalability",
      "Firebase authentication with hardened Firestore security rules and clear error handling",
      "Configured Node runtime deployed live on Vercel for founder and investor access",
    ],
    outcomes: [
      {
        label: "Availability",
        value: "Live Platform",
        detail: "Active public web app deployed on Vercel",
      },
      {
        label: "Realtime Sync",
        value: "5s Intervals",
        detail: "Fast background feed updates powered by Firestore",
      },
      {
        label: "Audience",
        value: "Founders & Investors",
        detail: "Purpose-built startup networking and discovery",
      },
    ],
    techStack: [
      "TypeScript",
      "Node.js",
      "Firebase",
      "Firestore",
      "AI Logic",
      "Vercel",
    ],
    language: "TypeScript",
    liveUrl: "https://corejoint-two.vercel.app",
    updatedAt: "2026-12-30",
    featured: true,
  },
  {
    slug: "rupal-portfolio",
    repoName: "rupal-portfolio",
    index: "09",
    title: "Rupal Portfolio",
    clientCategory: "Interactive Digital Engineering Showcase",
    statusLabel: "Live · Web Platform",
    visibility: "Public",
    industry: "Digital Experience",
    services: ["digital-experience", "software-engineering"],
    image: "/images/rupal-hero.jpg",
    imageAlt:
      "Sunlit minimalist white and matte-black executive desk showcasing Rupal web portfolio engineering",
    summary:
      "A bespoke interactive portfolio experience presenting Rupal’s product craft, visual direction, and responsive frontend engineering deployed on Vercel.",
    challenge:
      "Presenting a sharp, memorable technology identity demands fast load speed, cohesive typography, and smooth interactive storytelling across every viewport.",
    solution:
      "Engineered using lightweight JavaScript, semantic HTML5, and responsive CSS deployed globally via Vercel’s edge CDN for instant global access.",
    architectureHighlights: [
      "Clean semantic HTML5 and modular CSS tuned for minimal payload overhead",
      "Responsive layout scaling smoothly across mobile, tablet, and desktop",
      "Global edge delivery hosted on Vercel infrastructure",
    ],
    outcomes: [
      {
        label: "Performance",
        value: "Edge-Hosted",
        detail: "Instant global delivery via Vercel CDN caching",
      },
      {
        label: "Architecture",
        value: "Zero-Bloat",
        detail: "Pure JavaScript, HTML5, and responsive CSS craft",
      },
      {
        label: "Status",
        value: "Live Platform",
        detail: "Publicly accessible interactive portfolio site",
      },
    ],
    techStack: ["JavaScript", "HTML5", "CSS3", "Vercel"],
    language: "JavaScript",
    liveUrl: "https://rupal-portfolio-ten.vercel.app",
    updatedAt: "2026-07-12",
    featured: false,
  },
  {
    slug: "rupallib",
    repoName: "rupallib",
    index: "10",
    title: "RupalLib",
    clientCategory: "Custom High-Speed Brand Link Hub",
    statusLabel: "Live · Micro-Product",
    visibility: "Public",
    industry: "Digital Experience",
    services: ["digital-experience", "cloud-solutions"],
    image: "/images/rupal-studio.jpg",
    imageAlt:
      "Minimalist modern software design studio showcasing clean high-speed web layout craft",
    summary:
      "A custom, ultra-lightweight link-in-bio web hub built for instant load speed, complete brand ownership, and effortless routing on Vercel.",
    challenge:
      "Third-party link-in-bio platforms add bloated scripts, tracking clutter, and generic styling that weaken a technology company’s brand authority.",
    solution:
      "Designed and deployed as a pure HTML5 and CSS3 micro-platform owned outright on Vercel—delivering near-instant mobile first paint.",
    architectureHighlights: [
      "Zero-JavaScript-overhead static markup ensuring near-instant mobile rendering",
      "Brand-owned styling free from third-party platform branding or ads",
      "Mobile-first vertical hierarchy with generous touch targets",
    ],
    outcomes: [
      {
        label: "Footprint",
        value: "Ultra-Light",
        detail: "Pure HTML & CSS with zero heavy runtime bundles",
      },
      {
        label: "Ownership",
        value: "100% Custom",
        detail: "Full design, markup, and brand control",
      },
      {
        label: "Status",
        value: "Live Platform",
        detail: "Instant global edge delivery on Vercel",
      },
    ],
    techStack: ["HTML5", "CSS3", "Vercel"],
    language: "HTML",
    liveUrl: "https://rupallib.vercel.app",
    updatedAt: "2026-07-28",
    featured: false,
  },
  {
    slug: "black-hat-md",
    repoName: "black-hat-md",
    index: "11",
    title: "Black Hat MD",
    clientCategory: "Multi-Device WhatsApp Communication Automation",
    statusLabel: "Live · Automation",
    visibility: "Public",
    industry: "Messaging & Automation",
    services: ["ai-and-automation", "software-engineering"],
    image: "/images/rupal-ai.jpg",
    imageAlt:
      "Dark obsidian and white modular orchestration interface representing automated multi-device messaging",
    summary:
      "A multi-device WhatsApp automation service tailored by Rupal to streamline messaging commands, automated responses, and real-time communication workflows.",
    challenge:
      "High-volume communities and service teams frequently handle repetitive inquiries and moderation tasks manually across WhatsApp devices without resilient session pairing.",
    solution:
      "Packaged as a containerized Node.js multi-device automation workflow with session-pairing web integration, modular command handlers, and Docker deployment readiness.",
    architectureHighlights: [
      "Multi-device WhatsApp session pairing supporting persistent remote workflows",
      "Modular command router enabling rapid extension of automated responses",
      "Container-ready deployment packaging for VPS or cloud runtimes",
    ],
    outcomes: [
      {
        label: "Runtime",
        value: "Multi-Device",
        detail: "Automated command execution across paired sessions",
      },
      {
        label: "Packaging",
        value: "Docker-Ready",
        detail: "Portable deployment setup for VPS or cloud containers",
      },
      {
        label: "Status",
        value: "Live Session",
        detail: "Active public pairing portal available online",
      },
    ],
    techStack: ["JavaScript", "Node.js", "Docker", "Automation"],
    language: "JavaScript",
    liveUrl: "https://session.clevertechnexus.qzz.io",
    updatedAt: "2026-05-25",
    featured: false,
  },
];

export function getCuratedProjectBySlug(slug: string): ProjectItem | undefined {
  return curatedProjects.find(
    (item) => item.slug.toLowerCase() === slug.toLowerCase()
  );
}
