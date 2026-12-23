import React from "react";
import { ArrowUpRight, Github } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";
import { getCompletedProjects } from "@/lib/github";
import { services } from "@/data/services";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { WorkFilterGrid } from "@/components/work/WorkFilterGrid";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { JsonLd } from "@/components/seo/JsonLd";

export const revalidate = 3600;

export const metadata = buildMetadata({
  title: "Completed Projects — GitHub Portfolio & Live Shipments",
  description:
    "Explore every shipped software project from Rupal Technologies Limited's GitHub portfolio (github.com/yisaudavidoreoluwa), including RupalShield (GadgetShield), Black Hat MD, Rupal Portfolio, and RupalLib.",
  path: "/work",
  keywords: [
    "Rupal Technologies GitHub projects",
    "Gadgetshield RupalShield",
    "yisaudavidoreoluwa repositories",
    "live software portfolio Nigeria",
  ],
});

export default async function WorkPage() {
  const projects = await getCompletedProjects();

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
      {
        "@type": "ListItem",
        position: 2,
        name: "Work",
        item: `${siteConfig.url}/work`,
      },
    ],
  };

  return (
    <>
      <JsonLd data={breadcrumbSchema} />

      <section className="bg-canvas py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Work" }]} />

          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-crimson-text">
                <span className="h-px w-6 bg-crimson-text" aria-hidden="true" />
                Live GitHub Portfolio
              </p>
              <h1 className="animate-hero-rise mt-4 max-w-4xl font-display text-4xl font-extrabold tracking-[-0.035em] text-ink sm:text-5xl lg:text-[3.5rem] lg:leading-[1.05]">
                Completed{" "}
                <span className="text-crimson-text">Projects.</span>
              </h1>
              <p className="animate-hero-rise-delay-1 mt-6 max-w-2xl text-lg leading-relaxed text-muted">
                Every public repository shipped by{" "}
                <strong className="text-ink">{siteConfig.founder.name}</strong>{" "}
                and Rupal Technologies Limited—synced directly from GitHub with
                live deployment previews and inspectable source code.
              </p>
            </div>

            <a
              href={siteConfig.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-lg bg-ink px-5 py-3 text-sm font-semibold text-canvas shadow-rupal-sm transition-all hover:bg-crimson hover:text-white hover:shadow-rupal-crimson"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              Visit @{siteConfig.githubUsername}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section className="bg-subtle py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <WorkFilterGrid projects={projects} services={services} />
        </div>
      </section>

      <CtaBanner
        eyebrow="Start Your Build"
        headline="Ready to ship your next"
        highlight="product?"
        primaryLabel="Request a Consultation"
        primaryHref="/contact"
      />
    </>
  );
}
