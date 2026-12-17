import type { CaseStudy } from "@/lib/case-studies";
import { pageContainer } from "@/lib/layout";

type CaseStudyChallengeRoleSectionProps = {
  challenge: CaseStudy["challenge"];
  role: CaseStudy["roleDetails"];
};

export function CaseStudyChallengeRoleSection({
  challenge,
  role,
}: CaseStudyChallengeRoleSectionProps) {
  return (
    <section className="bg-light-surface px-page-margin lg:px-0 py-section-sm lg:py-section-lg border-b border-light-outline-variant">
      <div className={`${pageContainer} flex flex-col gap-gutter-lg lg:grid lg:grid-cols-12 lg:gap-gutter-xl`}>
        <div className="lg:col-span-6 lg:pr-gutter-xl lg:border-r lg:border-light-outline-variant flex flex-col gap-gutter-md">
          <span className="font-mono text-mono-sm text-light-on-surface-variant">
            01 / THE CHALLENGE
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
            What the client needed
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            {challenge.summary}
          </p>
          {challenge.points.length > 0 ? (
            <ul className="flex flex-col gap-gutter-sm pt-gutter-md border-t border-light-outline-variant">
              {challenge.points.map((point) => (
                <li key={point} className="font-body text-body-md text-light-on-surface">
                  • {point}
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        <div className="lg:col-span-6 lg:pl-gutter-md flex flex-col gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs pt-gutter-md border-t border-light-outline-variant lg:pt-0 lg:border-t-0">
            <span className="font-mono text-mono-sm text-light-on-surface-variant">
              02 / MY ROLE
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
              Ownership &amp; responsibilities
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              {role.summary}
            </p>
          </div>
          {role.responsibilities.length > 0 ? (
            <ul className="flex flex-col gap-gutter-sm pt-gutter-md border-t border-light-outline-variant">
              {role.responsibilities.map((item) => (
                <li key={item} className="font-body text-body-md text-light-on-surface">
                  • {item}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>
    </section>
  );
}

type CaseStudySolutionResultsSectionProps = {
  solution: CaseStudy["solution"];
  results: CaseStudy["results"];
};

export function CaseStudySolutionResultsSection({
  solution,
  results,
}: CaseStudySolutionResultsSectionProps) {
  return (
    <section className="bg-light-surface-container-low px-page-margin lg:px-0 py-section-sm lg:py-section-lg border-b border-light-outline-variant">
      <div
        className={`${pageContainer} flex flex-col gap-gutter-lg lg:grid lg:grid-cols-12 lg:gap-gutter-xl lg:items-start`}
      >
        <div className="flex lg:col-span-7 flex-col gap-gutter-md lg:pr-gutter-lg">
          <span className="font-mono text-mono-sm text-light-on-surface-variant">
            03 / THE SOLUTION
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:font-display lg:text-display-md text-light-on-surface">
            What was built and how key challenges were solved.
          </h2>
          <p className="font-body text-body-md lg:text-body-lg text-light-on-surface-variant text-pretty">
            {solution.summary}
          </p>
          {solution.contributions.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg pt-gutter-md border-t border-light-outline-variant">
              {solution.contributions.map((contribution) => (
                <div key={contribution.title} className="flex flex-col gap-gutter-xs">
                  <h3 className="font-title text-title-md text-light-on-surface">
                    {contribution.title}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {contribution.description}
                  </p>
                </div>
              ))}
            </div>
          ) : null}
        </div>

        <div className="lg:col-span-5 bg-dark-surface text-dark-on-surface rounded-sm p-gutter-md lg:p-gutter-xl flex flex-col gap-gutter-md lg:gap-gutter-lg">
          <span className="font-mono text-mono-sm text-dark-primary">
            04 / RESULTS &amp; IMPACT
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-dark-on-surface">
            Outcomes
          </h2>
          {results.length > 0 ? <ResultsList results={results} /> : null}
        </div>
      </div>
    </section>
  );
}

function ResultsList({ results }: { results: CaseStudy["results"] }) {
  return (
    <div className="flex flex-col divide-y divide-dark-outline-variant border-t border-dark-outline-variant">
      {results.map((result) => (
        <div
          key={result.headline}
          className="flex flex-col gap-gutter-xs py-gutter-md"
        >
          <span className="font-title text-title-md lg:text-title-lg text-dark-on-surface tabular-nums">
            {result.headline}
          </span>
          <span className="font-body text-body-md text-dark-on-surface-variant">
            {result.description}
          </span>
        </div>
      ))}
    </div>
  );
}

type CaseStudyTestimonialSectionProps = {
  testimonial: CaseStudy["testimonial"];
};

export function CaseStudyTestimonialSection({
  testimonial,
}: CaseStudyTestimonialSectionProps) {
  if (!testimonial) {
    return null;
  }

  return (
    <section
      data-optional-section="testimonial"
      className="bg-light-surface-container-low px-page-margin lg:px-0 py-section-sm lg:py-section-lg border-b border-light-outline-variant"
    >
      <blockquote
        className={`${pageContainer} w-full flex flex-col gap-gutter-md lg:gap-gutter-lg lg:py-gutter-md`}
      >
        <span className="font-mono text-mono-sm text-light-on-surface-variant">
          CLIENT TESTIMONIAL
        </span>
        <p
          className={
            testimonial.quote.length > 280
              ? "font-headline text-[20px] leading-[32px] text-light-on-surface text-pretty max-w-[68ch]"
              : "font-headline text-headline-lg-mobile lg:font-display lg:text-display-md text-light-on-surface text-pretty"
          }
        >
          {testimonial.quote}
        </p>
        <footer className="pt-gutter-sm lg:pt-gutter-md border-t border-light-outline-variant flex flex-col lg:flex-row lg:items-center lg:justify-between gap-gutter-sm">
          <span className="font-title text-title-md text-light-on-surface">
            {testimonial.attribution}
          </span>
          <span className="font-mono text-mono-sm text-light-primary hidden lg:inline">
            Verified Review
          </span>
          <span className="font-label text-label-sm text-light-on-surface-variant lg:hidden">
            Verified Review
          </span>
        </footer>
      </blockquote>
    </section>
  );
}
