"use client";

import type { FormEvent } from "react";
import Link from "next/link";
import { useState } from "react";
import { MaterialSymbol } from "@/components/ui/MaterialSymbol";
import { getFormspreeEndpoint } from "@/lib/formspree";
import { pageContainer } from "@/lib/layout";
import { CALENDLY_URL, CONTACT_EMAIL, SOCIAL_LINKS } from "@/lib/site";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function ContactSection() {
  const [formStatus, setFormStatus] = useState(
    "Direct response within 1 business day.",
  );
  const [statusPrimary, setStatusPrimary] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (isSubmitting) return;

    const form = e.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("name") ?? "").trim();

    formData.set(
      "_subject",
      name
        ? `Project enquiry from ${name}`
        : "New project enquiry — kuzma-studio.dev",
    );

    setIsSubmitting(true);
    setStatusPrimary(false);
    setFormStatus("Sending your enquiry…");

    try {
      const response = await fetch(getFormspreeEndpoint(), {
        method: "POST",
        headers: { Accept: "application/json" },
        body: formData,
      });

      const result = (await response.json()) as { ok?: boolean };

      if (response.ok && result.ok) {
        window.gtag?.("event", "form_submit", {
          form_name: "project_enquiry",
          project_type: String(formData.get("projectType") ?? ""),
        });
        setFormStatus(
          "Enquiry sent. Đorđe will respond within 1 business day.",
        );
        setStatusPrimary(true);
        form.reset();
        return;
      }

      setFormStatus(
        `Something went wrong. Please try again or email ${CONTACT_EMAIL}.`,
      );
    } catch {
      setFormStatus(
        `Could not send right now. Please try again or email ${CONTACT_EMAIL}.`,
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section
      id="contact"
      className="bg-light-surface px-page-margin lg:px-0 py-section-sm lg:py-section-lg"
    >
      <div
        id="book-call"
        className={`${pageContainer} flex flex-col gap-gutter-lg lg:grid lg:grid-cols-12 lg:gap-gutter-xl lg:items-start`}
      >
        <ContactAside />
        <EnquiryForm
          onSubmit={handleSubmit}
          formStatus={formStatus}
          statusPrimary={statusPrimary}
          isSubmitting={isSubmitting}
        />
      </div>
    </section>
  );
}

