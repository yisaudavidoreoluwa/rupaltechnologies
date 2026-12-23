"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Loader2,
  MessageSquare,
} from "lucide-react";
import { services } from "@/data/services";
import { siteConfig } from "@/lib/site-config";

const serviceOptions = [
  ...services.map((s) => ({ value: s.slug, label: s.title })),
  { value: "general-partnership", label: "General Inquiry / Strategic Partnership" },
  { value: "client-review", label: "Submit a Verified Client Review" },
  { value: "careers", label: "Careers / Talent Network" },
];

const timelineOptions = [
  "Immediate (Next 2–4 weeks)",
  "1–3 Months",
  "3–6 Months",
  "Exploring / Flexible",
];

const budgetOptions = [
  "Under $10k (or NGN equiv.)",
  "$10k – $30k",
  "$30k – $75k",
  "$75k+ / Enterprise",
];

type FieldName = "name" | "email" | "phone" | "company" | "service" | "message";

type FormValues = {
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  timeline: string;
  budget: string;
  message: string;
  website: string;
};

function resolveInitialService(param: string | null): string {
  if (!param) return "software-engineering";
  const found = serviceOptions.find((opt) => opt.value === param);
  return found ? found.value : "software-engineering";
}

function validateField(name: FieldName, value: string): string {
  const trimmed = value.trim();
  switch (name) {
    case "name":
      if (!trimmed) return "Please enter your full name.";
      if (trimmed.length < 2) return "Full name must be at least 2 characters.";
      return "";
    case "email":
      if (!trimmed) return "Please enter your email address.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed)) {
        return "Enter an email address in the format you@company.com.";
      }
      return "";
    case "service":
      if (!trimmed) return "Please select a service or inquiry topic.";
      return "";
    case "message":
      if (!trimmed) return "Please share a brief overview of your project or inquiry.";
      if (trimmed.length < 15) {
        return "Please include at least 15 characters so our team can prepare helpful feedback.";
      }
      return "";
    default:
      return "";
  }
}

