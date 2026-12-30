import React from "react";
import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { RupalLogo } from "@/components/brand/RupalLogo";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { siteConfig } from "@/lib/site-config";

const footerLinks = [
  { href: "/services", label: "Services" },
  { href: "/work", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/insights", label: "Insights" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
];

/**
 * Compact, executive 2-tier footer with direct verified contact channels.
 */
export function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="dark-surface bg-deep-black text-white shadow-[0_-10px_32px_rgba(0,0,0,0.2)]">
      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <Link
            href="/"
            aria-label={`${siteConfig.name} — Home`}
            className="shrink-0"
          >
            <RupalLogo variant="dark" size="sm" />
          </Link>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-5 gap-y-2"
          >
            {footerLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-white/80 transition-colors hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`tel:${siteConfig.phone}`}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-white/85 transition-colors hover:text-white whitespace-nowrap"
            >
              <Phone className="h-3.5 w-3.5 text-[#ff4760]" aria-hidden="true" />
              {siteConfig.phoneDisplay}
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-white/85 transition-colors hover:text-white whitespace-nowrap"
            >
              <Mail className="h-3.5 w-3.5 text-[#ff4760]" aria-hidden="true" />
              {siteConfig.email}
            </a>
            <a
              href={siteConfig.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with Rupal Technologies Limited on WhatsApp"
              className="btn-crimson-glow inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-crimson px-3.5 py-2 text-xs font-semibold text-white hover:bg-crimson-hover whitespace-nowrap"
            >
              <WhatsAppIcon className="h-3.5 w-3.5" />
              WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Slim brand tagline strip */}
      <div className="bg-crimson text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-2 px-5 py-2.5 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p className="font-display text-[0.7rem] font-bold uppercase tracking-[0.16em]">
            © {currentYear} {siteConfig.name} — {siteConfig.tagline}
          </p>
          <p className="text-[0.7rem] font-medium text-white/95">
            {siteConfig.trinityTagline}
          </p>
        </div>
      </div>
    </footer>
  );
}
