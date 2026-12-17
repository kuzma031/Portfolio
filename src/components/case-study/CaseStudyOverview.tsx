import type { CaseStudy } from "@/lib/case-studies";
import { pageContainer } from "@/lib/layout";

type CaseStudyOverviewProps = {
  study: Pick<CaseStudy, "projectType" | "role" | "engagement" | "techStack">;
};

export function CaseStudyOverview({ study }: CaseStudyOverviewProps) {
  const rows = [
    { label: "PROJECT TYPE", value: study.projectType },
    { label: "MY ROLE", value: study.role },
    { label: "ENGAGEMENT TYPE", value: study.engagement },
  ] as const;

  return (
    <section className="bg-dark-surface text-dark-on-surface px-page-margin lg:px-0 py-gutter-xl lg:py-section-sm border-b border-dark-outline-variant">
      <div className={pageContainer}>
        <div className="divide-y divide-dark-outline-variant lg:grid lg:grid-cols-4 lg:divide-y-0 lg:divide-x lg:divide-dark-outline-variant">
          {rows.map((row, index) => (
            <div
              key={row.label}
              className={`py-gutter-md flex flex-col gap-gutter-xs ${
                index === 0 ? "lg:pr-gutter-lg" : "lg:px-gutter-lg"
              }`}
            >
              <span className="font-mono text-label-sm lg:text-mono-sm text-dark-on-surface-variant">
                {row.label}
              </span>
              <span className="font-title text-title-md lg:text-title-lg text-dark-on-surface">
                {row.value}
              </span>
            </div>
          ))}
          <div className="pt-gutter-md lg:pt-0 lg:pl-gutter-lg flex flex-col gap-gutter-xs">
            <span className="font-mono text-label-sm lg:text-mono-sm text-dark-on-surface-variant">
              TECH STACK
            </span>
            <div className="flex flex-wrap gap-1.5 pt-0.5">
              {study.techStack.map((tag) => (
                <span
                  key={tag}
                  className="font-label text-label-sm px-2 py-0.5 rounded-sm bg-dark-surface-container border border-dark-outline-variant text-dark-on-surface"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