function ContactAside() {
  return (
    <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
      <div className="flex flex-col gap-gutter-sm">
        <span className="font-mono text-mono-sm text-light-on-surface-variant">
          GET IN TOUCH
        </span>
        <h2 className="font-display text-display-md-mobile lg:text-display-md text-light-on-surface text-balance">
          Have a product that needs to be built, improved or shipped?
        </h2>
        <p className="font-body text-body-md lg:text-body-lg text-light-on-surface-variant text-pretty">
          Let&apos;s discuss your project and figure out how Kuzma Studio can
          help. Sharing your stack, current blockers, or repo link helps me
          give a faster, more useful response.
        </p>
      </div>

      <div className="flex flex-col gap-gutter-sm">
        <Link
          href={CALENDLY_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full lg:w-auto inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 bg-light-primary text-light-on-primary rounded hover:bg-light-primary-container transition-colors duration-state-change mt-gutter-xs lg:mt-0"
        >
          <MaterialSymbol name="calendar_today" className="text-[18px]" />
          <span className="font-label text-label-lg">Book a 30-minute call</span>
        </Link>
      </div>

      <div className="flex flex-col gap-gutter-xs lg:gap-gutter-sm pt-gutter-sm lg:pt-gutter-md border-t border-light-outline-variant">
        <Link
          href={`mailto:${CONTACT_EMAIL}`}
          className="font-title text-title-md text-light-on-surface hover:text-light-primary"
        >
          {CONTACT_EMAIL}
        </Link>
        <div className="flex items-center gap-gutter-lg">
          <Link
            href={SOCIAL_LINKS.linkedin}
            target="_blank"
            rel="me noopener noreferrer"
            className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary"
          >
            LinkedIn
          </Link>
          <Link
            href={SOCIAL_LINKS.github}
            target="_blank"
            rel="me noopener noreferrer"
            className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary"
          >
            GitHub
          </Link>
          <Link
            href={SOCIAL_LINKS.upwork}
            target="_blank"
            rel="me noopener noreferrer"
            className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary"
          >
            Upwork
          </Link>
        </div>
      </div>
    </div>
  );
}

function EnquiryForm({
  onSubmit,
  formStatus,
  statusPrimary,
  isSubmitting,
}: {
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
  formStatus: string;
  statusPrimary: boolean;
  isSubmitting: boolean;
}) {
  return (
    <form
      onSubmit={onSubmit}
      className="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-md lg:gap-gutter-lg"
    >
      <h3 className="font-title text-title-lg lg:font-headline lg:text-headline-md text-light-on-surface lg:mb-gutter-lg">
        Send a project enquiry
      </h3>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-md lg:gap-gutter-lg">
        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-lg text-light-on-surface">Name</span>
          <input
            type="text"
            name="name"
            required
            autoComplete="name"
            placeholder="Your full name"
            className="w-full px-3 lg:px-gutter-md py-2.5 bg-light-surface border border-light-outline-variant rounded text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary"
          />
        </label>

        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-lg text-light-on-surface">Email</span>
          <div className="relative flex items-center">
            <MaterialSymbol
              name="mail"
              className="text-[18px] text-light-on-surface-variant absolute left-3 pointer-events-none hidden lg:block"
            />
            <input
              type="email"
              name="email"
              required
              autoComplete="email"
              placeholder="you@company.com"
              inputMode="email"
              className="w-full px-3 lg:pl-10 lg:pr-gutter-md py-2.5 bg-light-surface border border-light-outline-variant rounded text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary"
            />
          </div>
        </label>

        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-lg text-light-on-surface">
            Project type
          </span>
          <select
            name="projectType"
            required
            className="w-full px-3 lg:px-gutter-md py-2.5 bg-light-surface border border-light-outline-variant rounded text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary"
          >
            <option value="AI-Built App Rescue & Deployment">
              AI-Built App Rescue &amp; Deployment (Lovable, Bolt, Cursor, etc.)
            </option>
            <option value="Existing Product Improvement / Takeover">
              Existing Product Improvement / Takeover
            </option>
            <option value="Web & Mobile Product Development">
              Web &amp; Mobile Product Development
            </option>
            <option value="MVP Development">MVP Development</option>
            <option value="Other">Other</option>
          </select>
        </label>

        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-lg text-light-on-surface">
            Desired start date
          </span>
          <input
            type="text"
            name="desiredStartDate"
            placeholder="e.g. Immediately, next month, or Q1"
            className="w-full px-3 lg:px-gutter-md py-2.5 bg-light-surface border border-light-outline-variant rounded text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary"
          />
        </label>

        <label className="lg:col-span-2 flex flex-col gap-gutter-xs">
          <span className="font-label text-label-lg text-light-on-surface">
            Short project description
          </span>
          <textarea
            name="message"
            rows={4}
            required
            placeholder="Share what you are building, improving, or trying to unblock..."
            className="w-full px-3 lg:px-gutter-md py-2.5 bg-light-surface border border-light-outline-variant rounded text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary"
          />
        </label>
      </div>

      <div className="flex flex-col gap-gutter-md lg:flex-row lg:items-center lg:justify-between lg:pt-gutter-sm">
        <span
          className={`font-label text-label-sm text-center lg:text-left ${
            statusPrimary ? "text-light-primary" : "text-light-on-surface-variant"
          }`}
        >
          {formStatus}
        </span>
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full lg:w-auto inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 bg-light-primary text-light-on-primary rounded hover:bg-light-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
        >
          <span className="font-label text-label-lg">
            {isSubmitting ? "Sending…" : "Send project enquiry"}
          </span>
        </button>
      </div>
    </form>
  );
}