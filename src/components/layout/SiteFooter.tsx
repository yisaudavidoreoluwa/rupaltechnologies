import React from "react";
import Link from "next/link";
import { ArrowRight, Github, Mail, MapPin, MessageSquare, Phone } from "lucide-react";
import { RupalLogo } from "@/components/brand/RupalLogo";
import { services } from "@/data/services";
import { getActiveSocialLinks, siteConfig } from "@/lib/site-config";

export function SiteFooter() {
  const activeSocials = getActiveSocialLinks();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="dark-surface bg-deep-black text-white shadow-[0_-12px_40px_rgba(0,0,0,0.22)]">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:px-8 lg:py-20">
        {/* Top executive strip */}
        <div className="grid gap-10 pb-14 shadow-[inset_0_-1px_0_rgba(255,255,255,0.08)] lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <RupalLogo
              variant="dark"
              showTagline
              tagline={siteConfig.secondaryTagline}
              size="md"
            />
            <h2 className="mt-8 font-display text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl">
              Let&apos;s Build Something Great{" "}
              <span className="text-[#ff4760]">Together.</span>
            </h2>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-muted-dark">
              Software engineering, applied AI, cloud infrastructure, and digital
              product design crafted for ambitious organizations in Lagos and
              worldwide.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end">
            <Link
              href="/contact"
              className="btn-crimson-glow inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-crimson px-6 py-3 text-sm font-semibold text-white hover:bg-crimson-hover"
            >
              Start a Conversation
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={siteConfig.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rupal-dark-card inline-flex min-h-[48px] items-center gap-2 px-5 py-3 text-sm font-semibold text-white transition-all hover:bg-[#1e1e22]"
            >
              <MessageSquare className="h-4 w-4 text-[#ff4760]" aria-hidden="true" />
              WhatsApp
            </a>
          </div>
        </div>

        {/* Link columns */}
        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-muted-dark">
              Core Services
            </h3>
            <ul className="mt-4 space-y-2.5">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-sm text-white/85 transition-colors hover:text-white"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-muted-dark">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Link
                  href="/about"
                  className="text-sm text-white/85 transition-colors hover:text-white"
                >
                  About Rupal
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-sm text-white/85 transition-colors hover:text-white"
                >
                  All Capabilities
                </Link>
              </li>
              <li>
                <Link
                  href="/work"
                  className="text-sm text-white/85 transition-colors hover:text-white"
                >
                  Completed Projects
                </Link>
              </li>
              <li>
                <Link
                  href="/insights"
                  className="text-sm text-white/85 transition-colors hover:text-white"
                >
                  Engineering Insights
                </Link>
              </li>
              <li>
                <Link
                  href="/careers"
                  className="text-sm text-white/85 transition-colors hover:text-white"
                >
                  Careers
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-sm text-white/85 transition-colors hover:text-white"
                >
                  Contact / Partner With Us
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-muted-dark">
              Get in Touch
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm">
              <li className="flex items-start gap-2.5 text-white/85">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#ff4760]"
                  aria-hidden="true"
                />
                <span>{siteConfig.headquarters.label}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#ff4760]"
                  aria-hidden="true"
                />
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="break-all text-white/85 transition-colors hover:text-white"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#ff4760]"
                  aria-hidden="true"
                />
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="text-white/85 transition-colors hover:text-white"
                >
                  {siteConfig.phoneDisplay}
                </a>
              </li>
            </ul>
            <p className="mt-4 text-xs leading-relaxed text-muted-dark">
              {siteConfig.officeHours}
            </p>
          </div>

          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-muted-dark">
              Governance &amp; Code
            </h3>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Link
                  href="/privacy"
                  className="text-sm text-white/85 transition-colors hover:text-white"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="text-sm text-white/85 transition-colors hover:text-white"
                >
                  Terms of Service
                </Link>
              </li>
            </ul>

            {activeSocials.length > 0 && (
              <div className="mt-6">
                <h4 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-muted-dark">
                  Connect
                </h4>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {activeSocials.map((social) => (
                    <li key={social.platform}>
                      <a
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rupal-dark-card inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold text-white/90 transition-colors hover:bg-crimson hover:text-white"
                      >
                        {social.platform === "github" && (
                          <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                        {social.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Signature crimson & white brand footer strip */}
      <div className="bg-crimson text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-3 px-5 py-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p className="font-display text-xs font-bold uppercase tracking-[0.18em]">
            © {currentYear} {siteConfig.name} — {siteConfig.tagline}
          </p>
          <p className="rounded-md bg-white px-3.5 py-1 font-display text-xs font-bold tracking-[0.04em] text-[#0B0B0B] shadow-rupal-xs">
            Technology. Innovation.{" "}
            <span className="text-[#B3001B]">Impact.</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
