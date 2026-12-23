import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Cloud,
  Code2,
  Cpu,
  Database,
  Palette,
  ShieldCheck,
} from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";
import { services, type ServiceItem } from "@/data/services";
import { deliveryProcess } from "@/data/company";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { Reveal } from "@/components/ui/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata = buildMetadata({
  title: "Services — Engineering, AI, Cloud, Design, Consulting & Data",
  description:
    "Explore Rupal Technologies Limited's six core practices: Software Engineering, AI & Automation, Cloud Solutions, Digital Experience, Tech Consulting, and Database Solutions.",
  path: "/services",
  keywords: [
    "software engineering services",
    "AI and automation agency",
    "cloud solutions Lagos",
    "UI UX design services",
    "tech consulting Nigeria",
    "database solutions",
  ],
});

const iconMap: Record<ServiceItem["iconName"], React.ElementType> = {
  Code2,
  Cpu,
  Cloud,
  Palette,
  ShieldCheck,
  Database,
};

const engagementModels = [
  {
    name: "Discovery & Architecture Sprint",
    duration: "2 – 4 Weeks",
    summary:
      "Validate scope, audit existing systems, establish architecture diagrams, and produce a prioritized execution roadmap before full build investment.",
  },
  {
    name: "Milestone-Based Delivery",
    duration: "6 – 16+ Weeks",
    summary:
      "End-to-end design, engineering, QA, and production launch structured around transparent two-week sprints and clearly defined deliverables.",
  },
  {
    name: "Embedded Engineering & Advisory",
    duration: "Ongoing Partnership",
    summary:
      "Senior engineers, designers, or cloud architects integrating directly with your internal team to accelerate roadmaps and strengthen engineering standards.",
  },
];

export default function ServicesPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
      {
        "@type": "ListItem",
        position: 2,
        name: "Services",
        item: `${siteConfig.url}/services`,
      },
    ],
  };

  return (
    <>
      <JsonLd data={breadcrumbSchema} />

      <section className="bg-canvas py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: "Services" }]}
          />

          <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-crimson-text">
            <span className="h-px w-6 bg-crimson-text" aria-hidden="true" />
            Core Capabilities
          </p>
          <h1 className="animate-hero-rise mt-4 max-w-4xl font-display text-4xl font-extrabold tracking-[-0.035em] text-ink sm:text-5xl lg:text-[3.5rem] lg:leading-[1.05]">
            Six Disciplines. One{" "}
            <span className="text-crimson-text">Accountable Partner.</span>
          </h1>
          <p className="animate-hero-rise-delay-1 mt-6 max-w-2xl text-lg leading-relaxed text-muted">
            From greenfield enterprise software to intelligent automation, cloud
            modernization, and database optimization, every Rupal practice
            shares one standard: secure, maintainable engineering built for
            long-term impact.
          </p>
        </div>
      </section>

      <section className="bg-subtle py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2">
            {services.map((service, idx) => {
              const Icon = iconMap[service.iconName];
              return (
                <Reveal key={service.slug} delay={idx * 55}>
                  <article className="card-lift flex h-full flex-col rounded-2xl bg-card p-8 shadow-rupal-sm lg:p-9">
                    <div className="flex items-start justify-between gap-4">
                      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-deep-black text-white shadow-rupal-xs">
                        <Icon
                          className="h-6 w-6 text-[#ff4760]"
                          aria-hidden="true"
                        />
                      </span>
                      <span className="font-mono text-xs font-semibold text-crimson-text">
                        {service.index}
                      </span>
                    </div>

                    <h2 className="mt-6 font-display text-2xl font-bold tracking-[-0.02em] text-ink">
                      <Link
                        href={`/services/${service.slug}`}
                        className="transition-colors hover:text-crimson-text"
                      >
                        {service.title}
                      </Link>
                    </h2>
                    <p className="mt-1.5 text-sm font-semibold text-ink-secondary">
                      {service.tagline}
                    </p>
                    <p className="mt-3 text-base leading-relaxed text-muted">
                      {service.shortSummary}
                    </p>

                    <ul className="mt-6 grid gap-2 pt-5 shadow-[inset_0_1px_0_var(--divider-subtle)] sm:grid-cols-2">
                      {service.capabilities.slice(0, 4).map((cap) => (
                        <li
                          key={cap.title}
                          className="flex items-start gap-2 text-sm text-ink"
                        >
                          <span
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-crimson-text"
                            aria-hidden="true"
                          />
                          <span>{cap.title}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-7 flex flex-wrap items-center justify-between gap-4 pt-5 shadow-[inset_0_1px_0_var(--divider-subtle)]">
                      <Link
                        href={`/services/${service.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-crimson-text hover:opacity-80"
                      >
                        Explore {service.shortTitle}
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                      <Link
                        href={`/contact?service=${service.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink hover:text-crimson-text"
                      >
                        Inquire
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="dark-surface bg-deep-black py-20 text-white lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Working Together"
            title="Flexible Engagement"
            highlight="Models."
            description="Choose the partnership structure that matches your internal capacity, risk profile, and delivery horizon."
            dark
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {engagementModels.map((model, idx) => (
              <div key={model.name} className="rupal-dark-card flex flex-col p-8">
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#ff4760]">
                  0{idx + 1} · {model.duration}
                </span>
                <h3 className="mt-3 font-display text-xl font-bold text-white">
                  {model.name}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-dark sm:text-base">
                  {model.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-canvas py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Delivery Process"
            title="From Discovery to"
            highlight="Production Scale."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {deliveryProcess.map((stage) => (
              <div
                key={stage.step}
                className="rounded-2xl bg-card p-6 shadow-rupal-sm"
              >
                <span className="font-mono text-xl font-bold text-crimson-text">
                  {stage.step}
                </span>
                <h3 className="mt-3 font-display text-lg font-bold text-ink">
                  {stage.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {stage.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
