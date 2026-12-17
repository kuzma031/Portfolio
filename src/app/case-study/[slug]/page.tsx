import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CaseStudyPageContent } from "@/components/case-study/CaseStudyPageContent";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import {
  CASE_STUDY_SLUGS,
  caseStudyHref,
  getCaseStudy,
  isCaseStudySlug,
} from "@/lib/case-studies";
import { pageContainer } from "@/lib/layout";
import { DEFAULT_OG_IMAGE, FOUNDER_NAME, SITE_NAME } from "@/lib/site";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return CASE_STUDY_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  if (!isCaseStudySlug(slug)) {
    notFound();
  }

  const study = getCaseStudy(slug);
  const canonicalPath = caseStudyHref(slug);
  const ogImageUrl =
    study.seo.ogImage ?? study.heroImage?.src ?? DEFAULT_OG_IMAGE.url;
  const ogImageAlt = study.heroImage?.alt ?? `${study.title} case study`;

  return {
    title: study.seo.title,
    description: study.seo.description,
    authors: [{ name: FOUNDER_NAME }],
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      type: "article",
      url: canonicalPath,
      siteName: SITE_NAME,
      title: `${study.seo.title} | ${SITE_NAME}`,
      description: study.seo.description,
      images: [
        {
          url: ogImageUrl,
          alt: ogImageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${study.seo.title} | ${SITE_NAME}`,
      description: study.seo.description,
      images: [ogImageUrl],
    },
  };
}

function CaseStudyMainFallback() {
  return (
    <main
      className="flex-1 animate-pulse"
      aria-busy="true"
      aria-label="Loading case study"
    >
      <section className="bg-light-surface px-page-margin lg:px-0 py-section-sm lg:py-section-md">
        <div className={`${pageContainer} flex flex-col gap-gutter-lg`}>
          <div className="h-4 w-48 rounded bg-light-on-surface/10" />
          <div className="h-12 max-w-2xl rounded bg-light-on-surface/10" />
          <div className="h-24 max-w-3xl rounded bg-light-on-surface/10" />
        </div>
      </section>
      <section className="px-page-margin lg:px-0 py-section-sm">
        <div className={`${pageContainer} flex flex-col gap-gutter-md`}>
          <div className="h-6 w-40 rounded bg-light-on-surface/10" />
          <div className="h-32 rounded bg-light-on-surface/10" />
        </div>
      </section>
    </main>
  );
}

async function CaseStudyMain({ params }: PageProps) {
  const { slug } = await params;
  if (!isCaseStudySlug(slug)) {
    notFound();
  }

  return <CaseStudyPageContent slug={slug} />;
}

export default function CaseStudyPage({ params }: PageProps) {
  return (
    <>
      <SiteHeader variant="case-study" />
      <Suspense fallback={<CaseStudyMainFallback />}>
        <CaseStudyMain params={params} />
      </Suspense>
      <SiteFooter variant="case-study" />
    </>
  );
}
