import React from "react";
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { getMailtoUrl, getWhatsAppUrl, siteConfig } from "@/lib/site-config";
import { homeFaqs } from "@/data/company";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata = buildMetadata({
  title: "Contact & Direct Collaboration",
  description:
    "Connect directly with Rupal Technologies Limited via WhatsApp (wa.me/+2347031452351), mobile (+234 703 145 2351), or email (rupalinvestor@gmail.com) for projects, demos, and collaborations.",
  path: "/contact",
  keywords: [
    "contact Rupal Technologies Limited",
    "rupalinvestor@gmail.com",
    "WhatsApp Rupal Technologies",
    "software engineering Lagos Nigeria",
  ],
});

const collaborationIntents = [
  {
    title: "Commission a Project",
    description:
      "Web apps, mobile platforms, FinTech rails, AI orchestration, or database systems.",
    whatsappMsg:
      "Hello Rupal Technologies Limited, I would like to commission a new software project.",
    emailSubject: "New Project Implementation — Rupal Technologies Limited",
  },
  {
    title: "Collaboration & Investment",
    description:
      "Strategic partnerships, joint ventures, technical co-building, or investor briefings.",
    whatsappMsg:
      "Hello Rupal Technologies Limited, I would like to discuss a partnership or investment collaboration.",
    emailSubject: "Partnership / Investor Inquiry — Rupal Technologies Limited",
  },
  {
    title: "Private Platform Demo",
    description:
      "Guided walkthrough of Rupal, Rupal AI, Rupal Scholar, Rupal Link, Rupal Convene, or CoreJoint.",
    whatsappMsg:
      "Hello Rupal Technologies Limited, I would like to schedule a private live product demo.",
    emailSubject: "Private Product Demo Request — Rupal Technologies Limited",
  },
  {
    title: "Technical Consulting",
    description:
      "Architecture audits, security reviews, MVP scoping, or digital transformation guidance.",
    whatsappMsg:
      "Hello Rupal Technologies Limited, I would like to request technical consulting.",
    emailSubject: "Technical Consulting Inquiry — Rupal Technologies Limited",
  },
];

