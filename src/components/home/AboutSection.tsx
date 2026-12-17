import Image from "next/image";
import Link from "next/link";
import { caseStudyHref } from "@/lib/case-studies";
import { pageContainer } from "@/lib/layout";

const studioFacts = [
  { label: "Studio", value: "Kuzma Studio (kuzma-studio.dev)" },
  { label: "Founder & Lead Developer", value: "Đorđe Kuzmanović (Djordje Kuzmanovic)" },
  { label: "Experience", value: "10+ years in full-stack software engineering" },
  { label: "Clients", value: "Global English-speaking founders, startups & agencies (remote)" },
  {
    label: "Core focus",
    value: "AI-built app rescue, existing codebase takeovers, web & mobile builds",
  },
  {
    label: "Primary stack",
    value: "Next.js, React Native, TypeScript, Supabase, PostgreSQL, Python/FastAPI, AWS",
  },
] as const;

export function AboutSection() {
  return (
    <section
      id="about"
      className="bg-light-surface-container-low px-page-margin lg:px-0 py-section-sm lg:py-section-lg border-b border-light-outline-variant"
    >
      <div
        className={`${pageContainer} flex flex-col gap-gutter-lg lg:grid lg:grid-cols-12 lg:gap-gutter-xl lg:items-start`}
      >
        <div className="lg:col-span-5 flex flex-col gap-gutter-md">
          <span className="font-mono text-mono-sm text-light-on-surface-variant">
            ABOUT KUZMA STUDIO
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:font-display lg:text-display-md text-light-on-surface text-balance">
            A single senior developer accountable for delivery.
          </h2>
          <div className="flex items-center gap-gutter-md pt-gutter-xs">
            <div className="relative w-48 h-48 lg:w-60 lg:h-60 rounded-full overflow-hidden border border-light-outline-variant shrink-0 bg-light-surface-container-lowest">
              <Image
                src="/images/avatar.jpg"
                alt="Đorđe Kuzmanović, Founder and Independent Full-Stack Developer at Kuzma Studio"
                fill
                sizes="(min-width: 1024px) 240px, 192px"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="font-title text-title-md text-light-on-surface">
                Đorđe Kuzmanović
              </span>
              <span className="font-body text-body-md text-light-on-surface-variant">
                Founder, Kuzma Studio
              </span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
          <p className="font-body text-body-md lg:text-body-lg text-light-on-surface text-pretty">
            Kuzma Studio is the independent full-stack software studio led by
            Đorđe Kuzmanović, with over 10 years of experience building web and
            mobile products, fixing existing applications, and helping global
            founders and agencies ship software to production.
          </p>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            Clients bring Kuzma Studio in to rescue unfinished AI-generated
            applications, step into existing codebases to resolve bugs and
            stabilize databases, or build new products from scratch. You work
            directly with Đorđe from initial audit through production launch—see
            the{" "}
            <Link
              href={caseStudyHref("scilara")}
              className="text-light-primary hover:underline"
            >
              Scilara case study
            </Link>{" "}
            for a concrete example.
          </p>

          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md pt-gutter-lg border-t border-light-outline-variant">
            {studioFacts.map((fact) => (
              <div key={fact.label} className="flex flex-col gap-0.5">
                <dt className="font-mono text-mono-sm text-light-on-surface-variant">
                  {fact.label}
                </dt>
                <dd className="font-body text-body-md text-light-on-surface">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