export function ContactForm() {
  const searchParams = useSearchParams();
  const baseId = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  const [values, setValues] = useState<FormValues>({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: resolveInitialService(searchParams.get("service")),
    timeline: timelineOptions[1],
    budget: budgetOptions[1],
    message: searchParams.get("role")
      ? `I would like to express interest in the ${searchParams.get("role")} opportunity at Rupal Technologies Limited.\n\n`
      : "",
    website: "",
  });

  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<{
    type: "idle" | "success" | "error";
    message: string;
    referenceId?: string;
  }>({ type: "idle", message: "" });

  useEffect(() => {
    const svc = searchParams.get("service");
    const role = searchParams.get("role");
    if (svc || role) {
      setValues((prev) => ({
        ...prev,
        ...(svc ? { service: resolveInitialService(svc) } : {}),
        ...(role && !prev.message
          ? {
              message: `I would like to express interest in the ${role} opportunity at Rupal Technologies Limited.\n\n`,
            }
          : {}),
      }));
    }
  }, [searchParams]);

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (field in errors && errors[field as FieldName]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitState.type !== "idle") {
      setSubmitState({ type: "idle", message: "" });
    }
  };

  const handleBlur = (field: FieldName) => {
    const errorMsg = validateField(field, values[field]);
    setErrors((prev) => ({
      ...prev,
      [field]: errorMsg || undefined,
    }));
  };

  const focusFirstInvalid = (errorMap: Partial<Record<FieldName, string>>) => {
    const order: FieldName[] = ["name", "email", "service", "message"];
    const first = order.find((key) => Boolean(errorMap[key]));
    if (!first) return;
    const el = formRef.current?.querySelector<HTMLElement>(
      `[name="${first}"]`
    );
    el?.focus();
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validationErrors: Partial<Record<FieldName, string>> = {};
    (["name", "email", "service", "message"] as FieldName[]).forEach((field) => {
      const msg = validateField(field, values[field]);
      if (msg) validationErrors[field] = msg;
    });

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitState({
        type: "error",
        message: "Please review the highlighted fields before submitting.",
      });
      focusFirstInvalid(validationErrors);
      return;
    }

    setSubmitting(true);
    setSubmitState({ type: "idle", message: "" });

    try {
      const selectedServiceLabel =
        serviceOptions.find((opt) => opt.value === values.service)?.label ??
        values.service;

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          service: selectedServiceLabel,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
        referenceId?: string;
        fieldErrors?: Record<string, string>;
      };

      if (!response.ok || !data.ok) {
        if (data.fieldErrors) {
          setErrors(data.fieldErrors as Partial<Record<FieldName, string>>);
          focusFirstInvalid(
            data.fieldErrors as Partial<Record<FieldName, string>>
          );
        }
        setSubmitState({
          type: "error",
          message:
            data.error ||
            `We could not send your inquiry right now. Please email ${siteConfig.email} or call ${siteConfig.phoneDisplay}.`,
        });
        statusRef.current?.focus();
        return;
      }

      setSubmitState({
        type: "success",
        message:
          data.message ||
          "Thank you. Your inquiry has been received and our team will respond within one business day.",
        referenceId: data.referenceId,
      });

      setValues({
        name: "",
        email: "",
        phone: "",
        company: "",
        service: "software-engineering",
        timeline: timelineOptions[1],
        budget: budgetOptions[1],
        message: "",
        website: "",
      });
      setErrors({});
      statusRef.current?.focus();
    } catch {
      setSubmitState({
        type: "error",
        message: `Network issue while submitting. Please email us directly at ${siteConfig.email} or call ${siteConfig.phoneDisplay}.`,
      });
      statusRef.current?.focus();
    } finally {
      setSubmitting(false);
    }
  };

  const idFor = (name: string) => `${baseId}-${name}`;

  const describedBy = (field: FieldName, hintId?: string) => {
    const parts: string[] = [];
    if (hintId) parts.push(hintId);
    if (errors[field]) parts.push(idFor(`${field}-error`));
    return parts.length > 0 ? parts.join(" ") : undefined;
  };

  const isReviewOrCareer =
    values.service === "careers" || values.service === "client-review";

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      action="/api/contact"
      method="POST"
      noValidate
      aria-labelledby="contact-form-heading"
      className="rounded-2xl bg-card p-6 shadow-rupal-md sm:p-8 lg:p-10"
    >
      <div className="mb-8 pb-5 shadow-[inset_0_-1px_0_var(--divider-subtle)]">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-crimson-text">
          {values.service === "client-review"
            ? "Client Feedback"
            : "Project & Partnership Inquiry"}
        </p>
        <h2
          id="contact-form-heading"
          className="mt-2 font-display text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl"
        >
          {values.service === "client-review"
            ? "Share your verified experience."
            : "Tell us about what you're building."}
        </h2>
        <p className="mt-2 text-sm text-muted">
          Required fields are marked with{" "}
          <span className="font-semibold text-crimson-text" aria-hidden="true">
            *
          </span>
          <span className="visually-hidden">an asterisk</span>. We respond{" "}
          {siteConfig.responseSla.toLowerCase()}.
        </p>
      </div>

      {/* Live status region — strict monochrome & crimson palette (zero green) */}
      <div
        ref={statusRef}
        tabIndex={-1}
        role="status"
        aria-live="polite"
        className={submitState.type === "idle" ? "visually-hidden" : "mb-6"}
      >
        {submitState.type === "success" && (
          <div className="flex items-start gap-3 rounded-xl bg-deep-black p-4 text-white shadow-rupal-md">
            <CheckCircle2
              className="mt-0.5 h-5 w-5 shrink-0 text-[#ff4760]"
              aria-hidden="true"
            />
            <div>
              <p className="text-sm font-semibold">Submission received</p>
              <p className="mt-1 text-sm leading-relaxed text-white/85">
                {submitState.message}
              </p>
              {submitState.referenceId && (
                <p className="mt-2 font-mono text-xs text-[#ff4760]">
                  Reference: {submitState.referenceId}
                </p>
              )}
            </div>
          </div>
        )}

        {submitState.type === "error" && (
          <div className="flex items-start gap-3 rounded-xl bg-crimson-soft p-4 text-ink shadow-rupal-xs">
            <AlertCircle
              className="mt-0.5 h-5 w-5 shrink-0 text-crimson-text"
              aria-hidden="true"
            />
            <div className="text-sm leading-relaxed">
              <p className="font-semibold text-crimson-text">
                Unable to submit inquiry
              </p>
              <p className="mt-1">{submitState.message}</p>
            </div>
          </div>
        )}
      </div>

      {/* Honeypot anti-spam field */}
      <div className="visually-hidden" aria-hidden="true">
        <label htmlFor={idFor("website")}>Leave this field empty</label>
        <input
          type="text"
          id={idFor("website")}
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(e) => handleChange("website", e.target.value)}
        />
      </div>

      <div className="space-y-6">
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label
              htmlFor={idFor("name")}
              className="mb-1.5 block text-sm font-semibold text-ink"
            >
              Full name{" "}
              <span className="text-crimson-text" aria-hidden="true">
                *
              </span>
            </label>
            <input
              type="text"
              id={idFor("name")}
              name="name"
              required
              autoComplete="name"
              enterKeyHint="next"
              value={values.name}
              data-empty={values.name === "" ? "true" : "false"}
              aria-invalid={errors.name ? "true" : "false"}
              aria-describedby={describedBy("name")}
              onChange={(e) => handleChange("name", e.target.value)}
              onBlur={() => handleBlur("name")}
              placeholder="e.g., Adewale Ogunleye"
              className="rupal-input"
            />
            {errors.name && (
              <p
                id={idFor("name-error")}
                className="mt-1.5 flex items-start gap-1.5 text-sm font-medium text-crimson-text"
              >
                <AlertCircle
                  className="mt-0.5 h-4 w-4 shrink-0"
                  aria-hidden="true"
                />
                <span>{errors.name}</span>
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor={idFor("email")}
              className="mb-1.5 block text-sm font-semibold text-ink"
            >
              Work email{" "}
              <span className="text-crimson-text" aria-hidden="true">
                *
              </span>
            </label>
            <span
              id={idFor("email-hint")}
              className="mb-1.5 block text-xs text-muted"
            >
              Format: you@company.com
            </span>
            <input
              type="email"
              id={idFor("email")}
              name="email"
              required
              inputMode="email"
              autoComplete="email"
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck={false}
              enterKeyHint="next"
              value={values.email}
              data-empty={values.email === "" ? "true" : "false"}
              aria-invalid={errors.email ? "true" : "false"}
              aria-describedby={describedBy("email", idFor("email-hint"))}
              onChange={(e) => handleChange("email", e.target.value)}
              onBlur={() => handleBlur("email")}
              placeholder="you@company.com"
              className="rupal-input"
            />
            {errors.email && (
              <p
                id={idFor("email-error")}
                className="mt-1.5 flex items-start gap-1.5 text-sm font-medium text-crimson-text"
              >
                <AlertCircle
                  className="mt-0.5 h-4 w-4 shrink-0"
                  aria-hidden="true"
                />
                <span>{errors.email}</span>
              </p>
            )}
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label
              htmlFor={idFor("phone")}
              className="mb-1.5 block text-sm font-semibold text-ink"
            >
              Phone or WhatsApp{" "}
              <span className="font-normal text-muted">(optional)</span>
            </label>
            <input
              type="tel"
              id={idFor("phone")}
              name="phone"
              inputMode="tel"
              autoComplete="tel"
              enterKeyHint="next"
              value={values.phone}
              data-empty={values.phone === "" ? "true" : "false"}
              onChange={(e) => handleChange("phone", e.target.value)}
              placeholder="+234 703 000 0000"
              className="rupal-input"
            />
          </div>

          <div>
            <label
              htmlFor={idFor("company")}
              className="mb-1.5 block text-sm font-semibold text-ink"
            >
              Company / Organization{" "}
              <span className="font-normal text-muted">(optional)</span>
            </label>
            <input
              type="text"
              id={idFor("company")}
              name="company"
              autoComplete="organization"
              enterKeyHint="next"
              value={values.company}
              data-empty={values.company === "" ? "true" : "false"}
              onChange={(e) => handleChange("company", e.target.value)}
              placeholder="Your organization name"
              className="rupal-input"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor={idFor("service")}
            className="mb-1.5 block text-sm font-semibold text-ink"
          >
            Primary service or inquiry topic{" "}
            <span className="text-crimson-text" aria-hidden="true">
              *
            </span>
          </label>
          <select
            id={idFor("service")}
            name="service"
            required
            value={values.service}
            aria-invalid={errors.service ? "true" : "false"}
            aria-describedby={describedBy("service")}
            onChange={(e) => handleChange("service", e.target.value)}
            onBlur={() => handleBlur("service")}
            className="rupal-input cursor-pointer"
          >
            {serviceOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          {errors.service && (
            <p
              id={idFor("service-error")}
              className="mt-1.5 flex items-start gap-1.5 text-sm font-medium text-crimson-text"
            >
              <AlertCircle
                className="mt-0.5 h-4 w-4 shrink-0"
                aria-hidden="true"
              />
              <span>{errors.service}</span>
            </p>
          )}
        </div>

        {!isReviewOrCareer && (
          <>
            <fieldset className="space-y-3">
              <legend className="text-sm font-semibold text-ink">
                Target timeline
              </legend>
              <div className="grid gap-3 sm:grid-cols-2">
                {timelineOptions.map((option) => {
                  const checked = values.timeline === option;
                  const optId = idFor(`timeline-${option.replace(/\W+/g, "-")}`);
                  return (
                    <label
                      key={option}
                      htmlFor={optId}
                      className={`flex min-h-[48px] cursor-pointer items-center gap-3 rounded-lg px-4 py-2.5 text-sm transition-all ${
                        checked
                          ? "bg-crimson-soft font-semibold text-ink shadow-[0_0_0_1.5px_var(--brand-crimson-text),var(--shadow-xs)]"
                          : "bg-subtle text-ink shadow-rupal-xs hover:shadow-rupal-sm"
                      }`}
                    >
                      <input
                        type="radio"
                        id={optId}
                        name="timeline"
                        value={option}
                        checked={checked}
                        onChange={(e) => handleChange("timeline", e.target.value)}
                        className="h-4 w-4 accent-[#b3001b]"
                      />
                      <span>{option}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <fieldset className="space-y-3">
              <legend className="text-sm font-semibold text-ink">
                Estimated investment range
              </legend>
              <div className="grid gap-3 sm:grid-cols-2">
                {budgetOptions.map((option) => {
                  const checked = values.budget === option;
                  const optId = idFor(`budget-${option.replace(/\W+/g, "-")}`);
                  return (
                    <label
                      key={option}
                      htmlFor={optId}
                      className={`flex min-h-[48px] cursor-pointer items-center gap-3 rounded-lg px-4 py-2.5 text-sm transition-all ${
                        checked
                          ? "bg-crimson-soft font-semibold text-ink shadow-[0_0_0_1.5px_var(--brand-crimson-text),var(--shadow-xs)]"
                          : "bg-subtle text-ink shadow-rupal-xs hover:shadow-rupal-sm"
                      }`}
                    >
                      <input
                        type="radio"
                        id={optId}
                        name="budget"
                        value={option}
                        checked={checked}
                        onChange={(e) => handleChange("budget", e.target.value)}
                        className="h-4 w-4 accent-[#b3001b]"
                      />
                      <span>{option}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>
          </>
        )}

        <div>
          <label
            htmlFor={idFor("message")}
            className="mb-1.5 block text-sm font-semibold text-ink"
          >
            {values.service === "client-review"
              ? "Your review & project details"
              : "Project or inquiry details"}{" "}
            <span className="text-crimson-text" aria-hidden="true">
              *
            </span>
          </label>
          <span
            id={idFor("message-hint")}
            className="mb-2 block text-xs text-muted"
          >
            {values.service === "client-review"
              ? "Please include the project we worked on, your honest feedback, and whether we may display your name and company."
              : "Share your goals, key features, current challenges, or links to any brief (minimum 15 characters)."}
          </span>
          <textarea
            id={idFor("message")}
            name="message"
            required
            rows={5}
            minLength={15}
            value={values.message}
            data-empty={values.message === "" ? "true" : "false"}
            aria-invalid={errors.message ? "true" : "false"}
            aria-describedby={describedBy("message", idFor("message-hint"))}
            onChange={(e) => handleChange("message", e.target.value)}
            onBlur={() => handleBlur("message")}
            placeholder={
              values.service === "client-review"
                ? "Share your honest experience working with Rupal Technologies Limited..."
                : "Describe what you would like to build, modernize, or explore with Rupal Technologies Limited..."
            }
            className="rupal-input resize-y"
          />
          {errors.message && (
            <p
              id={idFor("message-error")}
              className="mt-1.5 flex items-start gap-1.5 text-sm font-medium text-crimson-text"
            >
              <AlertCircle
                className="mt-0.5 h-4 w-4 shrink-0"
                aria-hidden="true"
              />
              <span>{errors.message}</span>
            </p>
          )}
        </div>

        <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="submit"
            disabled={submitting}
            className="btn-crimson-glow inline-flex min-h-[52px] cursor-pointer items-center justify-center gap-2 rounded-lg bg-crimson px-8 py-3.5 text-sm font-semibold text-white hover:bg-crimson-hover disabled:cursor-not-allowed disabled:opacity-75"
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                Sending...
              </>
            ) : (
              <>
                {values.service === "client-review"
                  ? "Submit Review"
                  : "Send Inquiry"}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </>
            )}
          </button>

          <a
            href={siteConfig.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-subtle px-5 py-3 text-sm font-semibold text-ink shadow-rupal-xs transition-all hover:bg-card-elevated hover:shadow-rupal-sm"
          >
            <MessageSquare
              className="h-4 w-4 text-crimson-text"
              aria-hidden="true"
            />
            Prefer WhatsApp?
          </a>
        </div>
      </div>
    </form>
  );
}
