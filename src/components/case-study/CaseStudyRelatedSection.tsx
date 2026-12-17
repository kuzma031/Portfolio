import Link from "next/link";
import { caseStudyHref, getCaseStudy, type CaseStudySlug } from "@/lib/case-studies";
import { pageContainer } from "@/lib/layout";

type CaseStudyRelatedSectionProps = {
  relatedSlugs: readonly CaseStudySlug[];
};

export function CaseStudyRelatedSection({
  relatedSlugs,
}: CaseStudyRelatedSectionProps) {
  if (relatedSlugs.length === 0) {
    return null;
  }

  return (
    <section className="bg-light-surface px-page-margin lg:px-0 py-section-sm lg:py-section-md border-b border-light-outline-variant">
      <div className={`${pageContainer} flex flex-col gap-gutter-md lg:gap-gutter-lg`}>
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-gutter-sm">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-mono text-mono-sm text-light-on-surface-variant">
              RELATED CASE STUDIES
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:font-display lg:text-display-md text-light-on-surface">
              More production work
            </h2>
          </div>
          <Link
            href="/#services"
            className="font-label text-label-sm lg:text-label-lg text-light-primary hover:underline w-fit"
          >
            Explore engineering services →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md lg:gap-gutter-xl">
          {relatedSlugs.map((slug) => {
            const related = getCaseStudy(slug);
            return (
              <Link
                key={slug}
                href={caseStudyHref(slug)}
                className="group border border-light-outline-variant rounded-sm p-gutter-md lg:p-gutter-lg bg-light-surface-container-low hover:border-light-primary transition-colors duration-state-change flex flex-col gap-gutter-xs"
              >
                <span className="font-mono text-mono-sm text-light-on-surface-variant">
                  {related.engagement}
                </span>
                <h3 className="font-title text-title-md lg:text-title-lg text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change">
                  {related.title}
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  {related.headline}
                </p>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
