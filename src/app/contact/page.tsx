import React, { Suspense } from "react";
import { Clock, Mail, MapPin, MessageSquare, Phone } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";
import { homeFaqs } from "@/data/company";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ContactForm } from "@/components/contact/ContactForm";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata = buildMetadata({
  title: "Contact & Partner With Us",
  description:
    "Connect with Rupal Technologies Limited in Lagos, Nigeria. Call or WhatsApp +234 703 145 2351, email info@rupaltechnologies.com, or submit your project brief online.",
  path: "/contact",
  keywords: [
    "contact Rupal Technologies Limited",
    "software engineering inquiry Lagos",
    "partner with software agency Nigeria",
    "hire engineering team Lagos",
  ],
});

export default function ContactPage() {
  const contactPageSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: `Contact ${siteConfig.name}`,
    description:
      "Start a software engineering, AI automation, cloud, UI/UX design, consulting, or database engagement with Rupal Technologies Limited.",
    url: `${siteConfig.url}/contact`,
    mainEntity: {
      "@id": `${siteConfig.url}/#organization`,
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
        name: "Contact",
        item: `${siteConfig.url}/contact`,
      },
    ],
  };

  return (
    <>
      <JsonLd data={[contactPageSchema, breadcrumbSchema]} />

      <section className="bg-canvas py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: "Contact" }]}
          />

          <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-crimson-text">
            <span className="h-px w-6 bg-crimson-text" aria-hidden="true" />
            Partner With Us
          </p>
          <h1 className="animate-hero-rise mt-4 max-w-4xl font-display text-4xl font-extrabold tracking-[-0.035em] text-ink sm:text-5xl lg:text-[3.5rem] lg:leading-[1.05]">
            Let&apos;s Build Something Great{" "}
            <span className="text-crimson-text">Together.</span>
          </h1>
          <p className="animate-hero-rise-delay-1 mt-5 max-w-2xl text-lg leading-relaxed text-muted">
            Share your project goals, technical challenge, partnership idea, or
            client review. Our team responds{" "}
            {siteConfig.responseSla.toLowerCase()}.
          </p>
        </div>
      </section>

      <section className="bg-subtle py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <Suspense
                fallback={
                  <div className="skeleton-pulse h-[640px] rounded-2xl p-8" />
                }
              >
                <ContactForm />
              </Suspense>
            </div>

            <aside className="space-y-6 lg:col-span-4">
              <div className="dark-surface rounded-2xl bg-deep-black p-7 text-white shadow-rupal-lg">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#ff4760]">
                  Direct Channels
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold">
                  Reach Us Directly
                </h2>

                <ul className="mt-6 space-y-5 text-sm">
                  <li className="flex items-start gap-3">
                    <span className="rupal-dark-card flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#ff4760]">
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-mono text-[0.68rem] uppercase tracking-[0.1em] text-muted-dark">
                        Location
                      </p>
                      <p className="mt-0.5 font-medium text-white">
                        {siteConfig.headquarters.label}
                      </p>
                      <p className="mt-0.5 text-xs text-muted-dark">
                        Serving Nigeria, Africa &amp; international clients
                      </p>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <span className="rupal-dark-card flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#ff4760]">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-mono text-[0.68rem] uppercase tracking-[0.1em] text-muted-dark">
                        Email
                      </p>
                      <a
                        href={`mailto:${siteConfig.email}`}
                        className="mt-0.5 block break-all font-medium text-white hover:text-[#ff4760]"
                      >
                        {siteConfig.email}
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <span className="rupal-dark-card flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#ff4760]">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-mono text-[0.68rem] uppercase tracking-[0.1em] text-muted-dark">
                        Phone
                      </p>
                      <a
                        href={`tel:${siteConfig.phone}`}
                        className="mt-0.5 block font-medium text-white hover:text-[#ff4760]"
                      >
                        {siteConfig.phoneDisplay}
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <span className="rupal-dark-card flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#ff4760]">
                      <Clock className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-mono text-[0.68rem] uppercase tracking-[0.1em] text-muted-dark">
                        Working Hours
                      </p>
                      <p className="mt-0.5 text-white/90">
                        {siteConfig.officeHours}
                      </p>
                    </div>
                  </li>
                </ul>

                <a
                  href={siteConfig.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-crimson-glow mt-7 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-crimson px-5 py-3 text-sm font-semibold text-white hover:bg-crimson-hover"
                >
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                  Chat on WhatsApp
                </a>
              </div>

              <div className="rounded-2xl bg-card p-7 shadow-rupal-sm">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-crimson-text">
                  What Happens Next
                </p>
                <ol className="mt-4 space-y-3.5 text-sm leading-relaxed text-muted">
                  <li className="flex items-start gap-3">
                    <span className="font-mono text-xs font-bold text-ink">
                      01
                    </span>
                    <span>
                      We review your inquiry and assign a relevant engineering
                      or advisory lead.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-mono text-xs font-bold text-ink">
                      02
                    </span>
                    <span>
                      We reply {siteConfig.responseSla.toLowerCase()} to propose
                      a brief discovery call.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-mono text-xs font-bold text-ink">
                      03
                    </span>
                    <span>
                      You receive a clear scope, recommended approach, timeline,
                      and investment estimate.
                    </span>
                  </li>
                </ol>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="bg-canvas py-20">
        <div className="mx-auto max-w-4xl px-5 sm:px-6 lg:px-8">
          <FaqAccordion
            heading="Engagement FAQs"
            headingId="contact-faq-heading"
            items={homeFaqs}
          />
        </div>
      </section>
    </>
  );
}
