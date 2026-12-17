import Link from "next/link";
import { caseStudyHref, type CaseStudySlug } from "@/lib/case-studies";
import { pageContainer } from "@/lib/layout";

const services = [
  {
    id: "01",
    label: "01 / AI-BUILT APPS",
    title: "AI-Built App Rescue & Deployment",
    bestFor:
      "Best for: Founders and businesses building with Lovable, Bolt, Claude Code, Cursor, or Replit.",
    description:
      "Got an application built with an AI coding tool (or vibe-coded prototype) that isn't ready to launch? Kuzma Studio takes over existing AI-generated codebases, audits the critical path, fixes architecture and database issues, and gets applications ready for production.",
    bullets: [
      "Fixing broken or unreliable AI-generated applications",
      "Resolving authentication, database, and API problems",
      "Completing unfinished features and integrations",
      "Improving code quality and application reliability",
      "Typical flow: audit → critical fixes → production launch",
    ],
    proof: {
      slug: "scilara" as CaseStudySlug,
      label: "See Scilara case study (Lovable → production) →",
    },
  },
  {
    id: "02",
    label: "02 / EXISTING CODEBASES",
    title: "Existing Product Improvement",
    bestFor: "Best for: Startups and agencies with existing applications.",
    description:
      "Already have a live application that needs attention? I step into existing codebases to fix problems, improve performance, develop new features, and make applications more reliable.",
    bullets: [
      "Taking over existing applications",
      "Fixing bugs and technical problems",
      "Improving performance and stability",
      "Adding features and integrations",
      "Refactoring and maintaining existing products",
    ],
    proof: {
      slug: "voiced" as CaseStudySlug,
      label: "See VOICED case study (cross-platform takeover) →",
    },
  },
  {
    id: "03",
    label: "03 / NEW PRODUCTS",
    title: "Web & Mobile Product Development",
    bestFor: "Best for: Founders and teams building new products.",
    description:
      "From the initial idea to launch, I help startups build complete web and mobile products with the frontend, backend, database, and integrations working together.",
    bullets: [
      "MVP and product development",
      "Frontend and backend development",
      "Database and API development",
      "Authentication and payment integrations",
      "Production deployment",
    ],
    proof: {
      slug: "gridzone" as CaseStudySlug,
      label: "See GridZone case study (built from scratch on AWS) →",
    },
  },
] as const;

export function ServicesSection() {
  return (
    <section
      id="services"
      className="bg-light-surface px-page-margin lg:px-0 py-section-sm lg:py-section-lg border-b border-light-outline-variant"
    >
      <div className={`${pageContainer} flex flex-col gap-gutter-lg lg:gap-gutter-xl`}>
        <div className="flex flex-col gap-gutter-xs lg:grid lg:grid-cols-12 lg:gap-gutter-lg lg:items-end lg:pb-gutter-md">
          <div className="lg:col-span-7 flex flex-col gap-gutter-sm">
            <span className="font-mono text-mono-sm text-light-on-surface-variant">
              HOW I HELP
            </span>
            <h2 className="font-display text-display-md-mobile lg:text-display-md text-light-on-surface text-balance">
              <span className="lg:hidden">Services built around product outcomes.</span>
              <span className="hidden lg:inline">
                Focused engineering services built around product outcomes.
              </span>
            </h2>
          </div>
          <div className="hidden lg:block lg:col-span-5">
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Whether you need an AI-built prototype rescued for launch, an
              existing product stabilized, or a new web and mobile application
              built from scratch.
            </p>
          </div>
        </div>

        <div className="border-t border-b border-light-outline-variant divide-y divide-light-outline-variant">
          {services.map((service) => (
            <article
              key={service.id}
              className="py-gutter-lg lg:py-gutter-xl flex flex-col gap-gutter-sm lg:grid lg:grid-cols-12 lg:gap-gutter-xl lg:items-start"
            >
              <ServiceAside service={service} />
              <ServiceBody service={service} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

type Service = (typeof services)[number];

function ServiceAside({ service }: { service: Service }) {
  return (
    <div className="lg:col-span-5 flex flex-col gap-gutter-sm lg:pl-gutter-lg">
      <span className="font-mono text-mono-sm text-light-primary">
        {service.label}
      </span>
      <h3 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
        {service.title}
      </h3>
      <span className="font-label text-label-sm text-light-on-surface-variant pt-gutter-xs lg:order-last">
        {service.bestFor}
      </span>
    </div>
  );
}

function ServiceBody({ service }: { service: Service }) {
  return (
    <div className="lg:col-span-7 flex flex-col gap-gutter-md">
      <p className="font-body text-body-md lg:text-body-lg text-light-on-surface-variant text-pretty">
        {service.description}
      </p>
      <ul className="flex flex-col gap-1 lg:grid lg:grid-cols-2 lg:gap-x-gutter-lg lg:gap-y-2 pt-gutter-sm lg:pt-gutter-md border-t border-light-outline-variant">
        {service.bullets.map((bullet, index) => (
          <li
            key={bullet}
            className={`font-label text-label-sm lg:font-body lg:text-body-md text-light-on-surface ${
              index === service.bullets.length - 1 && service.bullets.length === 5
                ? "lg:col-span-2"
                : ""
            }`}
          >
            • {bullet}
          </li>
        ))}
      </ul>
      <Link
        href={caseStudyHref(service.proof.slug)}
        className="font-label text-label-sm lg:text-label-lg text-light-primary hover:underline w-fit"
      >
        {service.proof.label}
      </Link>
    </div>
  );
}
