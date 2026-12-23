import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";
import { insights } from "@/data/insights";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { Reveal } from "@/components/ui/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata = buildMetadata({
  title: "Insights — Engineering Journal & Technology Perspectives",
  description:
    "In-depth technical articles from Rupal Technologies Limited covering resilient software engineering, practical AI automation, cloud modernization, and database reliability.",
  path: "/insights",
  keywords: [
    "software engineering blog",
    "AI automation insights",
    "cloud architecture articles",
    "database engineering guides",
  ],
});

export default function InsightsPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
      {
        "@type": "ListItem",
        position: 2,
        name: "Insights",
        item: `${siteConfig.url}/insights`,
      },
    ],
  };

  return (
    <>
      <JsonLd data={breadcrumbSchema} />

      <section className="bg-canvas py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: "Insights" }]}
          />

          <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-crimson-text">
            <span className="h-px w-6 bg-crimson-text" aria-hidden="true" />
            Engineering Journal
          </p>
          <h1 className="animate-hero-rise mt-4 max-w-4xl font-display text-4xl font-extrabold tracking-[-0.035em] text-ink sm:text-5xl lg:text-[3.5rem] lg:leading-[1.05]">
            Perspectives on{" "}
            <span className="text-crimson-text">Modern Engineering.</span>
          </h1>
          <p className="animate-hero-rise-delay-1 mt-6 max-w-2xl text-lg leading-relaxed text-muted">
            Actionable guides and architectural thinking on building resilient
            software, practical automation, secure cloud foundations, and
            trustworthy data systems.
          </p>
        </div>
      </section>

      <section className="bg-subtle py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            {insights.map((article, idx) => (
              <Reveal key={article.slug} delay={idx * 65}>
                <Link
                  href={`/insights/${article.slug}`}
                  className="card-lift image-zoom-hover group flex h-full flex-col overflow-hidden rounded-2xl bg-card shadow-rupal-md"
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-deep-black">
                    <Image
                      src={article.image}
                      alt={article.imageAlt}
                      fill
                      loading="lazy"
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                    />
                    <span className="absolute left-4 top-4 rounded-md bg-deep-black/90 px-2.5 py-1 font-mono text-[0.7rem] font-semibold uppercase tracking-[0.1em] text-white">
                      {article.category}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-7">
                    <div className="flex items-center gap-3 font-mono text-xs text-muted">
                      <time dateTime={article.publishedAt}>
                        {new Date(article.publishedAt).toLocaleDateString(
                          "en-US",
                          {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          }
                        )}
                      </time>
                      <span aria-hidden="true">·</span>
                      <span>{article.readingTime}</span>
                    </div>

                    <h2 className="mt-3 font-display text-2xl font-bold leading-snug tracking-[-0.02em] text-ink transition-colors group-hover:text-crimson-text">
                      {article.title}
                    </h2>

                    <p className="mt-3 flex-1 text-sm leading-relaxed text-muted sm:text-base">
                      {article.excerpt}
                    </p>

                    <span className="mt-6 inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-ink shadow-[inset_0_1px_0_var(--divider-subtle)] group-hover:text-crimson-text">
                      Read article
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
