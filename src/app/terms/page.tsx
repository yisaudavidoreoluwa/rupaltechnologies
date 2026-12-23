import React from "react";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const metadata = buildMetadata({
  title: "Terms of Service",
  description:
    "Terms governing access to and use of the Rupal Technologies Limited corporate website and informational resources.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <section className="bg-canvas py-16 lg:py-24">
      <div className="mx-auto max-w-3xl px-5 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[{ label: "Home", href: "/" }, { label: "Terms of Service" }]}
        />

        <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-crimson-text">
          Legal Terms
        </p>
        <h1 className="mt-3 font-display text-4xl font-extrabold tracking-[-0.03em] text-ink">
          Terms of Service
        </h1>
        <p className="mt-3 font-mono text-xs text-muted">
          Effective Date: December 2026 · {siteConfig.name}
        </p>

        <div className="mt-10 space-y-6 text-base leading-relaxed text-ink-secondary">
          <section className="rounded-2xl bg-card p-7 shadow-rupal-sm">
            <h2 className="font-display text-xl font-bold text-ink">
              1. Acceptance of Terms
            </h2>
            <p className="mt-3">
              By accessing {siteConfig.url}, you agree to be bound by these
              Terms of Service and all applicable laws and regulations. If you
              do not agree with any part of these terms, please refrain from
              using this website.
            </p>
          </section>

          <section className="rounded-2xl bg-card p-7 shadow-rupal-sm">
            <h2 className="font-display text-xl font-bold text-ink">
              2. Informational Purpose
            </h2>
            <p className="mt-3">
              All content on this website—including service descriptions,
              completed project summaries, and engineering articles—is provided
              for general informational purposes only. Specific project scopes,
              service-level commitments, intellectual property transfers, and
              pricing are governed exclusively by executed written agreements
              between {siteConfig.name} and its clients.
            </p>
          </section>

          <section className="rounded-2xl bg-card p-7 shadow-rupal-sm">
            <h2 className="font-display text-xl font-bold text-ink">
              3. Intellectual Property
            </h2>
            <p className="mt-3">
              Unless otherwise stated, the branding, logo mark, text, graphics,
              layout, and original editorial content on this website are the
              intellectual property of {siteConfig.name}. You may not reproduce,
              republish, or redistribute site materials without prior written
              consent.
            </p>
          </section>

          <section className="rounded-2xl bg-card p-7 shadow-rupal-sm">
            <h2 className="font-display text-xl font-bold text-ink">
              4. Acceptable Use
            </h2>
            <p className="mt-3">
              You agree not to attempt unauthorized access to any portion of
              this website, submit malicious or fraudulent inquiries, or disrupt
              website availability or security controls.
            </p>
          </section>

          <section className="rounded-2xl bg-card p-7 shadow-rupal-sm">
            <h2 className="font-display text-xl font-bold text-ink">
              5. Limitation of Liability &amp; Governing Law
            </h2>
            <p className="mt-3">
              To the fullest extent permitted by law, {siteConfig.name} shall
              not be liable for indirect or consequential damages arising from
              the use of this informational website. These terms are governed by
              the laws of the Federal Republic of Nigeria.
            </p>
          </section>

          <section className="rounded-2xl bg-card p-7 shadow-rupal-sm">
            <h2 className="font-display text-xl font-bold text-ink">
              6. Inquiries
            </h2>
            <p className="mt-3">
              Questions regarding these terms may be sent to{" "}
              <a
                href={`mailto:${siteConfig.email}`}
                className="font-semibold text-crimson-text underline underline-offset-2"
              >
                {siteConfig.email}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}
