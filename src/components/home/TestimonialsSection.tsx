import Image from "next/image";
import Link from "next/link";
import { caseStudyHref } from "@/lib/case-studies";
import { pageContainer } from "@/lib/layout";
import { SOCIAL_LINKS } from "@/lib/site";

const scilaraReviewImage = {
  src: "/images/testimonials/upwork-scilara.png",
  width: 712,
  height: 493,
  alt: "Upwork review screenshot from Scilara",
} as const;

const featuredQuoteClass =
  "font-headline text-[20px] leading-[32px] text-light-on-surface text-pretty";

const featuredQuote = `“Djordje is one of the best engineers I've worked with, full stop. He single-handedly took an ambitious SAT-prep platform from a rough prototype to a real production system — question bank, adaptive engine, scoring pipeline, full infrastructure migration — and did it with a level of ownership I rarely see in a contractor. What set him apart wasn't just execution, though that was excellent. It was judgment. More than once he pushed back on my approach with a better design — simpler, more maintainable, and right about tradeoffs I hadn't fully thought through. He consistently refused to build complexity for problems that didn't exist yet, which kept the codebase clean. And he flagged issues proactively, before they became problems, rather than waiting to be told. He communicates clearly, hits his commitments, and genuinely cares about building the thing well rather than just closing the ticket. If you're lucky enough to have him available, hire him. I'd work with him again in a heartbeat.”`;

const reviews = [
  {
    id: "gridzone",
    quote:
      "“We were very lucky to have come across Djordje, his skills, quality of work and his personality are second to none. Highly recommended !!!”",
    image: {
      src: "/images/testimonials/upwork-gridzone.png",
      width: 709,
      height: 240,
      alt: "Upwork review screenshot from GridZone",
    },
    attribution: "GridZone",
  },
  {
    id: "scorpio",
    quote:
      "“I've hired many people from Upwork and Djorde is one of the best! Would recommend Djorde to anyone that is looking to a good developer. He is super good in communication, doesn't stop still everything is perfect and is very skilled.”",
    image: {
      src: "/images/testimonials/upwork-scorpio.png",
      width: 710,
      height: 292,
      alt: "Upwork review screenshot from Scorpio",
    },
    attribution: "Scorpio",
  },
  {
    id: "upwork-2",
    quote:
      "“Very easy to work with and knows his stuff! Highly recommend and definitely will hire for other projects!”",
    image: {
      src: "/images/testimonials/upwork-2.png",
      width: 710,
      height: 239,
      alt: "Upwork review screenshot",
    },
    attribution: "Upwork client",
  },
  {
    id: "upwork-3",
    quote:
      "“Djordje is responsive, flexible and talented. He always makes sure the job is done well and on time. He's easy to communicate with and friendly!”",
    image: {
      src: "/images/testimonials/upwork-3.png",
      width: 710,
      height: 236,
      alt: "Upwork review screenshot",
    },
    attribution: "Upwork client",
  },
  {
    id: "upwork-4",
    quote:
      "“Great work! Always fast, thorough, thoughtful and easy to communicate with!”",
    image: {
      src: "/images/testimonials/upwork-4.png",
      width: 712,
      height: 219,
      alt: "Upwork review screenshot",
    },
    attribution: "Upwork client",
  },
  {
    id: "upwork-5",
    quote:
      "“Always awesome working with Djordje. He's a great communicator and delivers excellent work.”",
    image: {
      src: "/images/testimonials/upwork-5.png",
      width: 709,
      height: 221,
      alt: "Upwork review screenshot",
    },
    attribution: "Upwork client",
  },
] as const;

type ReviewImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

function ReviewScreenshot({ image }: { image: ReviewImage }) {
  return (
    <div className="border border-light-outline-variant rounded-sm overflow-hidden bg-light-surface-container-lowest w-full">
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        className="w-full h-auto block"
        sizes="(max-width: 1024px) 100vw, 50vw"
      />
    </div>
  );
}

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="bg-light-surface px-page-margin lg:px-0 py-section-sm lg:py-section-lg border-b border-light-outline-variant"
    >
      <div
        className={`${pageContainer} flex flex-col gap-gutter-lg lg:gap-gutter-xl`}
      >
        <div className="flex flex-col gap-gutter-xs pb-gutter-sm lg:pb-gutter-md border-b border-light-outline-variant lg:gap-gutter-sm">
          <span className="font-mono text-mono-sm text-light-on-surface-variant">
            TESTIMONIALS
          </span>
          <h2 className="font-display text-display-md-mobile lg:text-display-md text-light-on-surface">
            What Clients Say
          </h2>
          <p className="font-body text-body-md lg:text-body-lg text-light-on-surface-variant text-balance">
            Feedback from founders and teams I&apos;ve worked with on{" "}
            <a
              href={SOCIAL_LINKS.upwork}
              target="_blank"
              rel="noopener noreferrer"
              className="text-light-primary hover:underline"
            >
              Upwork
            </a>{" "}
            and direct engagements.
          </p>
        </div>

        <blockquote className="hidden lg:grid lg:grid-cols-12 lg:gap-gutter-xl lg:items-start lg:py-gutter-lg lg:border-b lg:border-light-outline-variant">
          <div className="col-span-7">
            <p className={featuredQuoteClass}>{featuredQuote}</p>
          </div>
          <div className="col-span-5 flex flex-col gap-gutter-md">
            <ReviewScreenshot image={scilaraReviewImage} />
            <footer className="pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between gap-gutter-sm">
              <span className="font-label text-label-lg text-light-on-surface">
                Scilara · SAT/ACT education platform
              </span>
              <Link
                href={caseStudyHref("scilara")}
                className="font-label text-label-sm text-light-primary hover:underline"
              >
                Read case study →
              </Link>
            </footer>
          </div>
        </blockquote>

        <div className="divide-y divide-light-outline-variant lg:grid lg:grid-cols-2 lg:gap-x-gutter-xl lg:gap-y-gutter-xl lg:pt-gutter-md lg:divide-y-0">
          <blockquote className="py-gutter-lg lg:hidden flex flex-col gap-gutter-md">
            <p className={featuredQuoteClass}>{featuredQuote}</p>
            <ReviewScreenshot image={scilaraReviewImage} />
            <footer className="flex items-center justify-between gap-gutter-sm">
              <span className="font-label text-label-sm text-light-on-surface-variant">
                Scilara · SAT/ACT education platform
              </span>
              <Link
                href={caseStudyHref("scilara")}
                className="font-label text-label-sm text-light-primary hover:underline"
              >
                Case study →
              </Link>
            </footer>
          </blockquote>

          {reviews.map((review) => (
            <blockquote
              key={review.id}
              className="py-gutter-lg flex flex-col justify-between gap-gutter-md lg:pb-gutter-lg lg:border-b lg:border-light-outline-variant"
            >
              <p className="font-body text-body-md lg:text-body-lg text-light-on-surface text-pretty">
                {review.quote}
              </p>
              <div className="flex flex-col gap-gutter-sm">
                <ReviewScreenshot image={review.image} />
                <footer className="flex items-center justify-between gap-gutter-sm">
                  <span className="font-label text-label-lg text-light-on-surface-variant">
                    {review.attribution}
                  </span>
                  {review.id === "gridzone" ? (
                    <Link
                      href={caseStudyHref("gridzone")}
                      className="font-label text-label-sm text-light-primary hover:underline"
                    >
                      Read case study →
                    </Link>
                  ) : null}
                </footer>
              </div>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
