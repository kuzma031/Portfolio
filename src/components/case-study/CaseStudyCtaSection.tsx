import Link from "next/link";
import { MaterialSymbol } from "@/components/ui/MaterialSymbol";
import type { CaseStudyCta } from "@/lib/case-study-content";
import { pageContainer } from "@/lib/layout";
import { CALENDLY_URL } from "@/lib/site";

type CaseStudyCtaSectionProps = {
  cta?: CaseStudyCta;
};

export function CaseStudyCtaSection({ cta }: CaseStudyCtaSectionProps) {
  const headline = cta?.headline ?? "Have a similar project? Let's talk.";
  const body =
    cta?.body ??
    "Book a 30-minute call to discuss your product goals, technical challenges, and how Kuzma Studio can help ship it.";
  const primaryLabel = cta?.primaryLabel ?? "Book a 30-minute call";

  return (
    <section
      id="book-call"
      className="bg-dark-surface text-dark-on-surface px-page-margin lg:px-0 py-section-sm lg:py-section-lg"
    >
      <div
        className={`${pageContainer} flex flex-col gap-gutter-md lg:flex-row lg:items-center lg:justify-between lg:gap-gutter-xl`}
      >
        <div className="flex flex-col gap-gutter-sm max-w-2xl">
          <h2 className="font-display text-display-md-mobile lg:text-display-md text-dark-on-surface">
            {headline}
          </h2>
          <p className="font-body text-body-md lg:text-body-lg text-dark-on-surface-variant">
            {body}
          </p>
        </div>
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-gutter-sm shrink-0">
          <a
            href={CALENDLY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 bg-dark-primary text-dark-on-primary rounded hover:opacity-90 transition-opacity duration-state-change"
          >
            <MaterialSymbol name="calendar_today" className="text-[18px]" />
            <span className="font-label text-label-lg">{primaryLabel}</span>
          </a>
          <Link
            href="/#contact"
            className="inline-flex items-center justify-center px-gutter-md py-3.5 border border-dark-outline-variant text-dark-on-surface rounded hover:border-dark-primary hover:text-dark-primary transition-colors duration-state-change font-label text-label-lg"
          >
            Send a project enquiry
          </Link>
        </div>
      </div>
    </section>
  );
}
