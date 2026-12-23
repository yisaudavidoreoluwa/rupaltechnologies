import React from "react";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description:
    "How Rupal Technologies Limited collects, uses, protects, and manages personal data submitted through this website in alignment with NDPA and global privacy standards.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-3xl px-5 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]}
        />

        <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-crimson">
          Legal &amp; Data Protection
        </p>
        <h1 className="mt-3 font-display text-4xl font-extrabold tracking-[-0.03em] text-deep-black">
          Privacy Policy
        </h1>
        <p className="mt-3 font-mono text-xs text-muted">
          Effective Date: December 2026 · {siteConfig.name}
        </p>

        <div className="mt-10 space-y-8 text-base leading-relaxed text-zinc-700">
          <section>
            <h2 className="font-display text-xl font-bold text-deep-black">
              1. Overview
            </h2>
            <p className="mt-3">
              {siteConfig.name} (&ldquo;Rupal&rdquo;, &ldquo;we&rdquo;,
              &ldquo;us&rdquo;) respects your privacy and is committed to
              protecting personal information collected through{" "}
              {siteConfig.url}. This policy outlines how we collect, process,
              and safeguard your information in alignment with the Nigeria Data
              Protection Act (NDPA) and international privacy best practices.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-deep-black">
              2. Information We Collect
            </h2>
            <p className="mt-3">
              When you submit an inquiry through our contact or talent network
              forms, we collect the details you voluntarily provide, such as
              your full name, work email address, phone or WhatsApp number,
              company name, selected service, timeline, budget range, and
              message contents.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-deep-black">
              3. How We Use Your Information
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>To respond to project, consulting, and partnership inquiries.</li>
              <li>To evaluate talent network submissions for relevant roles.</li>
              <li>To protect our website against spam, abuse, and security threats.</li>
              <li>To fulfill applicable legal and regulatory obligations.</li>
            </ul>
            <p className="mt-3">
              We do not sell, rent, or trade your personal information to third
              parties.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-deep-black">
              4. Data Security &amp; Retention
            </h2>
            <p className="mt-3">
              We use encrypted HTTPS transport, strict server-side input
              validation, and access-controlled email delivery providers to
              protect inquiries submitted on this site. Inquiry records are
              retained only for as long as needed to support our communication,
              potential engagement, or legal record-keeping obligations.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-deep-black">
              5. Your Rights
            </h2>
            <p className="mt-3">
              Depending on your jurisdiction, you may request access to,
              correction of, or deletion of personal data we hold about you. To
              exercise these rights, contact us at{" "}
              <a
                href={`mailto:${siteConfig.email}`}
                className="font-semibold text-crimson underline underline-offset-2"
              >
                {siteConfig.email}
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-deep-black">
              6. Contact
            </h2>
            <p className="mt-3">
              {siteConfig.name}
              <br />
              {siteConfig.headquarters.label}
              <br />
              Email:{" "}
              <a
                href={`mailto:${siteConfig.email}`}
                className="font-semibold text-crimson hover:underline"
              >
                {siteConfig.email}
              </a>
              <br />
              Phone:{" "}
              <a
                href={`tel:${siteConfig.phone}`}
                className="font-semibold text-deep-black hover:text-crimson"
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
