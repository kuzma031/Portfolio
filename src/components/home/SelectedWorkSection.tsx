import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { TechTag } from "@/components/ui/TechTag";
import { caseStudyHref, type CaseStudySlug } from "@/lib/case-studies";
import { pageContainer } from "@/lib/layout";

const caseStudyLinkClass =
  "hover:text-light-primary transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary";

const caseStudyMediaLinkClass =
  "block rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary";

function KeyOutcome({ children }: { children: ReactNode }) {
  return (
    <div className="border-l-2 border-light-primary pl-gutter-md py-1 flex flex-col gap-gutter-xs">
      <span className="font-mono text-mono-sm text-light-primary block lg:inline">
        KEY OUTCOME
      </span>
      <p className="font-label text-label-sm lg:font-body lg:text-body-md text-light-on-surface">
        {children}
      </p>
    </div>
  );
}

function CaseStudyMediaLink({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Link href={href} className={`${caseStudyMediaLinkClass} ${className ?? ""}`}>
      {children}
    </Link>
  );
}

export function SelectedWorkSection() {
  return (
    <section
      id="work"
      className="bg-light-surface-container-low px-page-margin lg:px-0 py-section-sm lg:py-section-lg border-b border-light-outline-variant"
    >
      <div className={`${pageContainer} flex flex-col gap-gutter-lg lg:gap-gutter-xl`}>
        <div className="flex flex-col gap-gutter-xs pb-gutter-sm lg:pb-gutter-lg border-b border-light-outline-variant lg:flex-row lg:items-end lg:justify-between lg:gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-mono text-mono-sm text-light-on-surface-variant">
              SELECTED WORK
            </span>
            <h2 className="font-display text-display-md-mobile lg:text-display-md text-light-on-surface">
              Products built, rescued, and shipped.
            </h2>
          </div>
          <p className="hidden lg:block font-body text-body-md text-light-on-surface-variant max-w-md text-pretty">
            Real production deliveries across AI app rescues, legacy codebase
            takeovers, and full-stack builds from scratch.
          </p>
        </div>

        <div className="divide-y divide-light-outline-variant lg:divide-none">
          {/* Scilara */}
          <article className="py-gutter-lg lg:py-gutter-xl flex flex-col gap-gutter-md lg:grid lg:grid-cols-12 lg:gap-gutter-xl lg:items-center lg:border-b lg:border-light-outline-variant">
            <ScilaraProjectMedia />
            <ProjectCopy
              className="lg:col-span-5"
              href={caseStudyHref("scilara")}
              eyebrow="01 · EDTECH / SAT & ACT PREPARATION"
              title="Scilara"
              titleClass="font-headline text-headline-lg-mobile lg:font-display lg:text-display-md"
              role="Role: Full-Stack Developer · AI App Rescue & Production Launch"
              tech={["Supabase", "Next.js", "AI"]}
              body={
                <>
                  <span className="lg:hidden">
                    An educational platform helping students prepare for SAT and ACT
                    exams. Rescued an application initially built with
                    Lovable—restructured its backend and database, resolved
                    underlying issues, and moved the platform into production.
                  </span>
                  <span className="hidden lg:inline">
                    An educational platform helping students prepare for SAT and ACT
                    exams. Brought in to rescue an application initially built with
                    Lovable that wasn&apos;t ready for production—restructured its
                    backend and database, resolved underlying issues, and moved the
                    platform into production.
                  </span>
                </>
              }
              outcome={
                <>
                  <span className="lg:hidden">
                    Database reduced from 300+ to ~40 tables and Edge Functions from
                    300+ to 50+, supporting six user roles.
                  </span>
                  <span className="hidden lg:inline">
                    Production database reduced from 300+ tables to ~40 tables and
                    Edge Functions reduced from 300+ to 50+, supporting six user
                    roles.
                  </span>
                </>
              }
            />
          </article>

          {/* VOICED */}
          <article className="py-gutter-lg lg:py-gutter-xl flex flex-col gap-gutter-md lg:grid lg:grid-cols-12 lg:gap-gutter-xl lg:items-center lg:border-b lg:border-light-outline-variant">
            <VoicedImage slug="voiced" />
            <ProjectCopy
              className="order-2 lg:order-1 lg:col-span-5"
              href={caseStudyHref("voiced")}
              eyebrow="02 · SOCIAL MEDIA PLATFORM"
              title="VOICED"
              titleClass="font-headline text-headline-lg-mobile lg:font-display lg:text-display-md"
              role="Role: Full-Stack Developer"
              tech={["Next.js", "React Native", "Python", "FastAPI"]}
              body={
                <>
                  <span className="lg:hidden">
                    A social media platform designed to connect people while
                    preventing bots from signing up. Took over the codebase after a
                    previous team&apos;s delivery, fixed the issues, completed the
                    application, and moved it into production.
                  </span>
                  <span className="hidden lg:inline">
                    A social media platform designed to connect people while
                    preventing bots from signing up. Brought in after the previous
                    team delivered an application that wasn&apos;t working
                    properly—took over the codebase, fixed the issues, completed the
                    application, and moved it into production.
                  </span>
                </>
              }
              outcome={
                <>
                  <span className="lg:hidden">
                    Turned an unreliable existing implementation into a working
                    production platform.
                  </span>
                  <span className="hidden lg:inline">
                    Turned an unreliable existing implementation into a working
                    production platform through full-stack takeover.
                  </span>
                </>
              }
            />
          </article>

          <SecondaryProjects />
        </div>
      </div>
    </section>
  );
}

