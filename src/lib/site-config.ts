export const siteConfig = {
  name: "Rupal Technologies Limited",
  shortName: "Rupal Tech",
  legalName: "Rupal Technologies Limited",
  tagline: "Building Tomorrow. Today.",
  secondaryTagline: "Technology without boundaries.",
  heroTagline: "Engineering the Future.",
  trinityTagline: "Technology. Innovation. Impact.",
  description:
    "Rupal Technologies Limited is a Lagos-based software engineering and digital transformation company delivering enterprise software, AI & automation, cloud solutions, UI/UX design, tech consulting, and database engineering for organizations worldwide.",
  /**
   * Set NEXT_PUBLIC_SITE_URL on Vercel when your live domain is connected
   * (no trailing slash). Defaults to https://rupaltechnologies.com.
   */
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://rupaltechnologies.com").replace(
    /\/+$/,
    ""
  ),
  locale: "en_NG",
  language: "en",
  email: "info@rupaltechnologies.com",
  phone: "+2347031452351",
  phoneDisplay: "+234 703 145 2351",
  whatsappUrl: "https://wa.me/2347031452351",
  githubUsername: "yisaudavidoreoluwa",
  githubUrl: "https://github.com/yisaudavidoreoluwa",
  founder: {
    name: "Yisau David Oreoluwa",
    role: "Founder & CEO",
    github: "https://github.com/yisaudavidoreoluwa",
  },
  headquarters: {
    city: "Lagos",
    country: "Nigeria",
    countryCode: "NG",
    label: "Lagos, Nigeria (Head Office)",
  },
  officeHours: "Monday – Friday, 8:00 AM – 6:00 PM WAT (UTC+1)",
  responseSla: "Within 1 business day",
  /**
   * Social profiles — leave empty strings until official channels are live.
   * Empty entries are automatically omitted from the UI and JSON-LD `sameAs`.
   */
  socials: {
    github: "https://github.com/yisaudavidoreoluwa",
    linkedin: "",
    x: "",
    instagram: "",
    facebook: "",
    youtube: "",
  },
  brandColors: {
    white: "#FFFFFF",
    deepBlack: "#0B0B0B",
    crimson: "#B3001B",
  },
} as const;

export type SocialPlatform = keyof typeof siteConfig.socials;

export function getActiveSocialLinks(): Array<{
  platform: SocialPlatform;
  label: string;
  url: string;
}> {
  const labels: Record<SocialPlatform, string> = {
    github: "GitHub",
    linkedin: "LinkedIn",
    x: "X (Twitter)",
    instagram: "Instagram",
    facebook: "Facebook",
    youtube: "YouTube",
  };

  return (Object.entries(siteConfig.socials) as Array<[SocialPlatform, string]>)
    .filter(([, url]) => url.trim().length > 0)
    .map(([platform, url]) => ({
      platform,
      label: labels[platform],
      url: url.trim(),
    }));
}

export function getAbsoluteUrl(path = "/"): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${siteConfig.url}${normalized === "/" ? "" : normalized}`;
}
