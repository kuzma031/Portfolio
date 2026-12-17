import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { pageContainer } from "@/lib/layout";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The requested page could not be found on Kuzma Studio.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <>
      <SiteHeader variant="home" />
      <main id="top" className="flex-1 bg-light-surface px-page-margin lg:px-0 py-section-md lg:py-section-lg">
        <div className={`${pageContainer} flex flex-col gap-gutter-md max-w-2xl`}>
          <span className="font-mono text-mono-sm text-light-primary">
            404 · PAGE NOT FOUND
          </span>
          <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
            This page doesn&apos;t exist.
          </h1>
          <p className="font-body text-body-md lg:text-body-lg text-light-on-surface-variant text-pretty">
            The link may be outdated or the URL may have been mistyped. You can
            return to the homepage or browse selected case studies.
          </p>
          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
            <Link
              href="/"
              className="inline-flex items-center justify-center px-gutter-lg py-3 bg-light-primary text-light-on-primary rounded hover:bg-light-primary-container transition-colors duration-state-change font-label text-label-lg"
            >
              Back to homepage
            </Link>
            <Link
              href="/#work"
              className="inline-flex items-center justify-center px-gutter-md py-3 text-light-on-surface border-b border-light-outline-variant hover:border-light-primary hover:text-light-primary transition-colors duration-state-change font-label text-label-lg"
            >
              View selected work
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
