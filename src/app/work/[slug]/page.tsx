import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Lock,
  Mail,
} from "lucide-react";
import { curatedProjects } from "@/data/projects";
import { getCompletedProjectBySlug, getCompletedProjects } from "@/lib/github";
import { getRelatedServices } from "@/data/services";
import { buildMetadata } from "@/lib/seo";
import { getMailtoUrl, getWhatsAppUrl, siteConfig } from "@/lib/site-config";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { JsonLd } from "@/components/seo/JsonLd";

export const revalidate = 3600;
export const dynamicParams = true;

interface WorkDetailProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return curatedProjects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: WorkDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getCompletedProjectBySlug(slug);
  if (!project) {
    return buildMetadata({
      title: "Project Not Found",
      description: "The requested project could not be found.",
      noIndex: true,
    });
  }

  return buildMetadata({
    title: `${project.title} — ${project.clientCategory}`,
    description: project.summary,
    path: `/work/${project.slug}`,
    keywords: [
      project.industry,
      project.title,
      project.language,
      ...project.techStack,
    ],
  });
}

export default async function WorkDetailPage({ params }: WorkDetailProps) {
  const { slug } = await params;
  const allProjects = await getCompletedProjects();
  const project = allProjects.find(
    (p) => p.slug.toLowerCase() === slug.toLowerCase()
  );
  if (!project) notFound();

  const relatedServices = getRelatedServices(project.services);
  const currentIndex = allProjects.findIndex((c) => c.slug === project.slug);
  const nextProject = allProjects[(currentIndex + 1) % allProjects.length];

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
      {
        "@type": "ListItem",
        position: 3,
        name: project.title,
        item: `${siteConfig.url}/work/${project.slug}`,
      },
    ],
  };

  return (
    <>
      <JsonLd data={breadcrumbSchema} />

      <section className="bg-canvas py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Projects", href: "/work" },
              { label: project.title },
            ]}
          />

          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-md bg-deep-black px-3 py-1 font-mono text-[0.7rem] font-semibold uppercase tracking-[0.1em] text-white">
              {project.visibility === "Private" && (
                <Lock className="h-3 w-3 text-[#ff4760]" aria-hidden="true" />
              )}
              {project.visibility}
            </span>
            <span className="rounded-md bg-crimson px-3 py-1 font-mono text-[0.7rem] font-semibold uppercase tracking-[0.1em] text-white shadow-rupal-crimson">
              {project.statusLabel}
            </span>
            <span className="font-mono text-xs text-muted">
              · {project.language}
            </span>
          </div>

          <h1 className="animate-hero-rise mt-5 font-display text-4xl font-extrabold tracking-[-0.035em] text-ink sm:text-5xl lg:text-[3.5rem] lg:leading-[1.05]">
            {project.title}
          </h1>
          <p className="mt-2 font-display text-xl font-medium text-crimson-text">
            {project.clientCategory}
          </p>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted">
            {project.summary}
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-crimson-glow inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-crimson px-6 py-3 text-sm font-semibold text-white hover:bg-crimson-hover"
              >
                Visit Live Site
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : (
              <a
                href={getWhatsAppUrl(
                  `Hello Rupal Technologies Limited, I would like to request a live demo of ${project.title}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-crimson-glow inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-crimson px-6 py-3 text-sm font-semibold text-white hover:bg-crimson-hover"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Request Live Demo
              </a>
            )}
            <a
              href={getMailtoUrl(`Collaboration Inquiry: ${project.title}`)}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-card px-6 py-3 text-sm font-semibold text-ink shadow-rupal-sm transition-all hover:bg-ink hover:text-canvas"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              Collaborate on This
            </a>
          </div>

          <div className="animate-hero-scale mt-10 overflow-hidden rounded-2xl bg-deep-black shadow-rupal-lg">
            <div className="relative aspect-[16/9] max-h-[540px] w-full">
              <Image
                src={project.image}
                alt={project.imageAlt}
                fill
                priority
                sizes="(max-width: 1280px) 100vw, 1200px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="dark-surface bg-deep-black py-14 text-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-3">
            {project.outcomes.map((outcome) => (
              <div key={outcome.label} className="rupal-dark-card p-6">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#ff4760]">
                  {outcome.label}
                </p>
                <p className="mt-1.5 font-display text-2xl font-bold text-white">
                  {outcome.value}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-dark">
                  {outcome.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-canvas py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="space-y-10 lg:col-span-8">
              <div>
                <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl">
                  The Operational Challenge
                </h2>
                <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
                  {project.challenge}
                </p>
              </div>

              <div>
                <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl">
                  Our Engineering Solution
                </h2>
                <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
                  {project.solution}
                </p>
              </div>

              <div>
                <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl">
                  Key Architecture Highlights
                </h2>
                <ul className="mt-5 space-y-3.5">
                  {project.architectureHighlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-3 rounded-xl bg-card p-4 shadow-rupal-xs"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-crimson-text"
                        aria-hidden="true"
                      />
                      <span className="text-base leading-relaxed text-ink">
                        {highlight}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <aside className="space-y-6 lg:col-span-4">
              <div className="rounded-2xl bg-card p-6 shadow-rupal-sm">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                  Related Disciplines
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {relatedServices.map((service) => (
                    <li key={service.slug}>
                      <Link
                        href={`/services/${service.slug}`}
                        className="flex items-center justify-between rounded-xl bg-subtle px-4 py-3 text-sm font-semibold text-ink shadow-rupal-xs transition-all hover:text-crimson-text hover:shadow-rupal-sm"
                      >
                        {service.title}
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl bg-card p-6 shadow-rupal-sm">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                  Core Stack
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg bg-subtle px-3 py-1.5 font-mono text-xs font-medium text-ink shadow-rupal-xs"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="dark-surface rounded-2xl bg-deep-black p-6 text-white shadow-rupal-md">
                <p className="font-display text-lg font-bold">
                  Interested in {project.title}?
                </p>
                <p className="mt-2 text-sm text-muted-dark">
                  Connect directly for partnerships, licensing, private demos,
                  or custom builds inspired by this platform.
                </p>
                <a
                  href={getWhatsAppUrl(
                    `Hello Rupal Technologies Limited, I am interested in ${project.title}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-crimson-glow mt-5 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-crimson px-5 py-2.5 text-sm font-semibold text-white hover:bg-crimson-hover"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  Chat on WhatsApp
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="bg-subtle py-12">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-5 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 text-sm font-semibold text-ink hover:text-crimson-text"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            All Projects
          </Link>
          <Link
            href={`/work/${nextProject.slug}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-ink hover:text-crimson-text"
          >
            Next: {nextProject.title}
            <ArrowRight
              className="h-4 w-4 text-crimson-text"
              aria-hidden="true"
            />
          </Link>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
