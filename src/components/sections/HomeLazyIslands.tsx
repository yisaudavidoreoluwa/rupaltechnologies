"use client";

import React from "react";
import dynamic from "next/dynamic";
import { LazySection } from "@/components/ui/LazySection";

const TeamCarouselDynamic = dynamic(
  () =>
    import("@/components/sections/TeamCarousel").then((m) => m.TeamCarousel),
  {
    ssr: false,
    loading: () => (
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-6 lg:px-8">
        <div className="skeleton-pulse h-[440px] w-full rounded-2xl" />
      </div>
    ),
  }
);

const ReviewsShowcaseDynamic = dynamic(
  () =>
    import("@/components/sections/ReviewsShowcase").then(
      (m) => m.ReviewsShowcase
    ),
  {
    ssr: false,
    loading: () => (
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-6 lg:px-8">
        <div className="skeleton-pulse h-[380px] w-full rounded-2xl" />
      </div>
    ),
  }
);

export function LazyTeamCarousel() {
  return (
    <LazySection
      minHeight="520px"
      fallback={
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-6 lg:px-8">
          <div className="skeleton-pulse h-[440px] w-full rounded-2xl" />
        </div>
      }
    >
      <TeamCarouselDynamic />
    </LazySection>
  );
}

export function LazyReviewsShowcase() {
  return (
    <LazySection
      minHeight="480px"
      fallback={
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-6 lg:px-8">
          <div className="skeleton-pulse h-[380px] w-full rounded-2xl" />
        </div>
      }
    >
      <ReviewsShowcaseDynamic />
    </LazySection>
  );
}
