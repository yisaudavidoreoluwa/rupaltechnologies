import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Cloud,
  Code2,
  Cpu,
  Database,
  ExternalLink,
  Handshake,
  HeartPulse,
  Landmark,
  Layers,
  Lightbulb,
  Lock,
  Palette,
  ShieldCheck,
  ShoppingBag,
  TrendingUp,
  Truck,
} from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { getWhatsAppUrl, siteConfig } from "@/lib/site-config";
import { getCompletedProjects } from "@/lib/github";
import { services, type ServiceItem } from "@/data/services";
import { insights } from "@/data/insights";
import {
  brandPillars,
  deliveryProcess,
  homeFaqs,
  priorityIndustries,
  whyChooseRupal,
} from "@/data/company";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import {
  LazyCollaborationHub,
  LazyTeamCarousel,
} from "@/components/sections/HomeLazyIslands";
import { JsonLd } from "@/components/seo/JsonLd";

export const revalidate = 3600;

export const metadata = buildMetadata({
  title: "Rupal Technologies Limited — Building Tomorrow. Today.",
  description:
    "Innovative software engineering, AI & automation, cloud solutions, UI/UX product design, tech consulting, and database architecture from Lagos, Nigeria for global collaborations.",
  path: "/",
  keywords: [
    "software engineering company Lagos",
    "digital transformation Nigeria",
    "Rupal fintech social network",
    "Rupal AI platform",
    "Rupal Scholar",
    "RupalShield",
  ],
});

const serviceIconMap: Record<ServiceItem["iconName"], React.ElementType> = {
  Code2,
  Cpu,
  Cloud,
  Palette,
  ShieldCheck,
  Database,
};

const pillarIconMap = {
  Code2,
  Lightbulb,
  TrendingUp,
  Handshake,
};

const industryIconMap = {
  Landmark,
  Building2,
  Truck,
  HeartPulse,
  ShoppingBag,
  Layers,
};

