"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { RotateCcw } from "lucide-react";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    console.error("[app-error]", error);
  }, [error]);

  return (
    <section className="flex min-h-[60vh] items-center bg-canvas py-20">
      <div className="mx-auto max-w-xl rounded-2xl bg-card px-6 py-14 text-center shadow-rupal-md sm:px-10">
        <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-crimson-text">
          Unexpected Error
        </p>
        <h1 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.03em] text-ink sm:text-4xl">
          Something went wrong.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted">
          An unexpected issue interrupted loading this page. Please try again or
          return to the homepage.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={reset}
            className="btn-crimson-glow inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-lg bg-crimson px-6 py-3 text-sm font-semibold text-white hover:bg-crimson-hover"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Try Again
          </button>
          <Link
            href="/"
            className="inline-flex min-h-[48px] items-center justify-center rounded-lg bg-subtle px-6 py-3 text-sm font-semibold text-ink shadow-rupal-xs hover:shadow-rupal-sm"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </section>
  );
}