export default function ContactPage() {
  const contactPageSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: `Contact ${siteConfig.name}`,
    description:
      "Direct verified contact details for collaborations, projects, and investor inquiries with Rupal Technologies Limited.",
    url: `${siteConfig.url}/contact`,
    mainEntity: {
      "@id": `${siteConfig.url}/#organization`,
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
      {
        "@type": "ListItem",
        position: 2,
        name: "Contact",
        item: `${siteConfig.url}/contact`,
      },
    ],
  };

  return (
    <>
      <JsonLd data={[contactPageSchema, breadcrumbSchema]} />

      <section className="bg-canvas py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: "Contact" }]}
          />

          <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-crimson-text">
            <span className="h-px w-6 bg-crimson-text" aria-hidden="true" />
            Verified Direct Channels
          </p>
          <h1 className="animate-hero-rise mt-4 max-w-4xl font-display text-4xl font-extrabold tracking-[-0.035em] text-ink sm:text-5xl lg:text-[3.5rem] lg:leading-[1.05]">
            Let&apos;s Collaborate{" "}
            <span className="text-crimson-text">Directly.</span>
          </h1>
          <p className="animate-hero-rise-delay-1 mt-5 max-w-2xl text-lg leading-relaxed text-muted">
            Skip slow web forms and connect straight with{" "}
            <strong className="text-ink">{siteConfig.founder.name}</strong> and
            Rupal Technologies Limited through our verified channels below.
          </p>
        </div>
      </section>

      {/* Primary Verified Contact Cards */}
      <section className="bg-subtle py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-3">
            {/* WhatsApp */}
            <div className="dark-surface card-lift flex flex-col justify-between rounded-2xl bg-deep-black p-8 text-white shadow-rupal-lg">
              <div>
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-crimson text-white shadow-rupal-crimson">
                  <WhatsAppIcon className="h-7 w-7" />
                </span>
                <p className="mt-6 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#ff4760]">
                  WhatsApp · Fastest Response
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold">
                  WhatsApp Direct
                </h2>
                <p className="mt-2 font-mono text-base text-white/90">
                  {siteConfig.whatsappDisplay}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted-dark">
                  Message us instantly for project discussions, private product
                  demos, or quick partnership introductions.
                </p>
              </div>
              <a
                href={siteConfig.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-crimson-glow mt-8 inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-lg bg-crimson px-6 py-3 text-sm font-semibold text-white hover:bg-crimson-hover"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Open WhatsApp Chat
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            {/* Mobile Phone */}
            <div className="card-lift flex flex-col justify-between rounded-2xl bg-card p-8 shadow-rupal-md">
              <div>
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-subtle text-crimson-text shadow-rupal-xs">
                  <Phone className="h-6 w-6" aria-hidden="true" />
                </span>
                <p className="mt-6 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                  Verified Mobile
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold text-ink">
                  Call Directly
                </h2>
                <p className="mt-2 font-mono text-base text-ink-secondary">
                  {siteConfig.phoneDisplay}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  Speak directly about timelines, enterprise implementations,
                  technical requirements, or executive meetings.
                </p>
              </div>
              <a
                href={`tel:${siteConfig.phone}`}
                className="mt-8 inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-lg bg-ink px-6 py-3 text-sm font-semibold text-canvas shadow-rupal-sm transition-colors hover:bg-crimson hover:text-white"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call {siteConfig.phoneDisplay}
              </a>
            </div>

            {/* Official Email */}
            <div className="card-lift flex flex-col justify-between rounded-2xl bg-card p-8 shadow-rupal-md">
              <div>
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-subtle text-crimson-text shadow-rupal-xs">
                  <Mail className="h-6 w-6" aria-hidden="true" />
                </span>
                <p className="mt-6 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                  Verified Email
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold text-ink">
                  Email Leadership
                </h2>
                <p className="mt-2 break-all font-mono text-base text-ink-secondary">
                  {siteConfig.email}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  Best for formal proposals, RFPs, investor decks, technical
                  briefs, and strategic collaboration inquiries.
                </p>
              </div>
              <a
                href={`mailto:${siteConfig.email}`}
                className="mt-8 inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-lg bg-subtle px-6 py-3 text-sm font-semibold text-ink shadow-rupal-xs transition-all hover:bg-ink hover:text-canvas"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Send Email
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Office & Notice bar */}
          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl bg-card p-6 shadow-rupal-xs sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-ink">
              <span className="inline-flex items-center gap-2 font-medium">
                <MapPin className="h-4 w-4 text-crimson-text" aria-hidden="true" />
                {siteConfig.headquarters.label}
              </span>
              <span className="inline-flex items-center gap-2 text-muted">
                <Clock className="h-4 w-4 text-crimson-text" aria-hidden="true" />
                {siteConfig.officeHours}
              </span>
            </div>
            <p className="font-mono text-xs text-muted">
              {siteConfig.contactNote}
            </p>
          </div>

          {/* Quick-Start Collaboration Intents */}
          <div className="mt-16">
            <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl">
              Quick-Start Collaboration Topics
            </h2>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {collaborationIntents.map((intent) => (
                <div
                  key={intent.title}
                  className="flex flex-col justify-between rounded-2xl bg-card p-7 shadow-rupal-sm"
                >
                  <div>
                    <h3 className="font-display text-xl font-bold text-ink">
                      {intent.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {intent.description}
                    </p>
                  </div>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href={getWhatsAppUrl(intent.whatsappMsg)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-crimson-glow inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-crimson px-4 py-2 text-xs font-semibold text-white hover:bg-crimson-hover"
                    >
                      <WhatsAppIcon className="h-3.5 w-3.5" />
                      WhatsApp
                    </a>
                    <a
                      href={getMailtoUrl(intent.emailSubject)}
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-subtle px-4 py-2 text-xs font-semibold text-ink shadow-rupal-xs transition-all hover:text-crimson-text"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      Email
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-canvas py-20">
        <div className="mx-auto max-w-4xl px-5 sm:px-6 lg:px-8">
          <FaqAccordion
            heading="Collaboration FAQs"
            headingId="contact-faq-heading"
            items={homeFaqs}
          />
        </div>
      </section>
    </>
  );
}
