"use client";

import React, { useEffect, useRef, useState } from "react";

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

/**
 * Choreographed compositor-only scroll reveal (`transform` + `opacity`).
 * SSR-safe and reduced-motion-safe: elements default to visible and only
 * animate smoothly when JS runs and the user permits motion.
 */
export function Reveal({ children, delay = 0, className = "" }: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [state, setState] = useState<"visible" | "hidden">("visible");

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || typeof IntersectionObserver === "undefined") {
      setState("visible");
      return;
    }

    // Only hide if currently below the viewport fold
    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.96) {
      setState("visible");
      return;
    }

    setState("hidden");

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setState("visible");
          observer.unobserve(node);
        }
      },
      { rootMargin: "0px 0px -40px 0px", threshold: 0.08 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-reveal={state}
      style={delay > 0 ? { transitionDelay: `${delay}ms` } : undefined}
      className={`reveal-node ${className}`}
    >
      {children}
    </div>
  );
}
