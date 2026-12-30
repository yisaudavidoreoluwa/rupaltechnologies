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
        <div className="skeleton-pulse h-[420px] w-full rounded-2xl" />
      </div>
    ),
  }
);

const CollaborationHubDynamic = dynamic(
  () =>
    import("@/components/sections/CollaborationHub").then(
      (m) => m.CollaborationHub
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
      minHeight="480px"
      fallback={
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-6 lg:px-8">
          <div className="skeleton-pulse h-[420px] w-full rounded-2xl" />
        </div>
      }
    >
      <TeamCarouselDynamic />
    </LazySection>
  );
}

export function LazyCollaborationHub() {
  return (
    <LazySection
      minHeight="460px"
      fallback={
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-6 lg:px-8">
          <div className="skeleton-pulse h-[380px] w-full rounded-2xl" />
        </div>
      }
    >
      <CollaborationHubDynamic />
    </LazySection>
  );
}
