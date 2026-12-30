import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Cloud,
  Code2,
  Cpu,
  Database,
  ExternalLink,
  Palette,
  ShieldCheck,
} from "lucide-react";
import { getServiceBySlug, services, type ServiceItem } from "@/data/services";
import { getCompletedProjectBySlug } from "@/lib/github";
import { buildMetadata } from "@/lib/seo";
import { getWhatsAppUrl, siteConfig } from "@/lib/site-config";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { JsonLd } from "@/components/seo/JsonLd";

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

const iconMap: Record<ServiceItem["iconName"], React.ElementType> = {
  Code2,
  Cpu,
  Cloud,
  Palette,
  ShieldCheck,
  Database,
};

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return buildMetadata({
      title: "Service Not Found",
      description: "The requested service could not be found.",
      noIndex: true,
    });
  }

  return buildMetadata({
    title: service.metaTitle,
    description: service.metaDescription,
    path: `/services/${service.slug}`,
    keywords: service.keywords,
  });
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const Icon = iconMap[service.iconName];
  const relatedProject = await getCompletedProjectBySlug(
    service.relatedCaseStudySlug
  );
  const otherServices = services.filter((s) => s.slug !== service.slug);

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    serviceType: service.title,
    description: service.metaDescription,
    url: `${siteConfig.url}/services/${service.slug}`,
    provider: {
      "@id": `${siteConfig.url}/#organization`,
    },
    areaServed: ["Nigeria", "Africa", "Worldwide"],
  };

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
      {
        "@type": "ListItem",
        position: 3,
        name: service.title,
        item: `${siteConfig.url}/services/${service.slug}`,
      },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: service.faqs.map((item) => ({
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
      <JsonLd data={[serviceSchema, breadcrumbSchema, faqSchema]} />

      <section className="bg-canvas py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Services", href: "/services" },
              { label: service.title },
            ]}
          />

          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="animate-hero-rise lg:col-span-7">
              <div className="inline-flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-crimson text-white shadow-rupal-crimson">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-crimson-text">
                  {service.index} · {service.title}
                </span>
              </div>

              <h1 className="mt-5 font-display text-4xl font-extrabold tracking-[-0.035em] text-ink sm:text-5xl lg:leading-[1.06]">
                {service.heroHeadline}
              </h1>

              <div className="mt-6 space-y-4 text-base leading-relaxed text-muted sm:text-lg">
                {service.overview.map((paragraph) => (
                  <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={getWhatsAppUrl(
                    `Hello Rupal Technologies Limited, I would like to discuss ${service.title}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-crimson-glow inline-flex min-h-[52px] items-center gap-2 rounded-lg bg-crimson px-7 py-3.5 text-sm font-semibold text-white hover:bg-crimson-hover"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  Discuss {service.shortTitle}
                </a>
                <Link
                  href="/work"
                  className="inline-flex min-h-[52px] items-center gap-2 rounded-lg bg-card px-6 py-3.5 text-sm font-semibold text-ink shadow-rupal-sm transition-all hover:text-crimson-text hover:shadow-rupal-md"
                >
                  Explore Projects
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="animate-hero-scale lg:col-span-5">
              <div className="overflow-hidden rounded-2xl bg-deep-black shadow-rupal-lg">
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>
                <div className="bg-deep-black px-5 py-4">
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#ff4760]">
                    Core Practice
                  </p>
                  <p className="mt-1 text-sm font-medium text-white">
                    {service.tagline}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-subtle py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="What We Deliver"
            title={service.shortTitle}
            highlight="Capabilities."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {service.capabilities.map((cap, idx) => (
              <div
                key={cap.title}
                className="card-lift rounded-2xl bg-card p-7 shadow-rupal-sm"
              >
                <span className="font-mono text-xs font-semibold text-crimson-text">
                  0{idx + 1}
                </span>
                <h3 className="mt-3 font-display text-lg font-bold tracking-[-0.015em] text-ink">
                  {cap.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {cap.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-canvas py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="rounded-2xl bg-card p-8 shadow-rupal-sm lg:col-span-6">
              <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl">
                Key Deliverables
              </h2>
              <ul className="mt-6 space-y-3.5">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-crimson-text"
                      aria-hidden="true"
                    />
                    <span className="text-base text-ink">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-8 lg:col-span-6">
              <div className="rounded-2xl bg-card p-8 shadow-rupal-sm">
                <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl">
                  Built For
                </h2>
                <ul className="mt-5 space-y-2.5">
                  {service.idealFor.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-muted sm:text-base"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-crimson-text"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl bg-card p-8 shadow-rupal-sm">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                  Core Technologies &amp; Standards
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {service.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg bg-subtle px-3 py-1.5 font-mono text-xs font-medium text-ink shadow-rupal-xs"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {relatedProject && (
        <section className="dark-surface bg-deep-black py-20 text-white">
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#ff4760]">
                  Related Implementation
                </p>
                <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.02em] sm:text-4xl">
                  {relatedProject.title}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-muted-dark">
                  {relatedProject.summary}
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  {relatedProject.liveUrl && (
                    <a
                      href={relatedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-crimson-glow inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-crimson px-6 py-3 text-sm font-semibold text-white hover:bg-crimson-hover"
                    >
                      Visit Live Site
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                  <Link
                    href={`/work/${relatedProject.slug}`}
                    className="rupal-dark-card inline-flex min-h-[48px] items-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold text-white hover:bg-[#1e1e22]"
                  >
                    Overview
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
              <div className="lg:col-span-6">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#141416] shadow-rupal-lg">
                  <Image
                    src={relatedProject.image}
                    alt={relatedProject.imageAlt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="bg-subtle py-20">
        <div className="mx-auto max-w-4xl px-5 sm:px-6 lg:px-8">
          <FaqAccordion
            heading={`${service.shortTitle} FAQs`}
            headingId="service-faq-heading"
            items={service.faqs}
          />
        </div>
      </section>

      <section className="bg-canvas py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-muted">
            Explore Related Capabilities
          </p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {otherServices.map((other) => (
              <Link
                key={other.slug}
                href={`/services/${other.slug}`}
                className="card-lift rounded-xl bg-card px-4 py-3.5 text-sm font-semibold text-ink shadow-rupal-xs hover:text-crimson-text"
              >
                <span className="block font-mono text-[0.65rem] text-muted">
                  {other.index}
                </span>
                <span className="mt-1 block">{other.title}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        eyebrow={`Start with ${service.shortTitle}`}
        whatsappMessage={`Hello Rupal Technologies Limited, I would like to discuss ${service.title}.`}
      />
    </>
  );
}
