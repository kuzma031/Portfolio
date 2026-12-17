import type { CaseStudy, CaseStudySlug } from "@/lib/case-studies";
import { caseStudyHref } from "@/lib/case-studies";
import {
  CONTACT_EMAIL,
  DEFAULT_DESCRIPTION,
  DEFAULT_OG_IMAGE,
  FOUNDER_ALTERNATE_NAME,
  FOUNDER_NAME,
  FOUNDER_ROLE,
  SAME_AS_URLS,
  SITE_NAME,
  SITE_URL,
} from "@/lib/site";

function JsonLdScript({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

const organizationRef = { "@id": `${SITE_URL}/#organization` };
const personRef = { "@id": `${SITE_URL}/#person` };

export function HomeJsonLd() {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: SITE_NAME,
        url: SITE_URL,
        description: DEFAULT_DESCRIPTION,
        inLanguage: "en",
        publisher: organizationRef,
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: SITE_URL,
        logo: `${SITE_URL}/images/icon.png`,
        image: `${SITE_URL}${DEFAULT_OG_IMAGE.url}`,
        email: `mailto:${CONTACT_EMAIL}`,
        founder: personRef,
        sameAs: [...SAME_AS_URLS],
        description: DEFAULT_DESCRIPTION,
      },
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: FOUNDER_NAME,
        alternateName: FOUNDER_ALTERNATE_NAME,
        jobTitle: FOUNDER_ROLE,
        url: SITE_URL,
        image: `${SITE_URL}/images/avatar.jpg`,
        email: `mailto:${CONTACT_EMAIL}`,
        worksFor: organizationRef,
        sameAs: [...SAME_AS_URLS],
        knowsAbout: [
          "AI-built application rescue",
          "Next.js",
          "React Native",
          "Supabase",
          "TypeScript",
          "Python",
          "FastAPI",
          "PostgreSQL",
          "Stripe",
          "RevenueCat",
          "AWS",
          "Production web and mobile deployment",
        ],
      },
    ],
  };

  return <JsonLdScript data={graph} />;
}

export function CaseStudyJsonLd({
  slug,
  study,
}: {
  slug: CaseStudySlug;
  study: CaseStudy;
}) {
  const pageUrl = `${SITE_URL}${caseStudyHref(slug)}`;
  const imageUrl = study.heroImage
    ? `${SITE_URL}${study.heroImage.src}`
    : `${SITE_URL}${DEFAULT_OG_IMAGE.url}`;

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: SITE_NAME,
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Selected Work",
            item: `${SITE_URL}/#work`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: study.title,
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "CreativeWork",
        "@id": `${pageUrl}#case-study`,
        url: pageUrl,
        name: study.seo.h1,
        headline: study.seo.h1,
        description: study.seo.description,
        image: imageUrl,
        inLanguage: "en",
        keywords: study.techStack.join(", "),
        author: {
          "@type": "Person",
          "@id": `${SITE_URL}/#person`,
          name: FOUNDER_NAME,
          alternateName: FOUNDER_ALTERNATE_NAME,
          url: SITE_URL,
        },
        publisher: {
          "@type": "Organization",
          "@id": `${SITE_URL}/#organization`,
          name: SITE_NAME,
          url: SITE_URL,
        },
        ...(study.websiteUrl ? { sameAs: [study.websiteUrl] } : {}),
      },
    ],
  };

  return <JsonLdScript data={graph} />;
}
