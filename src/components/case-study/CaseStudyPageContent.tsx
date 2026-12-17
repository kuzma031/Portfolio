import { CaseStudyCtaSection } from "@/components/case-study/CaseStudyCtaSection";
import {
  CaseStudyChallengeRoleSection,
  CaseStudySolutionResultsSection,
  CaseStudyTestimonialSection,
} from "@/components/case-study/CaseStudyContentSections";
import { CaseStudyGallerySection } from "@/components/case-study/CaseStudyGallerySection";
import { CaseStudyHero } from "@/components/case-study/CaseStudyHero";
import { CaseStudyOverview } from "@/components/case-study/CaseStudyOverview";
import { CaseStudyRelatedSection } from "@/components/case-study/CaseStudyRelatedSection";
import { CaseStudyJsonLd } from "@/components/seo/JsonLd";
import { getCaseStudy, type CaseStudySlug } from "@/lib/case-studies";

type CaseStudyPageContentProps = {
  slug: CaseStudySlug;
};

export function CaseStudyPageContent({ slug }: CaseStudyPageContentProps) {
  const study = getCaseStudy(slug);

  return (
    <main id="top" className="flex-1">
      <CaseStudyJsonLd slug={slug} study={study} />
      <article>
        <CaseStudyHero study={study} />
        <CaseStudyOverview study={study} />
        <CaseStudyChallengeRoleSection
          challenge={study.challenge}
          role={study.roleDetails}
        />
        <CaseStudySolutionResultsSection
          solution={study.solution}
          results={study.results}
        />
        {study.gallery.length > 0 ? (
          <CaseStudyGallerySection items={study.gallery} />
        ) : null}
        {study.testimonial ? (
          <CaseStudyTestimonialSection testimonial={study.testimonial} />
        ) : null}
      </article>
      <CaseStudyRelatedSection relatedSlugs={study.relatedSlugs} />
      <CaseStudyCtaSection cta={study.cta} />
    </main>
  );
}
