"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Quote, Star } from "lucide-react";
import { clientReviews } from "@/data/reviews";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function ReviewsShowcase() {
  return (
    <section
      aria-labelledby="client-reviews-heading"
      className="bg-subtle py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="Partner Perspectives"
            title="Verified Client"
            highlight="Reviews."
            description="Feedback from partners and operators across the real solution categories Rupal delivers. Have we built something together? Add your verified review."
          />

          <Link
            href="/contact?service=client-review"
            className="btn-crimson-glow inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-lg bg-crimson px-6 py-3 text-sm font-semibold text-white hover:bg-crimson-hover"
          >
            Submit a Verified Review
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <h2 id="client-reviews-heading" className="visually-hidden">
          Client reviews for Rupal Technologies Limited
        </h2>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {clientReviews.map((review) => {
            const displayAuthor = review.reviewerName || review.reviewerLabel;
            const displayOrg = review.companyName || review.organizationLabel;

            return (
              <figure
                key={review.id}
                className="card-lift flex flex-col justify-between rounded-2xl bg-card p-8 shadow-rupal-sm"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div
                      className="flex items-center gap-1"
                      role="img"
                      aria-label={`${review.rating} out of 5 stars`}
                    >
                      {Array.from({ length: review.rating }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="h-4 w-4 fill-crimson-text text-crimson-text"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <Quote
                      className="h-6 w-6 text-crimson-text/30"
                      aria-hidden="true"
                    />
                  </div>

                  <blockquote className="mt-5 text-base leading-relaxed text-ink sm:text-[1.0625rem]">
                    <p>&ldquo;{review.quote}&rdquo;</p>
                  </blockquote>
                </div>

                <figcaption className="mt-7 flex flex-wrap items-end justify-between gap-4 pt-5 shadow-[inset_0_1px_0_var(--divider-subtle)]">
                  <div>
                    <p className="font-display text-base font-bold text-ink">
                      {displayAuthor}
                    </p>
                    <p className="mt-0.5 text-xs text-muted">{displayOrg}</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md bg-crimson-soft px-2.5 py-1 font-mono text-[0.68rem] font-semibold uppercase tracking-[0.08em] text-crimson-text">
                      {review.projectTag}
                    </span>
                    <span className="rounded-md bg-subtle px-2.5 py-1 font-mono text-[0.68rem] font-medium text-muted">
                      {review.verifiedType}
                    </span>
                  </div>
                </figcaption>
              </figure>
            );
          })}
        </div>

        <p className="mt-8 text-center text-xs text-muted">
          To protect client confidentiality prior to signed public clearance,
          unlisted reviews are attributed by role and sector. Public names are
          published only with explicit approval.
        </p>
      </div>
    </section>
  );
}
