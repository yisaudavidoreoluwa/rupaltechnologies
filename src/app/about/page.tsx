import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Github,
  Handshake,
  Lightbulb,
  MapPin,
  TrendingUp,
} from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";
import {
  brandPillars,
  engineeringPrinciples,
  whyChooseRupal,
} from "@/data/company";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { Reveal } from "@/components/ui/Reveal";
import { LazyTeamCarousel } from "@/components/sections/HomeLazyIslands";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata = buildMetadata({
  title: "About Rupal Technologies Limited",
  description:
    "Learn about Rupal Technologies Limited, founded by Yisau David Oreoluwa—our mission, core pillars, engineering philosophy, and team in Lagos, Nigeria.",
  path: "/about",
  keywords: [
    "about Rupal Technologies Limited",
    "Yisau David Oreoluwa",
    "software engineering company Lagos Nigeria",
    "technology partner Africa",
  ],
});

const pillarIconMap = {
  Code2,
  Lightbulb,
  TrendingUp,
  Handshake,
};

export default function AboutPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
      {
        "@type": "ListItem",
        position: 2,
        name: "About",
        item: `${siteConfig.url}/about`,
      },
    ],
  };

  return (
    <>
      <JsonLd data={breadcrumbSchema} />

      {/* Hero */}
      <section className="bg-canvas py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: "About" }]}
          />

          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="animate-hero-rise lg:col-span-7">
              <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-crimson-text">
                <span className="h-px w-6 bg-crimson-text" aria-hidden="true" />
                About Rupal Technologies Limited
              </p>
              <h1 className="mt-4 font-display text-4xl font-extrabold tracking-[-0.035em] text-ink sm:text-5xl lg:text-[3.5rem] lg:leading-[1.05]">
                Building Tomorrow.{" "}
                <span className="text-crimson-text">Today.</span>
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
                Founded by{" "}
                <strong className="text-ink">{siteConfig.founder.name}</strong>{" "}
                ({siteConfig.founder.role}), Rupal Technologies Limited is an
                engineering-led technology company headquartered in Lagos,
                Nigeria. We partner with ambitious businesses, institutions, and
                ventures to build software that solves real operational
                challenges without unnecessary complexity.
              </p>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
                Our philosophy is captured in three words:{" "}
                <strong className="text-ink">
                  Technology. Innovation. Impact.
                </strong>{" "}
                Every architecture decision, interface screen, and automation
                workflow is measured by how clearly it serves users and
                strengthens your business over the long term.
              </p>
            </div>

            <div className="animate-hero-scale lg:col-span-5">
              <div className="overflow-hidden rounded-2xl bg-deep-black shadow-rupal-lg">
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src="/images/hq-architecture.jpg"
                    alt="Modern dark-glass corporate headquarters representing Rupal Technologies Limited in Lagos, Nigeria"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex items-center gap-2.5 bg-deep-black px-5 py-4 text-sm text-white">
                  <MapPin
                    className="h-4 w-4 text-[#ff4760]"
                    aria-hidden="true"
                  />
                  <span>{siteConfig.headquarters.label}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Founder & CEO Spotlight */}
      <section className="bg-subtle py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid items-center gap-10 rounded-2xl bg-card p-8 shadow-rupal-md lg:grid-cols-12 lg:p-12">
              <div className="lg:col-span-4">
                <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-deep-black shadow-rupal-md">
                  <Image
                    src="/images/team-founder.jpg"
                    alt="Yisau David Oreoluwa, Founder and CEO of Rupal Technologies Limited"
                    fill
                    loading="lazy"
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover object-top"
                  />
                </div>
              </div>
              <div className="lg:col-span-8">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-crimson-text">
                  Executive Leadership
                </p>
                <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.025em] text-ink sm:text-4xl">
                  {siteConfig.founder.name}
                </h2>
                <p className="mt-1 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                  {siteConfig.founder.role} · {siteConfig.name}
                </p>
                <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
                  &ldquo;I&apos;m a tactical problem solver, innovator, and
                  entrepreneur that builds not just for attention, but to create
                  better solutions to problems.&rdquo;
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <a
                    href={siteConfig.founder.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-ink px-5 py-2.5 text-sm font-semibold text-canvas shadow-rupal-sm transition-colors hover:bg-crimson hover:text-white"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    GitHub Profile
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <Link
                    href="/work"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-subtle px-5 py-2.5 text-sm font-semibold text-ink shadow-rupal-xs transition-all hover:text-crimson-text hover:shadow-rupal-sm"
                  >
                    Explore Shipped Projects
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="dark-surface bg-deep-black py-20 text-white lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            <Reveal>
              <div className="rupal-dark-card h-full p-8 lg:p-10">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#ff4760]">
                  Our Mission
                </p>
                <h2 className="mt-4 font-display text-2xl font-bold tracking-[-0.02em] sm:text-3xl">
                  Engineer reliable software solutions that power businesses and
                  communities.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-muted-dark">
                  We remove technical friction so leaders can launch faster,
                  serve customers better, and operate resilient systems ready
                  for sustained growth.
                </p>
              </div>
            </Reveal>

            <Reveal delay={90}>
              <div className="rupal-dark-card h-full p-8 lg:p-10">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#ff4760]">
                  Our Vision
                </p>
                <h2 className="mt-4 font-display text-2xl font-bold tracking-[-0.02em] sm:text-3xl">
                  Technology without boundaries—trusted across Africa and the
                  world.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-muted-dark">
                  We aim to be a benchmark engineering partner known for
                  architectural clarity, honest advisory, accessible craft, and
                  dependable delivery.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Lazy-Loaded Auto-Sliding Team Carousel */}
      <LazyTeamCarousel />

      {/* 4 Brand Pillars */}
      <section className="bg-subtle py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Brand Foundation"
            index="01"
            title="Four Pillars That"
            highlight="Guide Us."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {brandPillars.map((pillar, idx) => {
              const Icon = pillarIconMap[pillar.iconName];
              return (
                <Reveal key={pillar.title} delay={idx * 60}>
                  <div className="card-lift h-full rounded-2xl bg-card p-7 shadow-rupal-sm">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-crimson text-white shadow-rupal-crimson">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 font-display text-xl font-bold text-ink">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {pillar.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Engineering Principles & Why Choose Rupal */}
      <section className="bg-canvas py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <SectionHeader
                eyebrow="Engineering Culture"
                index="02"
                title="How We"
                highlight="Think & Build."
                description="Strong software organizations protect simplicity, security, and transparency under pressure."
              />
              <div className="mt-10 space-y-5">
                {engineeringPrinciples.map((principle) => (
                  <div
                    key={principle.title}
                    className="rounded-2xl bg-card p-6 shadow-rupal-sm"
                  >
                    <h3 className="font-display text-lg font-bold text-ink">
                      {principle.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {principle.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <SectionHeader
                eyebrow="Our Commitment"
                index="03"
                title="What Partners"
                highlight="Expect."
                description="Every engagement is structured around accountability, open communication, and code you own outright."
              />
              <ul className="mt-10 space-y-4">
                {whyChooseRupal.map((item) => (
                  <li
                    key={item.index}
                    className="flex items-start gap-4 rounded-2xl bg-card p-6 shadow-rupal-sm"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-crimson-text"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-display text-lg font-bold text-ink">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted">
                        {item.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/services"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-ink px-6 py-3 text-sm font-semibold text-canvas shadow-rupal-sm transition-all hover:bg-crimson hover:text-white hover:shadow-rupal-crimson"
                >
                  Explore Services
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/careers"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-card px-6 py-3 text-sm font-semibold text-ink shadow-rupal-xs transition-all hover:shadow-rupal-sm"
                >
                  Join Our Team
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
