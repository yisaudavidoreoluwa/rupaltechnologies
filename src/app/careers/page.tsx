import React from "react";
import { Mail, MapPin } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { getMailtoUrl, getWhatsAppUrl, siteConfig } from "@/lib/site-config";
import { careerTracks, engineeringPrinciples } from "@/data/company";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { Reveal } from "@/components/ui/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata = buildMetadata({
  title: "Careers & Talent Network",
  description:
    "Connect with Rupal Technologies Limited's engineering and design talent network. Reach out directly via WhatsApp or email.",
  path: "/careers",
  keywords: [
    "software engineering jobs Lagos",
    "tech careers Nigeria",
    "remote engineering roles Africa",
  ],
});

export default function CareersPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
      {
        "@type": "ListItem",
        position: 2,
        name: "Careers",
        item: `${siteConfig.url}/careers`,
      },
    ],
  };

  return (
    <>
      <JsonLd data={breadcrumbSchema} />

      <section className="bg-canvas py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: "Careers" }]}
          />

          <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-crimson-text">
            <span className="h-px w-6 bg-crimson-text" aria-hidden="true" />
            Careers &amp; Talent Network
          </p>
          <h1 className="animate-hero-rise mt-4 max-w-4xl font-display text-4xl font-extrabold tracking-[-0.035em] text-ink sm:text-5xl lg:text-[3.5rem] lg:leading-[1.05]">
            Build Work That{" "}
            <span className="text-crimson-text">Lasts.</span>
          </h1>
          <p className="animate-hero-rise-delay-1 mt-6 max-w-2xl text-lg leading-relaxed text-muted">
            We care deeply about craft, clarity, and shipping real software for
            meaningful problems. Introduce yourself directly via email or
            WhatsApp.
          </p>
        </div>
      </section>

      <section className="dark-surface bg-deep-black py-20 text-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="How We Work"
            title="Engineering"
            highlight="Standards."
            dark
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {engineeringPrinciples.map((principle, idx) => (
              <Reveal key={principle.title} delay={idx * 55}>
                <div className="rupal-dark-card h-full p-6">
                  <h2 className="font-display text-lg font-bold text-white">
                    {principle.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted-dark">
                    {principle.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-subtle py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Talent Network"
            title="Disciplines We"
            highlight="Collaborate With."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {careerTracks.map((track, idx) => (
              <Reveal key={track.id} delay={idx * 60}>
                <div className="card-lift flex h-full flex-col rounded-2xl bg-card p-8 shadow-rupal-sm">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-crimson-text">
                      {track.discipline}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs text-muted">
                      <MapPin
                        className="h-3.5 w-3.5 text-crimson-text"
                        aria-hidden="true"
                      />
                      {track.location}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-bold tracking-[-0.02em] text-ink">
                    {track.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted sm:text-base">
                    {track.summary}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {track.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg bg-subtle px-2.5 py-1 font-mono text-[0.7rem] font-medium text-ink shadow-rupal-xs"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  <div className="mt-7 flex flex-wrap gap-3 pt-5 shadow-[inset_0_1px_0_var(--divider-subtle)]">
                    <a
                      href={getMailtoUrl(`Talent Network: ${track.title}`)}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-ink px-5 py-2.5 text-sm font-semibold text-canvas shadow-rupal-xs transition-all hover:bg-crimson hover:text-white"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      Email Profile
                    </a>
                    <a
                      href={getWhatsAppUrl(
                        `Hello Rupal Technologies Limited, I would like to connect regarding the ${track.title} discipline.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-subtle px-4 py-2.5 text-sm font-semibold text-ink shadow-rupal-xs transition-all hover:text-crimson-text"
                    >
                      <WhatsAppIcon className="h-4 w-4 text-crimson-text" />
                      WhatsApp
                    </a>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        eyebrow="Introduce Yourself"
        headline="Ready to collaborate"
        highlight="with us?"
        primaryLabel="Message on WhatsApp"
        whatsappMessage="Hello Rupal Technologies Limited, I would like to introduce myself for future engineering collaborations."
      />
    </>
  );
}
