"use client";

import React from "react";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { getMailtoUrl, getWhatsAppUrl, siteConfig } from "@/lib/site-config";

const tracks = [
  {
    title: "Project Implementation",
    summary:
      "Commission web, mobile, AI, cloud, or database systems built to production quality.",
    actionLabel: "Start Project",
    href: getWhatsAppUrl(
      "Hello Rupal Technologies Limited, I would like to commission a software project."
    ),
  },
  {
    title: "Strategic Collaboration & Investment",
    summary:
      "Explore co-building partnerships, licensing, enterprise deployments, or investor briefings.",
    actionLabel: "Email Leadership",
    href: getMailtoUrl(
      "Collaboration / Investment Inquiry — Rupal Technologies Limited"
    ),
  },
  {
    title: "Private Product Demos",
    summary:
      "Request a live guided walkthrough of Rupal, Rupal AI, Rupal Scholar, Rupal Link, and more.",
    actionLabel: "Request Demo",
    href: getWhatsAppUrl(
      "Hello Rupal Technologies Limited, I would like to schedule a private live product demo."
    ),
  },
];

export function CollaborationHub() {
  return (
    <section
      aria-labelledby="collaboration-heading"
      className="bg-subtle py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Collaborate Directly"
          title="Open for Projects &"
          highlight="Partnerships."
          description="No slow contact queues. Reach Rupal Technologies Limited directly through our verified communication channels."
        />

        <h2 id="collaboration-heading" className="visually-hidden">
          Direct collaboration and verified contact channels
        </h2>

        {/* Direct verified channel cards */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <a
            href={siteConfig.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="card-lift group flex flex-col justify-between rounded-2xl bg-deep-black p-7 text-white shadow-rupal-lg"
          >
            <div>
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-crimson text-white shadow-rupal-crimson">
                <WhatsAppIcon className="h-6 w-6" />
              </span>
              <p className="mt-5 font-mono text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-[#ff4760]">
                Fastest Channel
              </p>
              <h3 className="mt-1.5 font-display text-xl font-bold">
                WhatsApp Direct
              </h3>
              <p className="mt-1.5 font-mono text-sm text-white/85">
                {siteConfig.whatsappDisplay}
              </p>
            </div>
            <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#ff4760]">
              Open WhatsApp Chat
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </span>
          </a>

          <a
            href={`tel:${siteConfig.phone}`}
            className="card-lift group flex flex-col justify-between rounded-2xl bg-card p-7 shadow-rupal-md"
          >
            <div>
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-subtle text-crimson-text shadow-rupal-xs">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </span>
              <p className="mt-5 font-mono text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-muted">
                Direct Mobile
              </p>
              <h3 className="mt-1.5 font-display text-xl font-bold text-ink">
                Call Us Directly
              </h3>
              <p className="mt-1.5 font-mono text-sm text-ink-secondary">
                {siteConfig.phoneDisplay}
              </p>
            </div>
            <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-crimson-text">
              Dial Mobile Number
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </span>
          </a>

          <a
            href={`mailto:${siteConfig.email}`}
            className="card-lift group flex flex-col justify-between rounded-2xl bg-card p-7 shadow-rupal-md"
          >
            <div>
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-subtle text-crimson-text shadow-rupal-xs">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </span>
              <p className="mt-5 font-mono text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-muted">
                Official Email
              </p>
              <h3 className="mt-1.5 font-display text-xl font-bold text-ink">
                Email Leadership
              </h3>
              <p className="mt-1.5 break-all font-mono text-sm text-ink-secondary">
                {siteConfig.email}
              </p>
            </div>
            <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-crimson-text">
              Compose Email
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </span>
          </a>
        </div>

        {/* Collaboration tracks */}
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {tracks.map((track) => (
            <div
              key={track.title}
              className="flex flex-col rounded-2xl bg-card p-6 shadow-rupal-xs"
            >
              <h3 className="font-display text-lg font-bold text-ink">
                {track.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                {track.summary}
              </p>
              <a
                href={track.href}
                target={track.href.startsWith("http") ? "_blank" : undefined}
                rel={
                  track.href.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-crimson-text hover:opacity-80"
              >
                {track.actionLabel}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          ))}
        </div>

        <p className="mt-6 text-center text-xs text-muted">
          {siteConfig.contactNote}
        </p>
      </div>
    </section>
  );
}