export default async function HomePage() {
  const projects = await getCompletedProjects();
  const featuredProjects = projects.slice(0, 6);
  const liveSitesCount = projects.filter((p) => Boolean(p.liveUrl)).length;

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: homeFaqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <JsonLd data={faqSchema} />

      {/* 1. Executive Light/Dark Adaptive Hero */}
      <section className="relative overflow-hidden bg-canvas">
        <div
          className="arch-grid pointer-events-none absolute inset-0"
          aria-hidden="true"
        />
        <div
          className="animate-float-subtle pointer-events-none absolute -right-32 -top-28 h-96 w-96 rounded-full bg-crimson/10 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <h1 className="animate-hero-rise font-display text-4xl font-extrabold tracking-[-0.035em] text-ink sm:text-5xl lg:text-[4.25rem] lg:leading-[1.02]">
                Engineering the{" "}
                <span className="relative inline-block text-crimson-text">
                  Future.
                  <span
                    aria-hidden="true"
                    className="animate-crimson-sweep absolute -bottom-1 left-0 h-1.5 w-full rounded-full bg-crimson"
                  />
                </span>
              </h1>

              <p className="animate-hero-rise-delay-1 mt-7 max-w-xl text-lg leading-relaxed text-muted sm:text-[1.1875rem]">
                Innovative software solutions, powering businesses and
                communities. Rupal Technologies Limited builds flagship FinTech,
                AI orchestration, academic SaaS, security, and cloud platforms
                ready for collaboration and global scale.
              </p>

              <div className="animate-hero-rise-delay-2 mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
                <a
                  href={getWhatsAppUrl(
                    "Hello Rupal Technologies Limited, I would like to discuss a project or collaboration."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-crimson-glow inline-flex min-h-[52px] items-center justify-center gap-2 rounded-lg bg-crimson px-7 py-3.5 text-sm font-semibold text-white hover:bg-crimson-hover"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  Collaborate on WhatsApp
                </a>
                <Link
                  href="/work"
                  className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-lg bg-card px-7 py-3.5 text-sm font-semibold text-ink shadow-rupal-sm transition-all hover:-translate-y-0.5 hover:text-crimson-text hover:shadow-rupal-md"
                >
                  Explore {projects.length} Projects
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <dl className="animate-hero-rise-delay-3 mt-11 grid max-w-lg grid-cols-3 gap-4 rounded-2xl bg-card p-5 shadow-rupal-sm sm:gap-6">
                <div>
                  <dt className="font-mono text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-muted">
                    Capabilities
                  </dt>
                  <dd className="mt-1 font-display text-xl font-bold text-ink">
                    6 Core
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-muted">
                    Products Built
                  </dt>
                  <dd className="mt-1 font-display text-xl font-bold text-ink">
                    {projects.length} Total
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-muted">
                    Live Sites
                  </dt>
                  <dd className="mt-1 font-display text-xl font-bold text-crimson-text">
                    {liveSitesCount} Online
                  </dd>
                </div>
              </dl>
            </div>

            <div className="animate-hero-scale lg:col-span-6">
              <div className="relative">
                <div
                  className="pointer-events-none absolute -left-3 top-10 hidden h-24 w-1.5 rounded-full bg-crimson shadow-rupal-crimson sm:block"
                  aria-hidden="true"
                />
                <div className="relative overflow-hidden rounded-2xl bg-deep-black shadow-rupal-lg">
                  <div className="relative aspect-[16/10] w-full">
                    <Image
                      src="/images/rupal-hero.jpg"
                      alt="Rupal Technologies Limited executive workspace featuring matte-black laptop displaying a monochrome and crimson enterprise platform dashboard"
                      fill
                      priority
                      fetchPriority="high"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex items-center justify-between bg-deep-black px-6 py-4 text-white">
                    <span className="font-mono text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-white/90">
                      {siteConfig.tagline}
                    </span>
                    <span className="font-mono text-[0.7rem] text-[#ff4760]">
                      {siteConfig.secondaryTagline}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Deep Black Brand Pillars Strip */}
      <section
        aria-label="Core brand pillars"
        className="dark-surface bg-deep-black text-white shadow-rupal-md"
      >
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {brandPillars.map((pillar, idx) => {
              const Icon = pillarIconMap[pillar.iconName];
              return (
                <Reveal key={pillar.title} delay={idx * 70}>
                  <div className="rupal-dark-card flex h-full items-start gap-4 p-5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-deep-black text-[#ff4760] shadow-rupal-xs">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h2 className="font-display text-lg font-bold tracking-[-0.01em] text-white">
                        {pillar.title}
                      </h2>
                      <p className="mt-1 text-sm leading-relaxed text-muted-dark">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Our 6 Core Services */}
      <section className="lazy-defer bg-canvas py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <SectionHeader
                eyebrow="Core Capabilities"
                index="01"
                title="Our Core"
                highlight="Services."
                description="End-to-end engineering, applied AI, cloud infrastructure, product design, consulting, and data reliability—integrated under one accountable roof."
              />
              <Link
                href="/services"
                className="inline-flex shrink-0 items-center gap-2 font-display text-sm font-bold text-ink transition-colors hover:text-crimson-text"
              >
                Explore all 6 services
                <ArrowRight
                  className="h-4 w-4 text-crimson-text"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </Reveal>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, idx) => {
              const Icon = serviceIconMap[service.iconName];
              return (
                <Reveal key={service.slug} delay={idx * 55}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="card-lift group flex h-full flex-col rounded-2xl bg-card p-7 shadow-rupal-sm"
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-subtle text-crimson-text shadow-rupal-xs transition-all group-hover:bg-crimson group-hover:text-white group-hover:shadow-rupal-crimson">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-xs font-semibold text-muted group-hover:text-crimson-text">
                        {service.index}
                      </span>
                    </div>

                    <h3 className="mt-6 font-display text-xl font-bold tracking-[-0.02em] text-ink transition-colors group-hover:text-crimson-text">
                      {service.title}
                    </h3>
                    <p className="mt-1.5 text-sm font-medium text-ink-secondary">
                      {service.tagline}
                    </p>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                      {service.shortSummary}
                    </p>

                    <span className="mt-6 inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-ink shadow-[inset_0_1px_0_var(--divider-subtle)] group-hover:text-crimson-text">
                      Learn more
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Private + Public Implemented Projects (Live Site Links Only) */}
      <section className="dark-surface lazy-defer bg-deep-black py-20 text-white lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <SectionHeader
                eyebrow="Implemented Platforms"
                index="02"
                title="Live & Private"
                highlight="Projects."
                description={`Explore ${projects.length} real private and public systems engineered by Rupal Technologies Limited—direct live links only, keeping proprietary source code protected.`}
                dark
              />
              <Link
                href="/work"
                className="inline-flex shrink-0 items-center gap-2 font-display text-sm font-bold text-white transition-colors hover:text-[#ff4760]"
              >
                View all {projects.length} projects
                <ArrowRight
                  className="h-4 w-4 text-[#ff4760]"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </Reveal>

          <div className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project, idx) => (
              <Reveal key={project.slug} delay={idx * 60}>
                <article className="rupal-dark-card image-zoom-hover group flex h-full flex-col overflow-hidden transition-transform duration-300 hover:-translate-y-1">
                  <Link
                    href={`/work/${project.slug}`}
                    className="relative block aspect-[16/10] w-full overflow-hidden bg-[#0e0e10]"
                  >
                    <Image
                      src={project.image}
                      alt={project.imageAlt}
                      fill
                      loading="lazy"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover"
                    />
                    <div className="absolute left-3.5 top-3.5 flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1 rounded-md bg-deep-black/90 px-2.5 py-1 font-mono text-[0.65rem] font-semibold uppercase tracking-[0.08em] text-white">
                        {project.visibility === "Private" && (
                          <Lock
                            className="h-3 w-3 text-[#ff4760]"
                            aria-hidden="true"
                          />
                        )}
                        {project.visibility}
                      </span>
                      <span className="rounded-md bg-crimson px-2.5 py-1 font-mono text-[0.65rem] font-semibold uppercase tracking-[0.08em] text-white shadow-rupal-crimson">
                        {project.industry}
                      </span>
                    </div>
                  </Link>

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="font-mono text-[0.68rem] text-muted-dark">
                          {project.index} · {project.language}
                        </p>
                        <h3 className="mt-1.5 font-display text-xl font-bold tracking-[-0.02em] text-white transition-colors group-hover:text-[#ff4760]">
                          <Link href={`/work/${project.slug}`}>
                            {project.title}
                          </Link>
                        </h3>
                      </div>
                      <Link
                        href={`/work/${project.slug}`}
                        aria-label={`Inspect ${project.title}`}
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-deep-black text-white/80 transition-colors hover:bg-crimson hover:text-white"
                      >
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>

                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted-dark">
                      {project.summary}
                    </p>

                    <div className="mt-5 pt-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-crimson-glow inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-lg bg-crimson px-4 py-2 text-xs font-semibold text-white hover:bg-crimson-hover"
                        >
                          Visit Live Site
                          <ExternalLink
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                        </a>
                      ) : (
                        <a
                          href={getWhatsAppUrl(
                            `Hello Rupal Technologies Limited, I would like to request a live demo of ${project.title}.`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-lg bg-white/10 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-crimson"
                        >
                          <WhatsAppIcon className="h-3.5 w-3.5" />
                          Request Live Demo
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Why Choose Rupal? */}
      <section className="lazy-defer bg-subtle py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-6">
              <SectionHeader
                eyebrow="Why Partner With Us"
                index="03"
                title="Why Choose"
                highlight="Rupal?"
                description="Built on engineering discipline, transparent execution, and a steadfast commitment to delivering systems that endure beyond launch."
              />

              <ul className="mt-10 space-y-4">
                {whyChooseRupal.map((item) => (
                  <li
                    key={item.index}
                    className="flex items-start gap-4 rounded-xl bg-card p-5 shadow-rupal-xs transition-shadow hover:shadow-rupal-sm"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-crimson-text"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-display text-lg font-bold tracking-[-0.015em] text-ink">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted sm:text-base">
                        {item.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-9">
                <Link
                  href="/about"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-ink px-6 py-3 text-sm font-semibold text-canvas shadow-rupal-sm transition-all hover:bg-crimson hover:text-white hover:shadow-rupal-crimson"
                >
                  About Rupal Technologies
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={120} className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-2xl bg-deep-black shadow-rupal-lg">
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src="/images/rupal-hq.jpg"
                    alt="Rupal Technologies Limited contemporary black-glass and white architectural headquarters at twilight with crimson entrance lighting"
                    fill
                    loading="lazy"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6 text-white sm:p-8">
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#ff4760]">
                    {siteConfig.headquarters.label}
                  </p>
                  <p className="mt-2 font-display text-2xl font-bold tracking-[-0.02em]">
                    Local roots. Global engineering standards.
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-dark">
                    Headquartered in Lagos, Nigeria, partnering remotely and
                    on-site with ambitious enterprises across Africa and
                    international markets.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 6. Auto-Sliding Leadership & Divisions Carousel */}
      <LazyTeamCarousel />

      {/* 7. Direct Collaboration Hub (WhatsApp / Mobile / Email) */}
      <LazyCollaborationHub />

      {/* 8. 4-Stage Delivery Methodology */}
      <section className="lazy-defer bg-canvas py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow="How We Deliver"
              index="04"
              title="A Disciplined"
              highlight="4-Stage Process."
              description="Predictable engineering outcomes come from clear architecture, transparent milestones, and live preview builds."
            />
          </Reveal>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {deliveryProcess.map((stage, idx) => (
              <Reveal key={stage.step} delay={idx * 65}>
                <div className="card-lift flex h-full flex-col rounded-2xl bg-card p-7 shadow-rupal-sm">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-2xl font-bold text-crimson-text">
                      {stage.step}
                    </span>
                    <span
                      className="h-0.5 w-10 rounded-full bg-crimson/40"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold tracking-[-0.02em] text-ink">
                    {stage.title}
                  </h3>
                  <p className="mt-0.5 font-mono text-xs font-medium text-muted">
                    {stage.subtitle}
                  </p>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                    {stage.description}
                  </p>
                  <ul className="mt-5 space-y-1.5 pt-4 shadow-[inset_0_1px_0_var(--divider-subtle)]">
                    {stage.outputs.map((output) => (
                      <li
                        key={output}
                        className="flex items-center gap-2 text-xs font-medium text-ink"
                      >
                        <span
                          className="h-1.5 w-1.5 rounded-full bg-crimson-text"
                          aria-hidden="true"
                        />
                        {output}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Industries */}
      <section className="lazy-defer bg-subtle py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow="Sector Focus"
              index="05"
              title="Industries We"
              highlight="Power."
            />
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {priorityIndustries.map((industry, idx) => {
              const Icon = industryIconMap[industry.iconName];
              return (
                <Reveal key={industry.name} delay={idx * 45}>
                  <div className="card-lift h-full rounded-2xl bg-card p-6 shadow-rupal-sm">
                    <Icon
                      className="h-6 w-6 text-crimson-text"
                      aria-hidden="true"
                    />
                    <h3 className="mt-4 font-display text-lg font-bold tracking-[-0.015em] text-ink">
                      {industry.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {industry.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10. Insights */}
      <section className="lazy-defer bg-canvas py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <SectionHeader
                eyebrow="Engineering Journal"
                index="06"
                title="Latest"
                highlight="Insights."
              />
              <Link
                href="/insights"
                className="inline-flex shrink-0 items-center gap-2 font-display text-sm font-bold text-ink transition-colors hover:text-crimson-text"
              >
                Read all articles
                <ArrowRight
                  className="h-4 w-4 text-crimson-text"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {insights.slice(0, 3).map((article, idx) => (
              <Reveal key={article.slug} delay={idx * 65}>
                <Link
                  href={`/insights/${article.slug}`}
                  className="card-lift group flex h-full flex-col rounded-2xl bg-card p-7 shadow-rupal-sm"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-crimson-text">
                      {article.category}
                    </span>
                    <span className="font-mono text-[0.7rem] text-muted">
                      {article.readingTime}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold leading-snug tracking-[-0.02em] text-ink transition-colors group-hover:text-crimson-text">
                    {article.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                    {article.excerpt}
                  </p>
                  <div className="mt-6 flex items-center justify-between pt-4 text-xs text-muted shadow-[inset_0_1px_0_var(--divider-subtle)]">
                    <time dateTime={article.publishedAt}>
                      {new Date(article.publishedAt).toLocaleDateString(
                        "en-US",
                        {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        }
                      )}
                    </time>
                    <span className="inline-flex items-center gap-1 font-semibold text-ink group-hover:text-crimson-text">
                      Read article
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 11. FAQs */}
      <section className="lazy-defer bg-subtle py-20 lg:py-24">
        <div className="mx-auto max-w-4xl px-5 sm:px-6 lg:px-8">
          <div className="mb-4 text-center">
            <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-crimson-text">
              <span className="h-px w-6 bg-crimson-text" aria-hidden="true" />
              Common Questions
            </p>
          </div>
          <FaqAccordion heading="Frequently Asked Questions" items={homeFaqs} />
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
