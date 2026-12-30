"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ExternalLink, Lock } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { getWhatsAppUrl } from "@/lib/site-config";
import type { ProjectItem } from "@/data/projects";
import type { ServiceItem } from "@/data/services";

interface WorkFilterGridProps {
  projects: ProjectItem[];
  services: ServiceItem[];
}

export function WorkFilterGrid({ projects, services }: WorkFilterGridProps) {
  const [selectedFilter, setSelectedFilter] = useState<string>("all");

  const filtered =
    selectedFilter === "all"
      ? projects
      : selectedFilter === "private"
      ? projects.filter((p) => p.visibility === "Private")
      : selectedFilter === "live"
      ? projects.filter((p) => Boolean(p.liveUrl))
      : projects.filter((p) => p.services.includes(selectedFilter));

  const getServiceTitle = (slug: string) =>
    services.find((s) => s.slug === slug)?.title ?? slug;

  const liveCount = projects.filter((p) => Boolean(p.liveUrl)).length;
  const privateCount = projects.filter((p) => p.visibility === "Private").length;

  return (
    <div>
      <search aria-label="Filter Rupal Technologies projects" className="mb-10">
        <div className="flex flex-wrap items-center gap-2.5 pb-6 shadow-[inset_0_-1px_0_var(--divider-subtle)]">
          <button
            type="button"
            onClick={() => setSelectedFilter("all")}
            aria-pressed={selectedFilter === "all"}
            className={`min-h-[40px] cursor-pointer rounded-lg px-4 py-2 text-xs font-semibold uppercase tracking-[0.08em] transition-all ${
              selectedFilter === "all"
                ? "bg-ink text-canvas shadow-rupal-sm"
                : "bg-card text-ink shadow-rupal-xs hover:text-crimson-text hover:shadow-rupal-sm"
            }`}
          >
            All ({projects.length})
          </button>
          <button
            type="button"
            onClick={() => setSelectedFilter("live")}
            aria-pressed={selectedFilter === "live"}
            className={`min-h-[40px] cursor-pointer rounded-lg px-4 py-2 text-xs font-semibold uppercase tracking-[0.08em] transition-all ${
              selectedFilter === "live"
                ? "bg-crimson text-white shadow-rupal-crimson"
                : "bg-card text-ink shadow-rupal-xs hover:text-crimson-text hover:shadow-rupal-sm"
            }`}
          >
            Live Sites ({liveCount})
          </button>
          <button
            type="button"
            onClick={() => setSelectedFilter("private")}
            aria-pressed={selectedFilter === "private"}
            className={`min-h-[40px] cursor-pointer rounded-lg px-4 py-2 text-xs font-semibold uppercase tracking-[0.08em] transition-all ${
              selectedFilter === "private"
                ? "bg-deep-black text-white shadow-rupal-sm"
                : "bg-card text-ink shadow-rupal-xs hover:text-crimson-text hover:shadow-rupal-sm"
            }`}
          >
            Private Builds ({privateCount})
          </button>
          {services.map((service) => {
            const count = projects.filter((p) =>
              p.services.includes(service.slug)
            ).length;
            if (count === 0) return null;
            const active = selectedFilter === service.slug;
            return (
              <button
                key={service.slug}
                type="button"
                onClick={() => setSelectedFilter(service.slug)}
                aria-pressed={active}
                className={`min-h-[40px] cursor-pointer rounded-lg px-4 py-2 text-xs font-semibold uppercase tracking-[0.08em] transition-all ${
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

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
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
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover"
              />
              <div className="absolute left-3.5 top-3.5 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-md bg-deep-black/90 px-2.5 py-1 font-mono text-[0.66rem] font-semibold uppercase tracking-[0.08em] text-white backdrop-blur-xs">
                  {project.visibility === "Private" && (
                    <Lock className="h-3 w-3 text-[#ff4760]" aria-hidden="true" />
                  )}
                  {project.visibility}
                </span>
                <span className="rounded-md bg-crimson px-2.5 py-1 font-mono text-[0.66rem] font-semibold uppercase tracking-[0.08em] text-white shadow-rupal-crimson">
                  {project.industry}
                </span>
              </div>
            </Link>

            <div className="flex flex-1 flex-col p-6">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-mono text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-muted">
                    {project.index} · {project.language}
                  </p>
                  <h2 className="mt-1.5 font-display text-xl font-bold tracking-[-0.02em] text-ink">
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
                  aria-label={`View ${project.title} overview`}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-subtle text-ink shadow-rupal-xs transition-all group-hover:bg-crimson group-hover:text-white group-hover:shadow-rupal-crimson"
                >
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <p className="mt-1 text-xs font-semibold text-crimson-text">
                {project.clientCategory}
              </p>

              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted">
                {project.summary}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.services.slice(0, 2).map((slug) => (
                  <span
                    key={slug}
                    className="rounded-md bg-subtle px-2 py-0.5 font-mono text-[0.65rem] font-medium text-ink"
                  >
                    {getServiceTitle(slug)}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2.5 pt-4 shadow-[inset_0_1px_0_var(--divider-subtle)]">
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-crimson-glow inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-lg bg-crimson px-4 py-2 text-xs font-semibold text-white hover:bg-crimson-hover"
                  >
                    Visit Live Site
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <a
                    href={getWhatsAppUrl(
                      `Hello Rupal Technologies Limited, I would like to request a live demo of ${project.title}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-crimson-glow inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-lg bg-crimson px-4 py-2 text-xs font-semibold text-white hover:bg-crimson-hover"
                  >
                    <WhatsAppIcon className="h-3.5 w-3.5" />
                    Request Live Demo
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
