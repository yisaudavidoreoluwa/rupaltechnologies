"use client";

import React from "react";
import { useInView } from "@/hooks/useInView";

interface LazySectionProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
  minHeight?: string;
  rootMargin?: string;
  className?: string;
}

/**
 * Reusable viewport lazy-loading container that defers mounting heavy
 * interactive sections until they approach the viewport, reserving space
 * with a refined shadow skeleton to prevent layout shift (CLS).
 */
export function LazySection({
  children,
  fallback,
  minHeight = "320px",
  rootMargin = "240px 0px",
  className = "",
}: LazySectionProps) {
  const { ref, inView } = useInView<HTMLDivElement>({
    rootMargin,
    threshold: 0.01,
    once: true,
  });

  return (
    <div
      ref={ref}
      style={!inView ? { minHeight } : undefined}
      className={className}
    >
      {inView
        ? children
        : fallback ?? (
            <div
              aria-hidden="true"
              className="skeleton-pulse h-full min-h-[280px] w-full rounded-2xl"
            />
          )}
    </div>
  );
}