function ScilaraProjectMedia() {
  return (
    <div className="lg:col-span-7">
      <CaseStudyMediaLink href={caseStudyHref("scilara")}>
        <div className="border border-light-outline-variant rounded-sm overflow-hidden bg-dark-surface aspect-[16/10] flex items-center justify-center hover:border-light-primary transition-colors duration-state-change">
          <Image
            src="/images/scilara.png"
            alt="Scilara SAT and ACT preparation platform"
            width={1200}
            height={750}
            sizes="(max-width: 1024px) 100vw, 700px"
            className="w-full h-full object-contain"
          />
        </div>
      </CaseStudyMediaLink>
    </div>
  );
}

type ProjectCopyProps = {
  className?: string;
  href: string;
  eyebrow: string;
  title: string;
  titleClass: string;
  role: string;
  tech: string[];
  body: ReactNode;
  outcome: ReactNode;
};

function ProjectCopy({
  className,
  href,
  eyebrow,
  title,
  titleClass,
  role,
  tech,
  body,
  outcome,
}: ProjectCopyProps) {
  return (
    <div className={`flex flex-col gap-gutter-xs lg:gap-gutter-md ${className ?? "lg:col-span-5"}`}>
      <span className="font-mono text-mono-sm text-light-on-surface-variant">
        {eyebrow}
      </span>
      <h3 className={`${titleClass} text-light-on-surface`}>
        <Link href={href} className={caseStudyLinkClass}>
          {title}
        </Link>
      </h3>
      <span className="font-label text-label-sm lg:text-label-lg text-light-on-surface">
        {role}
      </span>
      <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
        <span className="font-mono text-mono-sm text-light-on-surface-variant mr-1">
          Tech:
        </span>
        {tech.map((t) => (
          <TechTag key={t}>{t}</TechTag>
        ))}
      </div>
      <p className="font-body text-body-md text-light-on-surface-variant text-pretty pt-1 lg:pt-0">
        {body}
      </p>
      <KeyOutcome>{outcome}</KeyOutcome>
    </div>
  );
}

function VoicedImage({ slug }: { slug: CaseStudySlug }) {
  return (
    <div className="order-1 lg:order-2 lg:col-span-7">
      <CaseStudyMediaLink href={caseStudyHref(slug)}>
        <div className="border border-light-outline-variant rounded-sm overflow-hidden bg-light-surface-container-lowest aspect-[16/10] flex items-center justify-center hover:border-light-primary transition-colors duration-state-change">
          <Image
            src="/images/screenshots/voiced/og.png"
            alt="VOICED cross-platform social app preview"
            width={1200}
            height={750}
            sizes="(max-width: 1024px) 100vw, 700px"
            className="w-full h-full object-contain"
          />
        </div>
      </CaseStudyMediaLink>
    </div>
  );
}

