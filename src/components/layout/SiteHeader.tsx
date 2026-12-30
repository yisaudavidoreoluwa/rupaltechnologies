"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  ChevronDown,
  Cloud,
  Code2,
  Cpu,
  Database,
  Mail,
  Menu,
  Palette,
  Phone,
  ShieldCheck,
  X,
} from "lucide-react";
import { RupalLogo } from "@/components/brand/RupalLogo";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { services, type ServiceItem } from "@/data/services";
import { siteConfig } from "@/lib/site-config";

const iconMap: Record<ServiceItem["iconName"], React.ElementType> = {
  Code2,
  Cpu,
  Cloud,
  Palette,
  ShieldCheck,
  Database,
};

const navLinks = [
  { href: "/work", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/insights", label: "Insights" },
  { href: "/careers", label: "Careers" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const mobileCloseRef = useRef<HTMLButtonElement>(null);
  const mobileTriggerRef = useRef<HTMLButtonElement>(null);
  const servicesMenuId = useId();
  const mobileNavId = useId();

  useEffect(() => {
    setServicesOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!servicesOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setServicesOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setServicesOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [servicesOpen]);

  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    mobileCloseRef.current?.focus();

    const triggerEl = mobileTriggerRef.current;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      triggerEl?.focus();
    };
  }, [mobileOpen]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="rupal-header-surface sticky top-0 z-50 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-5 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex shrink-0 items-center rounded-sm focus-visible:outline-offset-4"
          aria-label={`${siteConfig.name} — Home`}
        >
          <RupalLogo size="sm" variant="auto" />
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              onClick={() => setServicesOpen((prev) => !prev)}
              aria-expanded={servicesOpen}
              aria-controls={servicesMenuId}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                isActive("/services")
                  ? "text-crimson-text"
                  : "text-ink hover:text-crimson-text"
              }`}
            >
              Services
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  servicesOpen ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>

            {servicesOpen && (
              <div
                id={servicesMenuId}
                className="absolute left-0 top-[calc(100%+0.75rem)] w-[580px] rounded-2xl bg-card-elevated p-5 shadow-rupal-lg"
              >
                <div className="mb-3 flex items-center justify-between pb-3 shadow-[inset_0_-1px_0_var(--divider-subtle)]">
                  <p className="font-mono text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-muted">
                    Core Capabilities
                  </p>
                  <Link
                    href="/services"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-crimson-text hover:opacity-80"
                  >
                    View all services
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
                <ul className="grid grid-cols-2 gap-2">
                  {services.map((service) => {
                    const Icon = iconMap[service.iconName];
                    const active = pathname === `/services/${service.slug}`;
                    return (
                      <li key={service.slug}>
                        <Link
                          href={`/services/${service.slug}`}
                          className={`group flex items-start gap-3 rounded-xl p-3 transition-all ${
                            active
                              ? "bg-subtle shadow-rupal-xs"
                              : "hover:bg-subtle hover:shadow-rupal-xs"
                          }`}
                        >
                          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-canvas text-crimson-text shadow-rupal-xs transition-colors group-hover:bg-crimson group-hover:text-white">
                            <Icon className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <span className="min-w-0">
                            <span className="block text-sm font-semibold text-ink group-hover:text-crimson-text">
                              {service.title}
                            </span>
                            <span className="mt-0.5 block text-xs leading-snug text-muted">
                              {service.tagline}
                            </span>
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </div>

          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                isActive(link.href)
                  ? "text-crimson-text"
                  : "text-ink hover:text-crimson-text"
              }`}
              aria-current={isActive(link.href) ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop actions + theme switch */}
        <div className="hidden items-center gap-3.5 lg:flex">
          <ThemeToggle />
          <a
            href={`tel:${siteConfig.phone}`}
            className="text-sm font-medium text-muted transition-colors hover:text-ink whitespace-nowrap"
          >
            {siteConfig.phoneDisplay}
          </a>
          <Link
            href="/contact"
            className="btn-crimson-glow inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-crimson px-5 py-2.5 text-sm font-semibold text-white hover:bg-crimson-hover whitespace-nowrap"
          >
            Partner With Us
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-2.5 lg:hidden">
          <ThemeToggle />
          <button
            ref={mobileTriggerRef}
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-expanded={mobileOpen}
            aria-controls={mobileNavId}
            aria-label="Open navigation menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-card text-ink shadow-rupal-xs transition-all hover:text-crimson-text hover:shadow-rupal-sm"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          id={mobileNavId}
        >
          <div
            className="fixed inset-0 bg-black/65 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <div className="fixed inset-y-0 right-0 flex w-full max-w-sm flex-col bg-card shadow-rupal-lg">
            <div className="flex h-20 items-center justify-between px-5 shadow-[inset_0_-1px_0_var(--divider-subtle)]">
              <RupalLogo size="sm" variant="auto" />
              <button
                ref={mobileCloseRef}
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-subtle text-ink shadow-rupal-xs hover:text-crimson-text"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav
              aria-label="Mobile navigation links"
              className="flex-1 overflow-y-auto px-5 py-6"
            >
              <div className="mb-6">
                <div className="mb-2 flex items-center justify-between">
                  <span className="font-mono text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-muted">
                    Services
                  </span>
                  <Link
                    href="/services"
                    className="text-xs font-semibold text-crimson-text"
                  >
                    All Services
                  </Link>
                </div>
                <ul className="space-y-1">
                  {services.map((service) => (
                    <li key={service.slug}>
                      <Link
                        href={`/services/${service.slug}`}
                        className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium ${
                          pathname === `/services/${service.slug}`
                            ? "bg-subtle font-semibold text-crimson-text shadow-rupal-xs"
                            : "text-ink hover:bg-subtle"
                        }`}
                      >
                        <span>{service.title}</span>
                        <span className="font-mono text-xs text-muted">
                          {service.index}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-5 shadow-[inset_0_1px_0_var(--divider-subtle)]">
                <span className="mb-2 block font-mono text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-muted">
                  Company
                </span>
                <ul className="space-y-1">
                  {navLinks.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className={`block rounded-lg px-3 py-2.5 text-base font-semibold ${
                          isActive(link.href)
                            ? "bg-subtle text-crimson-text shadow-rupal-xs"
                            : "text-ink hover:bg-subtle"
                        }`}
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link
                      href="/contact"
                      className={`block rounded-lg px-3 py-2.5 text-base font-semibold ${
                        isActive("/contact")
                          ? "bg-subtle text-crimson-text shadow-rupal-xs"
                          : "text-ink hover:bg-subtle"
                      }`}
                    >
                      Contact
                    </Link>
                  </li>
                </ul>
              </div>
            </nav>

            <div className="space-y-3 bg-subtle p-5 shadow-[inset_0_1px_0_var(--divider-subtle)]">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                  Appearance
                </span>
                <ThemeToggle compact />
              </div>

              <a
                href={siteConfig.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-crimson-glow flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-crimson px-5 py-3 text-sm font-semibold text-white hover:bg-crimson-hover"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Chat on WhatsApp
              </a>

              <div className="grid grid-cols-1 gap-2 text-xs text-muted">
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="inline-flex items-center gap-2 font-medium text-ink hover:text-crimson-text"
                >
                  <Phone className="h-3.5 w-3.5 text-crimson-text" aria-hidden="true" />
                  {siteConfig.phoneDisplay}
                </a>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex items-center gap-2 font-medium text-ink hover:text-crimson-text"
                >
                  <Mail className="h-3.5 w-3.5 text-crimson-text" aria-hidden="true" />
                  {siteConfig.email}
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
