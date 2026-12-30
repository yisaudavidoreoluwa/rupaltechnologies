import React from "react";
import { Mail, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { getWhatsAppUrl, siteConfig } from "@/lib/site-config";

interface CtaBannerProps {
  eyebrow?: string;
  headline?: string;
  highlight?: string;
  description?: string;
  primaryLabel?: string;
  whatsappMessage?: string;
}

export function CtaBanner({
  eyebrow = "Direct Collaboration",
  headline = "Let’s Build Something Great",
  highlight = "Together.",
  description = "Ready to launch a new platform, schedule a private demo, or explore a partnership? Connect directly on WhatsApp, phone, or email.",
  primaryLabel = "Chat on WhatsApp",
  whatsappMessage = "Hello Rupal Technologies Limited, I would like to discuss a project or collaboration.",
}: CtaBannerProps) {
  return (
    <section className="dark-surface relative overflow-hidden bg-deep-black py-16 text-white lg:py-20">
      <div
        className="pointer-events-none absolute -right-24 top-0 h-full w-64 -skew-x-12 bg-crimson/20"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-0 top-0 h-full w-2 bg-crimson"
        aria-hidden="true"
      />
      <div
        className="arch-grid-dark pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#ff4760]">
              <span className="h-px w-6 bg-[#ff4760]" aria-hidden="true" />
              {eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-white sm:text-5xl sm:leading-[1.08]">
              {headline}{" "}
              <span className="text-[#ff4760]">{highlight}</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-dark">
              {description}
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center lg:shrink-0">
            <a
              href={getWhatsAppUrl(whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-crimson-glow inline-flex min-h-[50px] items-center justify-center gap-2 rounded-lg bg-crimson px-6 py-3 text-sm font-semibold text-white hover:bg-crimson-hover whitespace-nowrap"
            >
              <WhatsAppIcon className="h-4 w-4" />
              {primaryLabel}
            </a>
            <a
              href={`tel:${siteConfig.phone}`}
              className="rupal-dark-card inline-flex min-h-[50px] items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1e1e22] whitespace-nowrap"
            >
              <Phone className="h-4 w-4 text-[#ff4760]" aria-hidden="true" />
              {siteConfig.phoneDisplay}
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              aria-label={`Email ${siteConfig.email}`}
              className="rupal-dark-card inline-flex min-h-[50px] items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1e1e22] whitespace-nowrap"
            >
              <Mail className="h-4 w-4 text-[#ff4760]" aria-hidden="true" />
              Email Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
