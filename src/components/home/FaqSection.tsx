import { pageContainer } from "@/lib/layout";

const faqs = [
  {
    question: "Can you take over an app built with Lovable, Bolt, Cursor, or Replit?",
    answer:
      "Yes. Kuzma Studio regularly inherits AI-generated and vibe-coded prototypes, audits the codebase and database, resolves broken authentication, API, and schema issues, and finishes the product for production launch.",
  },
  {
    question: "What do you check before launching an AI-built app to production?",
    answer:
      "We review data modeling and database security, authentication and user roles, API and Edge Function reliability, third-party integrations such as Stripe or RevenueCat, error handling, and deployment configuration so the product is maintainable after launch.",
  },
  {
    question: "Do you work on existing non-AI codebases and inherited projects?",
    answer:
      "Yes. Alongside AI-built app rescue, Kuzma Studio steps into existing web and mobile applications left unfinished or unstable by previous teams to fix bugs, complete core workflows, and ship reliably.",
  },
  {
    question: "What stack and platforms do you build with?",
    answer:
      "Core production work spans Next.js, React, React Native (Expo), TypeScript, Supabase, PostgreSQL, Firebase, Python/FastAPI, Node.js, MongoDB, Stripe, RevenueCat, and AWS.",
  },
  {
    question: "How does an engagement with Kuzma Studio start?",
    answer:
      "Start by booking a 30-minute call or sending a short project enquiry with your repo or product context, stack, and target timeline. You work directly with Đorđe Kuzmanović from initial audit through production launch.",
  },
] as const;

export function FaqSection() {
  return (
    <section
      id="faq"
      className="bg-light-surface-container-low px-page-margin lg:px-0 py-section-sm lg:py-section-lg border-b border-light-outline-variant"
    >
      <div className={`${pageContainer} flex flex-col gap-gutter-lg lg:gap-gutter-xl`}>
        <div className="flex flex-col gap-gutter-xs lg:gap-gutter-sm max-w-2xl">
          <span className="font-mono text-mono-sm text-light-on-surface-variant">
            FAQ
          </span>
          <h2 className="font-display text-display-md-mobile lg:text-display-md text-light-on-surface text-balance">
            Common questions from founders and teams.
          </h2>
        </div>

        <div className="border-t border-b border-light-outline-variant divide-y divide-light-outline-variant">
          {faqs.map((item) => (
            <div
              key={item.question}
              className="py-gutter-md lg:py-gutter-lg flex flex-col gap-gutter-xs lg:grid lg:grid-cols-12 lg:gap-gutter-xl"
            >
              <h3 className="lg:col-span-5 font-title text-title-md lg:text-title-lg text-light-on-surface text-pretty">
                {item.question}
              </h3>
              <p className="lg:col-span-7 font-body text-body-md text-light-on-surface-variant text-pretty">
                {item.answer}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
