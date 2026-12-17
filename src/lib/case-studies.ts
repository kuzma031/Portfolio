import { CASE_STUDY_CONTENT } from "@/lib/case-study-content";

export const CASE_STUDIES = CASE_STUDY_CONTENT;

export type CaseStudySlug = keyof typeof CASE_STUDIES;
export type CaseStudy = (typeof CASE_STUDIES)[CaseStudySlug];

export function caseStudyHref(slug: CaseStudySlug): string {
  return `/case-study/${slug}`;
}

export function isCaseStudySlug(value: string): value is CaseStudySlug {
  return value in CASE_STUDIES;
}

export function getCaseStudy(slug: CaseStudySlug): CaseStudy {
  return CASE_STUDIES[slug];
}

export const CASE_STUDY_SLUGS = Object.keys(CASE_STUDIES) as CaseStudySlug[];
