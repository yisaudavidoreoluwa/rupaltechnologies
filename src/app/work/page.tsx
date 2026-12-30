import React from "react";
import { buildMetadata } from "@/lib/seo";
import { getWhatsAppUrl, siteConfig } from "@/lib/site-config";
import { getCompletedProjects } from "@/lib/github";
import { services } from "@/data/services";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { WorkFilterGrid } from "@/components/work/WorkFilterGrid";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { JsonLd } from "@/components/seo/JsonLd";

export const revalidate = 3600;

export const metadata = buildMetadata({
  title: "Projects — Live & Private Implementations",
  description:
    "Explore all 11 private and public digital platforms engineered by Rupal Technologies Limited, including Rupal, Rupal AI, Rupal Scholar, RupalShield, Rupal Link, Rupal Convene, Kaylight Campus Hub, and CoreJoint.",
  path: "/work",
  keywords: [
    "Rupal Technologies projects",
    "Rupal fintech app",
    "Rupal AI",
    "Rupal Scholar",
    "RupalShield Gadgetshield",
    "Rupal Link",
  ],
});

export default async function WorkPage() {
  const projects = await getCompletedProjects();
  const liveCount = projects.filter((p) => Boolean(p.liveUrl)).length;
  const privateCount = projects.filter((p) => p.visibility === "Private").length;

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
      {
        "@type": "ListItem",
        position: 2,
        name: "Projects",
        item: `${siteConfig.url}/work`,
      },
    ],
  };

  return (
    <>
      <JsonLd data={breadcrumbSchema} />

      <section className="bg-canvas py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: "Projects" }]}
          />

          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-crimson-text">
                <span className="h-px w-6 bg-crimson-text" aria-hidden="true" />
                {projects.length} Implementations · {liveCount} Live Sites ·{" "}
                {privateCount} Private Builds
              </p>
              <h1 className="animate-hero-rise mt-4 max-w-4xl font-display text-4xl font-extrabold tracking-[-0.035em] text-ink sm:text-5xl lg:text-[3.5rem] lg:leading-[1.05]">
                Completed{" "}
                <span className="text-crimson-text">Projects.</span>
              </h1>
              <p className="animate-hero-rise-delay-1 mt-6 max-w-2xl text-lg leading-relaxed text-muted">
                Both our private flagship platforms and live public deployments
                — showcasing direct site links only while keeping proprietary
                source code confidential.
              </p>
            </div>

            <a
              href={getWhatsAppUrl(
                "Hello Rupal Technologies Limited, I would like to request a guided demo or discuss collaborating on a project."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-crimson-glow inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-lg bg-crimson px-6 py-3 text-sm font-semibold text-white hover:bg-crimson-hover"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Request Private Demo
            </a>
          </div>
        </div>
      </section>

      <section className="bg-subtle py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <WorkFilterGrid projects={projects} services={services} />
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
