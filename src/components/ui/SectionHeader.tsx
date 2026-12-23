import React from "react";

interface SectionHeaderProps {
  eyebrow: string;
  index?: string;
  title: string;
  highlight?: string;
  description?: string;
  align?: "left" | "center";
  dark?: boolean;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  index,
  title,
  highlight,
  description,
  align = "left",
  dark = false,
  className = "",
}: SectionHeaderProps) {
  const centered = align === "center";

  return (
    <div
      className={`${
        centered ? "mx-auto max-w-2xl text-center" : "max-w-3xl"
      } ${className}`}
    >
      <p
        className={`inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] ${
          dark ? "text-[#ff4760]" : "text-crimson-text"
        }`}
      >
        <span
          className={`h-px w-6 ${dark ? "bg-[#ff4760]" : "bg-crimson-text"}`}
          aria-hidden="true"
        />
        {index && <span>{index} ·</span>}
        <span>{eyebrow}</span>
      </p>
      <h2
        className={`mt-4 font-display text-3xl font-bold tracking-[-0.03em] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.08] ${
          dark ? "text-white" : "text-ink"
        }`}
      >
        {title}{" "}
        {highlight && (
          <span className={dark ? "text-[#ff4760]" : "text-crimson-text"}>
            {highlight}
          </span>
        )}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            dark ? "text-muted-dark" : "text-muted"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
