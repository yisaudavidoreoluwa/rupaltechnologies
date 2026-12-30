export const siteConfig = {
  name: "Rupal Technologies Limited",
  shortName: "Rupal Tech",
  legalName: "Rupal Technologies Limited",
  tagline: "Building Tomorrow. Today.",
  secondaryTagline: "Technology without boundaries.",
  heroTagline: "Engineering the Future.",
  trinityTagline: "Technology. Innovation. Impact.",
  description:
    "Rupal Technologies Limited is a Lagos-based software engineering and digital transformation company building fintech networks, AI platforms, cloud infrastructure, and bespoke digital products for global collaborations.",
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
  email: "rupalinvestor@gmail.com",
  phone: "+2347031452351",
  phoneDisplay: "+234 703 145 2351",
  whatsappNumber: "2347031452351",
  whatsappUrl: "https://wa.me/2347031452351",
  whatsappDisplay: "wa.me/+2347031452351",
  contactNote: "Other contact details will be implemented and added soon.",
  githubUsername: "yisaudavidoreoluwa",
  founder: {
    name: "Yisau David Oreoluwa",
    role: "Founder & CEO",
  },
  headquarters: {
    city: "Lagos",
    country: "Nigeria",
    countryCode: "NG",
    label: "Lagos, Nigeria (Head Office)",
  },
  officeHours: "Monday – Saturday · Direct response via WhatsApp & Email",
  responseSla: "Fast direct response",
  /**
   * Additional official social channels — leave empty until launched.
   * Empty entries are automatically omitted from the UI and JSON-LD `sameAs`.
   */
  socials: {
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

export function getWhatsAppUrl(message?: string): string {
  if (!message || !message.trim()) return siteConfig.whatsappUrl;
  return `${siteConfig.whatsappUrl}?text=${encodeURIComponent(message.trim())}`;
}

export function getMailtoUrl(subject?: string, body?: string): string {
  const params = new URLSearchParams();
  if (subject) params.set("subject", subject);
  if (body) params.set("body", body);
  const query = params.toString();
  return `mailto:${siteConfig.email}${query ? `?${query}` : ""}`;
}

export function getActiveSocialLinks(): Array<{
  platform: SocialPlatform;
  label: string;
  url: string;
}> {
  const labels: Record<SocialPlatform, string> = {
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
