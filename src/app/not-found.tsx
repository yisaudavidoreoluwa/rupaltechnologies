import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[65vh] items-center bg-canvas py-20">
      <div className="mx-auto max-w-2xl rounded-2xl bg-card px-6 py-14 text-center shadow-rupal-md sm:px-10">
        <p className="font-mono text-sm font-bold uppercase tracking-[0.2em] text-crimson-text">
          404 · Page Not Found
        </p>
        <h1 className="mt-4 font-display text-4xl font-extrabold tracking-[-0.03em] text-ink sm:text-5xl">
          This page couldn&apos;t be found.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
          The link may have moved or been updated. Explore our core services or
          return to the homepage.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-ink px-6 py-3 text-sm font-semibold text-canvas shadow-rupal-sm transition-colors hover:bg-crimson hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Return Home
          </Link>
          <Link
            href="/contact"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-subtle px-6 py-3 text-sm font-semibold text-ink shadow-rupal-xs transition-all hover:text-crimson-text hover:shadow-rupal-sm"
          >
            Contact Us
            <ArrowRight className="h-4 w-4 text-crimson-text" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
