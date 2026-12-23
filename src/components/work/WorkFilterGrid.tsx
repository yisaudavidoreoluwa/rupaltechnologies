"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ExternalLink, Github } from "lucide-react";
import type { ProjectItem } from "@/data/projects";
import type { ServiceItem } from "@/data/services";

interface WorkFilterGridProps {
  projects: ProjectItem[];
  services: ServiceItem[];
}

export function WorkFilterGrid({ projects, services }: WorkFilterGridProps) {
  const [selectedService, setSelectedService] = useState<string>("all");

  const filtered =
    selectedService === "all"
      ? projects
      : projects.filter((project) =>
          project.services.includes(selectedService)
        );

  const getServiceTitle = (slug: string) =>
    services.find((s) => s.slug === slug)?.title ?? slug;

  return (
    <div>
      <search aria-label="Filter completed GitHub projects by capability" className="mb-10">
        <div className="flex flex-wrap items-center gap-2.5 pb-6 shadow-[inset_0_-1px_0_var(--divider-subtle)]">
          <button
            type="button"
            onClick={() => setSelectedService("all")}
            aria-pressed={selectedService === "all"}
            className={`min-h-[42px] cursor-pointer rounded-lg px-4 py-2 text-xs font-semibold uppercase tracking-[0.08em] transition-all ${
              selectedService === "all"
                ? "bg-ink text-canvas shadow-rupal-sm"
                : "bg-card text-ink shadow-rupal-xs hover:text-crimson-text hover:shadow-rupal-sm"
            }`}
          >
            All Projects ({projects.length})
          </button>
          {services.map((service) => {
            const count = projects.filter((p) =>
              p.services.includes(service.slug)
            ).length;
            if (count === 0) return null;
            const active = selectedService === service.slug;
            return (
              <button
                key={service.slug}
                type="button"
                onClick={() => setSelectedService(service.slug)}
                aria-pressed={active}
                className={`min-h-[42px] cursor-pointer rounded-lg px-4 py-2 text-xs font-semibold uppercase tracking-[0.08em] transition-all ${
                  active
                    ? "bg-crimson text-white shadow-rupal-crimson"
                    : "bg-card text-ink shadow-rupal-xs hover:text-crimson-text hover:shadow-rupal-sm"
                }`}
              >
                {service.shortTitle} ({count})
              </button>
            );
          })}
        </div>
      </search>

      <div className="grid gap-8 md:grid-cols-2">
        {filtered.map((project) => (
          <article
            key={project.slug}
            className="card-lift image-zoom-hover group flex flex-col overflow-hidden rounded-2xl bg-card shadow-rupal-md"
          >
            <Link
              href={`/work/${project.slug}`}
              className="relative block aspect-[16/10] w-full overflow-hidden bg-deep-black"
            >
              <Image
                src={project.image}
                alt={project.imageAlt}
                fill
                loading="lazy"
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute left-4 top-4 flex flex-wrap items-center gap-2">
                <span className="rounded-md bg-deep-black/90 px-2.5 py-1 font-mono text-[0.7rem] font-semibold uppercase tracking-[0.1em] text-white backdrop-blur-xs">
                  {project.language}
                </span>
                <span className="rounded-md bg-crimson px-2.5 py-1 font-mono text-[0.7rem] font-semibold uppercase tracking-[0.08em] text-white shadow-rupal-crimson">
                  {project.statusLabel}
                </span>
              </div>
            </Link>

            <div className="flex flex-1 flex-col p-7">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                    {project.index} · {project.clientCategory}
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-bold tracking-[-0.02em] text-ink">
                    <Link
                      href={`/work/${project.slug}`}
                      className="transition-colors group-hover:text-crimson-text"
                    >
                      {project.title}
                    </Link>
                  </h2>
                </div>
                <Link
                  href={`/work/${project.slug}`}
                  aria-label={`View ${project.title} project details`}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-subtle text-ink shadow-rupal-xs transition-all group-hover:bg-crimson group-hover:text-white group-hover:shadow-rupal-crimson"
                >
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted sm:text-base">
                {project.summary}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.services.map((slug) => (
                  <span
                    key={slug}
                    className="rounded-md bg-subtle px-2.5 py-1 font-mono text-[0.7rem] font-medium text-ink"
                  >
                    {getServiceTitle(slug)}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 pt-5 shadow-[inset_0_1px_0_var(--divider-subtle)]">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-crimson-glow inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-crimson px-4 py-2 text-xs font-semibold text-white hover:bg-crimson-hover"
                  >
                    Live Preview
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-subtle px-4 py-2 text-xs font-semibold text-ink shadow-rupal-xs transition-colors hover:bg-ink hover:text-canvas"
                >
                  <Github className="h-3.5 w-3.5" aria-hidden="true" />
                  GitHub Repo
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
