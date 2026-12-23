import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { getInsightBySlug, insights } from "@/data/insights";
import { getServiceBySlug } from "@/data/services";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { JsonLd } from "@/components/seo/JsonLd";

interface InsightDetailProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return insights.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: InsightDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getInsightBySlug(slug);
  if (!article) {
    return buildMetadata({
      title: "Article Not Found",
      description: "The requested article could not be found.",
      noIndex: true,
    });
  }

  return buildMetadata({
    title: article.metaTitle,
    description: article.metaDescription,
    path: `/insights/${article.slug}`,
    keywords: article.keywords,
    type: "article",
    publishedTime: article.publishedAt,
  });
}

export default async function InsightDetailPage({
  params,
}: InsightDetailProps) {
  const { slug } = await params;
  const article = getInsightBySlug(slug);
  if (!article) notFound();

  const relatedService = getServiceBySlug(article.relatedServiceSlug);
  const otherArticles = insights
    .filter((a) => a.slug !== article.slug)
    .slice(0, 2);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.metaDescription,
    image: `${siteConfig.url}${article.image}`,
    datePublished: article.publishedAt,
    dateModified: article.publishedAt,
    articleSection: article.category,
    author: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    publisher: {
      "@id": `${siteConfig.url}/#organization`,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${siteConfig.url}/insights/${article.slug}`,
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
        name: "Insights",
        item: `${siteConfig.url}/insights`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: article.title,
        item: `${siteConfig.url}/insights/${article.slug}`,
      },
    ],
  };

  return (
    <>
      <JsonLd data={[articleSchema, breadcrumbSchema]} />

      <article className="bg-canvas">
        <header className="bg-canvas py-16 lg:py-20">
          <div className="mx-auto max-w-4xl px-5 sm:px-6 lg:px-8">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Insights", href: "/insights" },
                { label: article.category },
              ]}
            />

            <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
              <span className="rounded-md bg-crimson px-2.5 py-1 font-semibold uppercase tracking-[0.1em] text-white shadow-rupal-crimson">
                {article.category}
              </span>
              <time dateTime={article.publishedAt} className="text-muted">
                {new Date(article.publishedAt).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </time>
              <span className="text-muted" aria-hidden="true">
                ·
              </span>
              <span className="text-muted">{article.readingTime}</span>
            </div>

            <h1 className="animate-hero-rise mt-5 font-display text-3xl font-extrabold tracking-[-0.03em] text-ink sm:text-4xl lg:text-5xl lg:leading-[1.08]">
              {article.title}
            </h1>

            <p className="mt-5 text-lg leading-relaxed text-muted">
              {article.excerpt}
            </p>

            <div className="animate-hero-scale mt-10 overflow-hidden rounded-2xl bg-deep-black shadow-rupal-lg">
              <div className="relative aspect-[16/9] w-full">
                <Image
                  src={article.image}
                  alt={article.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 896px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </header>

        <div className="mx-auto max-w-4xl px-5 pb-16 sm:px-6 lg:px-8 lg:pb-24">
          <aside className="mb-12 rounded-2xl bg-card p-6 shadow-rupal-md sm:p-8">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-crimson-text">
              Key Takeaways
            </h2>
            <ul className="mt-4 space-y-2.5">
              {article.keyTakeaways.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm text-ink sm:text-base"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-crimson-text"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </aside>

          <div className="space-y-12">
            {article.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-ink sm:text-[1.75rem]">
                  {section.heading}
                </h2>
                <div className="mt-4 space-y-4 text-base leading-[1.75] text-ink-secondary sm:text-[1.0625rem]">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                  ))}
                </div>
                {section.bullets && (
                  <ul className="mt-5 space-y-2.5 pl-1">
                    {section.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-3 text-base leading-relaxed text-ink"
                      >
                        <span
                          className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-crimson-text"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {relatedService && (
            <div className="dark-surface mt-16 rounded-2xl bg-deep-black p-8 text-white shadow-rupal-lg">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#ff4760]">
                Related Capability
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold">
                {relatedService.title}
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-dark sm:text-base">
                {relatedService.shortSummary}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href={`/services/${relatedService.slug}`}
                  className="btn-crimson-glow inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-crimson px-5 py-2.5 text-sm font-semibold text-white hover:bg-crimson-hover"
                >
                  Explore {relatedService.shortTitle}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href={`/contact?service=${relatedService.slug}`}
                  className="rupal-dark-card inline-flex min-h-[44px] items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1e1e22]"
                >
                  Talk to Our Team
                </Link>
              </div>
            </div>
          )}

          <div className="mt-12 pt-8 shadow-[inset_0_1px_0_var(--divider-subtle)]">
            <Link
              href="/insights"
              className="inline-flex items-center gap-2 text-sm font-semibold text-ink hover:text-crimson-text"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to all insights
            </Link>
          </div>
        </div>
      </article>

      <section className="bg-subtle py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-ink">
            Continue Reading
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {otherArticles.map((other) => (
              <Link
                key={other.slug}
                href={`/insights/${other.slug}`}
                className="card-lift rounded-2xl bg-card p-6 shadow-rupal-sm"
              >
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-crimson-text">
                  {other.category} · {other.readingTime}
                </span>
                <h3 className="mt-2 font-display text-xl font-bold text-ink">
                  {other.title}
                </h3>
                <p className="mt-2 text-sm text-muted">{other.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
