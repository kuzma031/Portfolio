import Image from "next/image";
import Link from "next/link";
import { MaterialSymbol } from "@/components/ui/MaterialSymbol";
import type { CaseStudy } from "@/lib/case-studies";
import { pageContainer } from "@/lib/layout";

type CaseStudyHeroProps = {
  study: CaseStudy;
};

export function CaseStudyHero({ study }: CaseStudyHeroProps) {
  const { title, label, headline, description, heroImage, websiteUrl, seo } =
    study;
  const websiteLabel = websiteUrl
    ? new URL(websiteUrl).host.replace(/^www\./, "")
    : null;

  return (
    <section className="bg-light-surface px-page-margin lg:px-0 py-section-sm lg:py-section-md">
      <div className={`${pageContainer} flex flex-col gap-gutter-lg lg:gap-gutter-xl`}>
        <div className="flex flex-col gap-gutter-sm lg:gap-gutter-md max-w-4xl">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 font-mono text-mono-sm text-light-on-surface-variant"
          >
            <Link href="/" className="hover:text-light-primary">
              Kuzma Studio
            </Link>
            <span aria-hidden>/</span>
            <Link href="/#work" className="hover:text-light-primary">
              Selected Work
            </Link>
            <span aria-hidden>/</span>
            <span className="text-light-on-surface">{title}</span>
          </nav>
          <Link
            href="/#work"
            className="inline-flex items-center gap-gutter-xs text-light-on-surface-variant hover:text-light-primary w-fit"
          >
            <MaterialSymbol name="arrow_back" className="text-[16px] lg:text-[18px]" />
            <span className="font-label text-label-sm lg:text-label-lg">
              Back to selected case studies
            </span>
          </Link>
          <span className="font-mono text-mono-sm text-light-on-surface-variant">
            CASE STUDY · {label}
          </span>
          <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
            {seo.h1}
          </h1>
          <p className="font-title text-title-md lg:text-title-lg text-light-on-surface text-pretty max-w-3xl">
            {headline}
          </p>
          <p className="font-body text-body-md lg:text-body-lg text-light-on-surface-variant text-pretty max-w-prose">
            {description}
          </p>
          {websiteUrl && websiteLabel ? (
            <a
              href={websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-mono-sm text-light-primary hover:underline w-fit"
            >
              {websiteLabel} ↗
            </a>
          ) : null}
        </div>

        {heroImage ? (
          <div className="relative overflow-hidden border border-light-outline-variant rounded-sm bg-light-surface-container-lowest aspect-[16/10] lg:aspect-[16/9]">
            <Image
              src={heroImage.src}
              alt={heroImage.alt}
              fill
              preload
              sizes="(max-width: 1024px) 100vw, 1200px"
              className="object-contain"
            />
          </div>
        ) : (
          // No local product screenshots for this case study yet.
          <div
            className="border border-light-outline-variant rounded-sm bg-light-surface-container-lowest aspect-[16/10] lg:aspect-[16/9]"
            aria-hidden="true"
          />
        )}
      </div>
    </section>
  );
}