function SecondaryProjects() {
  return (
    <div className="pt-0 lg:pt-gutter-lg grid grid-cols-1 lg:grid-cols-2 gap-0 lg:gap-gutter-xl lg:items-start divide-y lg:divide-y-0 divide-light-outline-variant">
      <article className="py-gutter-lg lg:py-0 flex flex-col gap-gutter-sm lg:gap-gutter-md">
        <VoicedMarketImage />
        <div className="flex items-center justify-between gap-gutter-sm pt-gutter-xs lg:pt-0">
          <span className="font-mono text-mono-sm text-light-on-surface-variant">
            03 · ONLINE MARKETPLACE / DEALS & OFFERS
          </span>
          <Link
            href="https://voicedmarket.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-mono-sm text-light-primary hover:underline"
          >
            voicedmarket.com ↗
          </Link>
        </div>
        <h3 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
          <Link href={caseStudyHref("voicedmarket")} className={caseStudyLinkClass}>
            VoicedMarket
          </Link>
        </h3>
        <span className="font-label text-label-lg text-light-on-surface">
          Role: Full-Stack Developer · Existing Product Takeover
        </span>
        <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
          <span className="font-mono text-mono-sm text-light-on-surface-variant mr-1">
            Tech:
          </span>
          {["Next.js", "Python", "Firebase", "Postgres"].map((t) => (
            <TechTag key={t}>{t}</TechTag>
          ))}
        </div>
        <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
          An online marketplace where users discover deals, offers, and products
          from businesses, independent sellers, and brands across categories.
          Joined to take over an existing implementation needing substantial
          work, resolved issues left by the previous team, and improved platform
          reliability.
        </p>
        <KeyOutcome>
          Transformed an unfinished and unreliable product into a working
          marketplace ready for real users.
        </KeyOutcome>
      </article>

      <article className="py-gutter-lg lg:py-0 flex flex-col gap-gutter-sm lg:gap-gutter-md">
        <GridZoneImage />
        <div className="pt-gutter-xs lg:pt-0">
          <span className="font-mono text-mono-sm text-light-on-surface-variant">
            04 · WEB3 / SOCIAL PLATFORM
          </span>
        </div>
        <h3 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
          <Link href={caseStudyHref("gridzone")} className={caseStudyLinkClass}>
            GridZone
          </Link>
        </h3>
        <span className="font-label text-label-lg text-light-on-surface">
          Role: Full-Stack Developer · Built From Scratch
        </span>
        <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
          <span className="font-mono text-mono-sm text-light-on-surface-variant mr-1">
            Tech:
          </span>
          {["React", "Node.js", "MongoDB", "AWS"].map((t) => (
            <TechTag key={t}>{t}</TechTag>
          ))}
        </div>
        <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
          A Web3 social platform built around connecting users and buying and
          selling NFTs. Hired to develop the platform from scratch and take
          responsibility for getting the complete product built, deployed, and
          live in production.
        </p>
        <KeyOutcome>
          Built with the MERN stack, deployed on AWS with Nginx, and attracted a
          large number of users after launch.
        </KeyOutcome>
      </article>
    </div>
  );
}

function VoicedMarketImage() {
  return (
    <CaseStudyMediaLink href={caseStudyHref("voicedmarket")}>
      <div className="border border-light-outline-variant rounded-sm overflow-hidden aspect-[16/10] bg-light-surface-container-lowest hover:border-light-primary transition-colors duration-state-change">
        <Image
          src="/images/screenshots/voicedmarket/og.png"
          alt="VoicedMarket deals marketplace preview"
          width={1200}
          height={750}
          sizes="(max-width: 1024px) 100vw, 600px"
          className="w-full h-full object-cover object-top"
        />
      </div>
    </CaseStudyMediaLink>
  );
}

function GridZoneImage() {
  return (
    <CaseStudyMediaLink href={caseStudyHref("gridzone")}>
      <div className="border border-light-outline-variant rounded-sm overflow-hidden aspect-[16/10] bg-dark-surface hover:border-light-primary transition-colors duration-state-change">
        <Image
          src="/images/grid.png"
          alt="GridZone Web3 social and NFT platform preview"
          width={1200}
          height={750}
          sizes="(max-width: 1024px) 100vw, 600px"
          className="w-full h-full object-cover object-center"
        />
      </div>
    </CaseStudyMediaLink>
  );
}