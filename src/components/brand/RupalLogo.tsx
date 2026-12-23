import React from "react";
import { siteConfig } from "@/lib/site-config";

interface RupalLogoProps {
  variant?: "auto" | "light" | "dark";
  showTagline?: boolean;
  tagline?: string;
  markOnly?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}

/**
 * Precision vector recreation of the Rupal Technologies Limited brand mark.
 * Supports `variant="auto"` to seamlessly adapt between Light and Dark themes.
 */
export function RupalLogo({
  variant = "auto",
  showTagline = false,
  tagline = siteConfig.secondaryTagline,
  markOnly = false,
  size = "md",
  className = "",
}: RupalLogoProps) {
  const isAuto = variant === "auto";
  const isDark = variant === "dark";

  const primaryText = isAuto
    ? "logo-word"
    : isDark
    ? "text-white"
    : "text-[#0B0B0B]";
  const subText = isAuto
    ? "logo-sub"
    : isDark
    ? "text-[#D4D4D8]"
    : "text-[#27272A]";
  const dividerColor = isAuto
    ? "logo-divider"
    : isDark
    ? "bg-white/40"
    : "bg-[#0B0B0B]/80";

  const markSizes = {
    sm: "h-8 w-8",
    md: "h-10 w-10",
    lg: "h-12 w-12",
  };

  const wordmarkSizes = {
    sm: "text-[1.125rem] tracking-[0.14em]",
    md: "text-[1.375rem] tracking-[0.14em]",
    lg: "text-[1.75rem] tracking-[0.14em]",
  };

  const subSizes = {
    sm: "text-[0.475rem] tracking-[0.23em]",
    md: "text-[0.55rem] tracking-[0.25em]",
    lg: "text-[0.675rem] tracking-[0.26em]",
  };

  const swooshColor = isDark ? "#FFFFFF" : "#0B0B0B";
  const redFill = isDark ? "#FF334E" : "#B3001B";

  const svgMark = (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${markSizes[size]} shrink-0`}
      aria-hidden="true"
    >
      <path
        d="M8 10H36.5C47.5 10 54.5 15.8 54.5 24.8C54.5 31.8 50.1 36.8 42.5 38.6L55.5 55H41.8L29.8 39.2H22.2V29.8H35.4C39.9 29.8 42.6 27.9 42.6 24.6C42.6 21.4 39.9 19.6 35.4 19.6H19.4L8 10Z"
        className={isAuto ? "logo-red" : undefined}
        fill={isAuto ? undefined : redFill}
      />
      <path
        d="M8 55V37.6C12.2 31.5 19.2 26.8 27.2 24.2L22.2 32.8V55H8Z"
        className={isAuto ? "logo-red" : undefined}
        fill={isAuto ? undefined : redFill}
      />
      <path
        d="M5 51.5C12.2 35.8 29.5 25.5 56 22.8C34.2 28.4 19.8 37.8 11.8 51.5H5Z"
        className={isAuto ? "logo-swoosh" : undefined}
        fill={isAuto ? undefined : swooshColor}
      />
      <path
        d="M4.2 52.8C11.4 36.1 28.2 24.8 58 21.5C36.8 25.2 19.5 34.8 9.2 52.8H4.2Z"
        className={isAuto ? "logo-red" : undefined}
        fill={isAuto ? undefined : redFill}
        opacity="0.9"
      />
      <path
        d="M8.5 50.8C16.2 36.2 32 26.6 56.5 22.6C35 28.1 21 37.6 13.4 50.8H8.5Z"
        className={isAuto ? "logo-swoosh" : undefined}
        fill={isAuto ? undefined : swooshColor}
      />
    </svg>
  );

  if (markOnly) {
    return (
      <span
        className={`inline-flex items-center ${isAuto ? "rupal-logo-auto" : ""} ${className}`}
      >
        {svgMark}
        <span className="visually-hidden">{siteConfig.name}</span>
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-3 select-none ${
        isAuto ? "rupal-logo-auto" : ""
      } ${className}`}
    >
      {svgMark}
      <span
        className={`block ${
          size === "sm" ? "h-7" : size === "lg" ? "h-11" : "h-9"
        } w-px ${dividerColor} shrink-0`}
        aria-hidden="true"
      />
      <span className="flex flex-col leading-none">
        <span
          className={`font-display font-extrabold uppercase ${primaryText} ${wordmarkSizes[size]} leading-[0.95]`}
        >
          RUPAL
        </span>
        <span
          className={`mt-1 font-display font-bold uppercase ${subText} ${subSizes[size]} leading-none whitespace-nowrap`}
        >
          Technologies Limited
        </span>
        {showTagline && (
          <span
            className={`mt-1.5 text-[0.6875rem] italic leading-none whitespace-nowrap ${
              isAuto
                ? "text-muted"
                : isDark
                ? "text-[#B8B8C0]"
                : "text-[#52525A]"
            }`}
          >
            {tagline}
          </span>
        )}
      </span>
    </span>
  );
}
