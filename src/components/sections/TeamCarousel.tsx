"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Github,
  Pause,
  Play,
} from "lucide-react";
import { teamMembers } from "@/data/team";
import { SectionHeader } from "@/components/ui/SectionHeader";

const AUTO_SLIDE_MS = 4500;

/**
 * Accessible auto-sliding Team Carousel following Modern Web Guidance:
 * - Native horizontal scroll-snap track with `overscroll-behavior-x: contain`.
 * - Auto-advances every 4.5s, pauses on hover, focus, or reduced-motion.
 * - Explicit Pause/Play button (WCAG 2.2.2), Previous/Next shadow buttons,
 *   slide indicators using width + fill (never color alone), and live status.
 */
export function TeamCarousel() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [prefersReduced, setPrefersReduced] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const userInteractedRef = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReduced(mq.matches);
    const handler = (event: MediaQueryListEvent) =>
      setPrefersReduced(event.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const scrollToSlide = useCallback(
    (index: number, announce = true) => {
      const track = trackRef.current;
      if (!track) return;
      const total = teamMembers.length;
      const target = ((index % total) + total) % total;
      const slide = track.children[target] as HTMLElement | undefined;
      if (!slide) return;

      const left = slide.offsetLeft - track.offsetLeft;
      track.scrollTo({
        left,
        behavior: prefersReduced ? "auto" : "smooth",
      });
      setActiveIndex(target);
      if (announce) {
        const member = teamMembers[target];
        setAnnouncement(
          `Slide ${target + 1} of ${total}: ${member.name}, ${member.role}`
        );
      }
    },
    [prefersReduced]
  );

  // Sync active index when user scrolls/swipes natively
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let timer: ReturnType<typeof setTimeout> | undefined;
    const onScroll = () => {
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => {
        const children = Array.from(track.children) as HTMLElement[];
        const scrollLeft = track.scrollLeft;
        let closest = 0;
        let minDiff = Infinity;
        children.forEach((child, idx) => {
          const diff = Math.abs(child.offsetLeft - track.offsetLeft - scrollLeft);
          if (diff < minDiff) {
            minDiff = diff;
            closest = idx;
          }
        });
        setActiveIndex(closest);
        if (userInteractedRef.current) {
          const member = teamMembers[closest];
          setAnnouncement(
            `Slide ${closest + 1} of ${teamMembers.length}: ${member.name}, ${member.role}`
          );
          userInteractedRef.current = false;
        }
      }, 120);
    };

    track.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      track.removeEventListener("scroll", onScroll);
      if (timer) clearTimeout(timer);
    };
  }, []);

  // Auto-slide interval
  useEffect(() => {
    if (isPaused || isHovering || isFocused || prefersReduced) return;
    const id = window.setInterval(() => {
      scrollToSlide(activeIndex + 1, false);
    }, AUTO_SLIDE_MS);
    return () => window.clearInterval(id);
  }, [activeIndex, isPaused, isHovering, isFocused, prefersReduced, scrollToSlide]);

  const handleManualNav = (index: number) => {
    userInteractedRef.current = true;
    scrollToSlide(index, true);
  };

  return (
    <section
      aria-roledescription="carousel"
      aria-label="The team behind Rupal Technologies Limited"
      className="bg-canvas py-20 lg:py-28"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      onFocus={() => setIsFocused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) {
          setIsFocused(false);
        }
      }}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="Leadership & Practices"
            title="The Team Behind"
            highlight="Rupal."
            description="Led by Founder & CEO Yisau David Oreoluwa alongside multidisciplinary engineering, AI, cloud, and product design leads dedicated to lasting craft."
          />

          {/* Controls */}
          <div className="flex items-center gap-3 self-start lg:self-end">
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-label={isPaused ? "Resume auto-slide" : "Pause auto-slide"}
              className="inline-flex h-11 items-center gap-2 rounded-full bg-card px-4 text-xs font-semibold uppercase tracking-[0.1em] text-ink shadow-rupal-xs transition-all hover:text-crimson-text hover:shadow-rupal-sm"
            >
              {isPaused ? (
                <>
                  <Play className="h-3.5 w-3.5 text-crimson-text" aria-hidden="true" />
                  Play
                </>
              ) : (
                <>
                  <Pause className="h-3.5 w-3.5 text-crimson-text" aria-hidden="true" />
                  Pause
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => handleManualNav(activeIndex - 1)}
              aria-label="Previous team slide"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-card text-ink shadow-rupal-xs transition-all hover:bg-crimson hover:text-white hover:shadow-rupal-crimson"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => handleManualNav(activeIndex + 1)}
              aria-label="Next team slide"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-card text-ink shadow-rupal-xs transition-all hover:bg-crimson hover:text-white hover:shadow-rupal-crimson"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Scroll-snap horizontal track */}
        <div
          ref={trackRef}
          tabIndex={0}
          role="group"
          aria-label="Team slides"
          className="carousel-track mt-12 pb-6 pt-2"
        >
          {teamMembers.map((member, idx) => {
            const isCurrent = idx === activeIndex;
            return (
              <article
                key={member.id}
                role="group"
                aria-roledescription="slide"
                aria-label={`${idx + 1} of ${teamMembers.length}: ${member.name}`}
                className={`card-lift group flex w-[85%] shrink-0 snap-start flex-col overflow-hidden rounded-2xl bg-card shadow-rupal-md sm:w-[46%] lg:w-[32%] ${
                  isCurrent ? "shadow-rupal-hover" : ""
                }`}
              >
                <div className="relative aspect-[4/4.3] w-full overflow-hidden bg-deep-black">
                  <Image
                    src={member.image}
                    alt={member.imageAlt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 640px) 85vw, (max-width: 1024px) 46vw, 32vw"
                    className="object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                  />
                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0b0b0b]/85 via-[#0b0b0b]/30 to-transparent"
                    aria-hidden="true"
                  />
                  {member.isFounder && (
                    <span className="absolute left-4 top-4 rounded-full bg-crimson px-3 py-1 font-mono text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-white shadow-rupal-crimson">
                      Founder &amp; CEO
                    </span>
                  )}
                  <span className="absolute bottom-4 left-4 font-mono text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-white/90">
                    {member.department}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-ink">
                    {member.name}
                  </h3>
                  <p className="mt-1 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-crimson-text">
                    {member.role}
                  </p>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                    {member.bio}
                  </p>

                  {member.githubUrl && (
                    <div className="mt-5 pt-2">
                      <a
                        href={member.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-subtle px-3.5 py-2 text-xs font-semibold text-ink shadow-rupal-xs transition-all hover:bg-crimson hover:text-white"
                      >
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        GitHub Profile
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {/* Slide marker indicators (width + fill, never color alone) */}
        <nav
          aria-label="Choose a team member slide"
          className="mt-4 flex items-center justify-center gap-2.5"
        >
          {teamMembers.map((member, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={member.id}
                type="button"
                onClick={() => handleManualNav(idx)}
                aria-current={active ? "true" : undefined}
                aria-label={`Show slide ${idx + 1}: ${member.name}`}
                className="flex h-6 min-w-[24px] cursor-pointer items-center justify-center"
              >
                <span
                  className={`block h-2 rounded-full transition-all duration-300 ${
                    active
                      ? "w-8 bg-crimson shadow-rupal-crimson"
                      : "w-2 bg-muted/40 hover:bg-ink/70"
                  }`}
                />
              </button>
            );
          })}
        </nav>

        <p className="visually-hidden" role="status" aria-live="polite">
          {announcement}
        </p>
      </div>
    </section>
  );
}
