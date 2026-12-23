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
  repoUrl: string;
  liveUrl?: string;
  updatedAt: string;
  stars: number;
  featured: boolean;
  isFork?: boolean;
}

/**
 * Curated enrichment metadata for all completed shipped repositories from
 * https://github.com/yisaudavidoreoluwa (profile config repo excluded).
 * Live repo updates and any future public repos are merged automatically via src/lib/github.ts.
 */
export const curatedProjects: ProjectItem[] = [
  {
    slug: "gadgetshield",
    repoName: "Gadgetshield",
    index: "01",
    title: "RupalShield (GadgetShield)",
    clientCategory: "Anti-Theft Gadget Registry & Verification Platform",
    statusLabel: "Shipped · Flagship",
    industry: "Security & Retail",
    services: ["software-engineering", "database-solutions"],
    image: "/images/project-gadgetshield.jpg",
    imageAlt:
      "Monochrome smartphone and laptop displaying the RupalShield anti-theft gadget registry and IMEI verification dashboard with crimson security indicators",
    summary:
      "An anti-theft gadget registry and real-time IMEI verification platform engineered for electronics repair hubs and device owners, featuring a stealth safety protocol and cryptographic ownership deeds.",
    challenge:
      "Electronics repair technicians and second-hand device buyers face serious personal and legal risks when unknowingly handling stolen smartphones or laptops. Conventional loud alarms endanger technicians at the counter, while paper receipts are easily forged.",
    solution:
      "Built on Next.js 15, TypeScript, Tailwind CSS, and Supabase PostgreSQL with Row Level Security (RLS), RupalShield introduces optical camera barcode scanning with 15-digit Luhn (Mod 10) IMEI validation, a neutral stealth safety protocol with silent telemetry, cryptographic Digital Ownership Deeds, and printable Police Clearance Dockets.",
    architectureHighlights: [
      "HTML5 camera scanning powered by BarcodeDetector API paired with a strict 15-digit Luhn (Mod 10) IMEI validator",
      "Stealth Safety Protocol showing a neutral diagnostic screen with silent telemetry and Clean Hands Exoneration tokens",
      "Supabase PostgreSQL backend hardened with Row Level Security (RLS) policies and server-side RPC routines",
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
        detail: "Instant hardware IMEI scanning with algorithmic validation",
      },
      {
        label: "Deployment",
        value: "Live on Vercel",
        detail: "Production Next.js 15 web app ready for real repair hubs",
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
    repoUrl: "https://github.com/yisaudavidoreoluwa/Gadgetshield",
    liveUrl: "https://gadgetshield.vercel.app",
    updatedAt: "2026-09-23",
    stars: 0,
    featured: true,
    isFork: false,
  },
  {
    slug: "black-hat-md",
    repoName: "black-hat-md",
    index: "02",
    title: "Black Hat MD",
    clientCategory: "Multi-Device WhatsApp Automation Bot",
    statusLabel: "Shipped · Automation",
    industry: "Messaging & Automation",
    services: ["ai-and-automation", "software-engineering"],
    image: "/images/project-whatsapp-bot.jpg",
    imageAlt:
      "Minimalist dark-slate display depicting a multi-device messaging automation and node-routing orchestration interface with crimson connectors",
    summary:
      "A multi-device WhatsApp automation bot tailored by Rupal to streamline messaging commands, automated responses, and real-time communication workflows.",
    challenge:
      "High-volume community managers and service teams often handle repetitive inquiries, group moderation, and media commands manually across WhatsApp devices without resilient session pairing or automated uptime handling.",
    solution:
      "Customized as a containerized Node.js multi-device automation service featuring session-pairing web integration, modular command handlers, Dockerized deployment packaging, and cloud-friendly runtime scripts.",
    architectureHighlights: [
      "Multi-device WhatsApp session pairing architecture supporting persistent remote communication workflows",
      "Modular JavaScript command router enabling fast extension of automated replies and utility actions",
      "Container-ready Dockerfile and Procfile packaging for VPS, panel, or cloud deployment environments",
      "Dedicated session management endpoint enhancing onboarding reliability across devices",
    ],
    outcomes: [
      {
        label: "Runtime",
        value: "Multi-Device",
        detail: "Automated command execution across paired WhatsApp sessions",
      },
      {
        label: "Packaging",
        value: "Docker-Ready",
        detail: "Portable deployment setup for VPS or cloud containers",
      },
      {
        label: "Status",
        value: "Live Session",
        detail: "Public pairing interface maintained alongside the repo",
      },
    ],
    techStack: ["JavaScript", "Node.js", "HTML", "Dockerfile", "Automation"],
    language: "JavaScript",
    repoUrl: "https://github.com/yisaudavidoreoluwa/black-hat-md",
    liveUrl: "https://session.clevertechnexus.qzz.io",
    updatedAt: "2026-05-25",
    stars: 0,
    featured: true,
    isFork: true,
  },
  {
    slug: "rupal-portfolio",
    repoName: "rupal-portfolio",
    index: "03",
    title: "Rupal Portfolio",
    clientCategory: "Interactive Founder & Brand Showcase",
    statusLabel: "Shipped · Web Platform",
    industry: "Digital Experience",
    services: ["digital-experience", "software-engineering"],
    image: "/images/hero-workspace.jpg",
    imageAlt:
      "Minimalist sunlit architectural desk displaying a sleek matte-black laptop running an executive web portfolio interface",
    summary:
      "A bespoke interactive portfolio experience showcasing Rupal’s product engineering capabilities, visual direction, and responsive web craft deployed on Vercel.",
    challenge:
      "Presenting a sharp, memorable engineering identity demands fast page loads, cohesive typography, and smooth interactive storytelling that looks equally authoritative on mobile and widescreen displays.",
    solution:
      "Engineered using lightweight JavaScript, semantic HTML5, and custom responsive CSS deployed globally via Vercel’s edge CDN for instant global access.",
    architectureHighlights: [
      "Clean semantic HTML5 and modular CSS architecture tuned for minimal payload overhead",
      "Responsive layout scaling gracefully across smartphone, tablet, and desktop viewports",
      "Zero-config continuous deployment pipeline hosted on Vercel edge infrastructure",
      "Focused visual hierarchy presenting capabilities and contact paths without clutter",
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
        value: "Live on Vercel",
        detail: "Publicly accessible interactive portfolio showcase",
      },
    ],
    techStack: ["JavaScript", "HTML5", "CSS3", "Vercel"],
    language: "JavaScript",
    repoUrl: "https://github.com/yisaudavidoreoluwa/rupal-portfolio",
    liveUrl: "https://rupal-portfolio-ten.vercel.app",
    updatedAt: "2026-07-12",
    stars: 0,
    featured: true,
    isFork: false,
  },
  {
    slug: "rupallib",
    repoName: "rupallib",
    index: "04",
    title: "RupalLib",
    clientCategory: "Custom High-Speed Link-in-Bio Hub",
    statusLabel: "Shipped · Micro-Product",
    industry: "Digital Experience",
    services: ["digital-experience", "cloud-solutions"],
    image: "/images/service-engineering.jpg",
    imageAlt:
      "Clean modern software studio displaying lightweight web architecture and crisp typography",
    summary:
      "A custom, ultra-lightweight personal link-in-bio web hub built for instant load speed, clean brand ownership, and effortless social routing on Vercel.",
    challenge:
      "Third-party link-in-bio SaaS platforms inject unnecessary tracking scripts, bloated layouts, and generic branding that dilute a technology company’s visual poise.",
    solution:
      "Designed and shipped a pure HTML5 and CSS3 micro-platform owned outright and deployed on Vercel—delivering instantaneous first paint and unified brand presentation across mobile devices.",
    architectureHighlights: [
      "Zero-JavaScript-overhead static markup ensuring near-instant mobile rendering",
      "Brand-owned domain and styling free from third-party platform branding or ads",
      "Mobile-first vertical hierarchy with generous touch targets for social visitors",
      "Simple static architecture deployed globally through Vercel",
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
        label: "Deployment",
        value: "Live on Vercel",
        detail: "Instant global edge delivery",
      },
    ],
    techStack: ["HTML5", "CSS3", "Vercel"],
    language: "HTML",
    repoUrl: "https://github.com/yisaudavidoreoluwa/rupallib",
    liveUrl: "https://rupallib.vercel.app",
    updatedAt: "2026-07-28",
    stars: 0,
    featured: false,
    isFork: false,
  },
];

export function getCuratedProjectBySlug(slug: string): ProjectItem | undefined {
  return curatedProjects.find(
    (item) => item.slug.toLowerCase() === slug.toLowerCase()
  );
}
