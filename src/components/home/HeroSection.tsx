import Link from "next/link";
import { MaterialSymbol } from "@/components/ui/MaterialSymbol";
import { caseStudyHref } from "@/lib/case-studies";
import { pageContainer } from "@/lib/layout";

export function HeroSection() {
  return (
    <section className="bg-light-surface-container-low px-page-margin lg:px-0 pt-section-sm pb-section-sm lg:pt-section-lg lg:pb-section-md border-b border-light-outline-variant">
      <div
        className={`${pageContainer} flex flex-col gap-gutter-lg lg:grid lg:grid-cols-12 lg:gap-gutter-xl lg:items-end`}
      >
        <div className="lg:col-span-7 flex flex-col gap-gutter-md lg:gap-gutter-lg lg:pr-gutter-lg">
          <span className="font-mono text-mono-sm text-light-on-surface-variant lg:tracking-wide">
            KUZMA STUDIO · INDEPENDENT FULL-STACK DEVELOPMENT · 10+ YEARS
          </span>
          <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
            I fix, finish and launch AI-built applications.
          </h1>
          <p className="font-body text-body-md lg:text-body-lg text-light-on-surface-variant text-pretty lg:max-w-xl">
            Built a prototype with Lovable, Bolt, Claude Code, Cursor, or Replit
            that isn&apos;t ready to ship? Kuzma Studio helps global founders and
            startups turn unfinished or unreliable apps into production-ready
            products—covering authentication, database architecture, payments,
            and cloud deployment.
          </p>
          <div className="flex flex-col gap-gutter-sm lg:flex-row lg:flex-wrap lg:items-center lg:gap-gutter-xl lg:pt-gutter-sm">
            <Link
              href="#contact"
              className="w-full lg:w-auto inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 bg-light-primary text-light-on-primary rounded hover:bg-light-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
            >
              <MaterialSymbol name="calendar_today" className="text-[18px]" />
              <span className="font-label text-label-lg">Discuss your project</span>
            </Link>
            <Link
              href="#work"
              className="w-full lg:w-auto inline-flex items-center justify-center lg:justify-start gap-gutter-sm py-3 lg:py-2 text-light-on-surface border-b border-light-outline-variant hover:border-light-primary hover:text-light-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
            >
              <span className="font-label text-label-lg">View selected work</span>
              <MaterialSymbol name="arrow_downward" className="text-[18px]" />
            </Link>
            <Link
              href={caseStudyHref("scilara")}
              className="w-full lg:w-auto inline-flex items-center justify-center lg:justify-start gap-1 py-2 text-light-primary hover:underline font-label text-label-sm"
            >
              Read the Scilara Lovable rescue case study →
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5 border-t border-b border-light-outline-variant py-gutter-md lg:py-0 lg:divide-y lg:divide-light-outline-variant flex flex-col gap-gutter-xs lg:gap-0">
          <div className="flex items-center justify-between lg:py-gutter-md">
            <span className="font-mono text-mono-sm text-light-on-surface-variant">
              <span className="lg:hidden">TRACK RECORD</span>
              <span className="hidden lg:inline">
                EXPERIENCE &amp; TRACK RECORD
              </span>
            </span>
            <span className="font-mono text-mono-sm text-light-primary lg:text-light-primary">
              <span className="lg:hidden font-label text-label-sm">
                Direct Partner
              </span>
              <span className="hidden lg:inline font-mono">Direct Partner</span>
            </span>
          </div>
          <p className="font-body text-body-md text-light-on-surface-variant lg:hidden">
            10+ years of independent full-stack engineering—rescuing stalled
            AI-built and legacy apps and taking direct ownership through
            production launch.
          </p>
          <div className="hidden lg:flex lg:flex-col lg:gap-gutter-xs lg:py-gutter-md">
            <span className="font-title text-title-md text-light-on-surface">
              10+ years in full-stack engineering
            </span>
            <span className="font-body text-body-md text-light-on-surface-variant">
              Independent developer working directly with founders and teams to
              ship reliable software.
            </span>
          </div>
          <div className="hidden lg:flex lg:flex-col lg:gap-gutter-xs lg:py-gutter-md">
            <span className="font-title text-title-md text-light-on-surface">
              Prototype-to-production launches
            </span>
            <span className="font-body text-body-md text-light-on-surface-variant">
              Proven track record rescuing stalled AI-built and legacy apps into
              live products.
            </span>
          </div>
          <div className="hidden lg:flex lg:flex-col lg:gap-gutter-xs lg:py-gutter-md">
            <span className="font-title text-title-md text-light-on-surface">
              Single-point technical ownership
            </span>
            <span className="font-body text-body-md text-light-on-surface-variant">
              Frontend, backend, database cleanup, and cloud deployment handled
              end to end.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}