import type { MetadataRoute } from "next";
import { CASE_STUDY_SLUGS, caseStudyHref, getCaseStudy } from "@/lib/case-studies";
import { SITE_LAST_MODIFIED, SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const caseStudyEntries: MetadataRoute.Sitemap = CASE_STUDY_SLUGS.map(
    (slug) => {
      const study = getCaseStudy(slug);
      return {
        url: `${SITE_URL}${caseStudyHref(slug)}`,
        lastModified: SITE_LAST_MODIFIED,
        changeFrequency: "monthly",
        priority: 0.8,
        ...(study.heroImage
          ? { images: [`${SITE_URL}${study.heroImage.src}`] }
          : {}),
      };
    },
  );

  return [
    {
      url: SITE_URL,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 1,
      images: [`${SITE_URL}/images/og.jpeg`],
    },
    ...caseStudyEntries,
  ];
}
