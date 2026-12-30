import React from "react";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description:
    "How Rupal Technologies Limited handles privacy, confidentiality, and direct communication inquiries in alignment with NDPA standards.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <section className="bg-canvas py-16 lg:py-24">
      <div className="mx-auto max-w-3xl px-5 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]}
        />

        <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-crimson-text">
          Legal &amp; Data Protection
        </p>
        <h1 className="mt-3 font-display text-4xl font-extrabold tracking-[-0.03em] text-ink">
          Privacy Policy
        </h1>
        <p className="mt-3 font-mono text-xs text-muted">
          Effective Date: December 2026 · {siteConfig.name}
        </p>

        <div className="mt-10 space-y-6 text-base leading-relaxed text-ink-secondary">
          <section className="rounded-2xl bg-card p-7 shadow-rupal-sm">
            <h2 className="font-display text-xl font-bold text-ink">
              1. Overview
            </h2>
            <p className="mt-3">
              {siteConfig.name} (&ldquo;Rupal&rdquo;, &ldquo;we&rdquo;,
              &ldquo;us&rdquo;) respects your privacy and is committed to
              protecting personal information shared when visiting{" "}
              {siteConfig.url} or contacting us directly in alignment with the
              Nigeria Data Protection Act (NDPA).
            </p>
          </section>

          <section className="rounded-2xl bg-card p-7 shadow-rupal-sm">
            <h2 className="font-display text-xl font-bold text-ink">
              2. Direct Communication &amp; Local Preferences
            </h2>
            <p className="mt-3">
              This website does not store contact form submissions in a website
              database. When you choose to connect with us via WhatsApp, mobile
              call, or email, any details you share are used solely to respond
              to your collaboration, project, or inquiry request. Your Light or
              Dark theme preference is stored locally in your browser via{" "}
              <code>localStorage</code> and is never transmitted to our servers.
            </p>
          </section>

          <section className="rounded-2xl bg-card p-7 shadow-rupal-sm">
            <h2 className="font-display text-xl font-bold text-ink">
              3. Confidentiality &amp; Security
            </h2>
            <p className="mt-3">
              All website traffic is served over encrypted HTTPS with hardened
              security headers. We do not sell, rent, or trade personal or
              project information to third parties.
            </p>
          </section>

          <section className="rounded-2xl bg-card p-7 shadow-rupal-sm">
            <h2 className="font-display text-xl font-bold text-ink">
              4. Contact
            </h2>
            <p className="mt-3">
              {siteConfig.name}
              <br />
              {siteConfig.headquarters.label}
              <br />
              Email:{" "}
              <a
                href={`mailto:${siteConfig.email}`}
                className="font-semibold text-crimson-text hover:underline"
              >
                {siteConfig.email}
              </a>
              <br />
              Mobile / WhatsApp:{" "}
              <a
                href={`tel:${siteConfig.phone}`}
                className="font-semibold text-ink hover:text-crimson-text"
              >
                {siteConfig.phoneDisplay}
              </a>
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}
