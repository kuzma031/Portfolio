export type CaseStudyImage = {
  src: string;
  alt: string;
};

export type CaseStudyGalleryItem = {
  src: string;
  alt: string;
  title: string;
  caption: string;
};

export type CaseStudyTestimonial = {
  quote: string;
  attribution: string;
};

export type CaseStudySeo = {
  title: string;
  description: string;
  h1: string;
  ogImage?: string;
};

export type CaseStudyCta = {
  headline: string;
  body: string;
  primaryLabel: string;
};

export type CaseStudyContent = {
  title: string;
  label: string;
  headline: string;
  description: string;
  projectType: string;
  role: string;
  engagement: string;
  techStack: readonly string[];
  websiteUrl: string | null;
  heroImage: CaseStudyImage | null;
  seo: CaseStudySeo;
  relatedSlugs: readonly ("scilara" | "voiced" | "voicedmarket" | "gridzone")[];
  cta: CaseStudyCta;
  challenge: {
    summary: string;
    points: readonly string[];
  };
  roleDetails: {
    summary: string;
    responsibilities: readonly string[];
  };
  solution: {
    summary: string;
    contributions: readonly {
      title: string;
      description: string;
    }[];
  };
  results: readonly {
    headline: string;
    description: string;
  }[];
  gallery: readonly CaseStudyGalleryItem[];
  testimonial: CaseStudyTestimonial | null;
};

function galleryScreens(
  directory: string,
  files: readonly string[],
  titleFor: (number: number) => string,
  caption: string,
): CaseStudyGalleryItem[] {
  return files.map((file, index) => {
    const title = titleFor(index + 1);
    return {
      src: `${directory}/${file}`,
      alt: title,
      title,
      caption,
    };
  });
}

const scilaraQuote = `“Djordje is one of the best engineers I've worked with, full stop. He single-handedly took an ambitious SAT-prep platform from a rough prototype to a real production system — question bank, adaptive engine, scoring pipeline, full infrastructure migration — and did it with a level of ownership I rarely see in a contractor. What set him apart wasn't just execution, though that was excellent. It was judgment. More than once he pushed back on my approach with a better design — simpler, more maintainable, and right about tradeoffs I hadn't fully thought through. He consistently refused to build complexity for problems that didn't exist yet, which kept the codebase clean. And he flagged issues proactively, before they became problems, rather than waiting to be told. He communicates clearly, hits his commitments, and genuinely cares about building the thing well rather than just closing the ticket. If you're lucky enough to have him available, hire him. I'd work with him again in a heartbeat.”`;

const gridZoneQuote = `“We were very lucky to have come across Djordje, his skills, quality of work and his personality are second to none. Highly recommended !!!”`;

export const CASE_STUDY_CONTENT = {
  scilara: {
    title: "Scilara",
    label: "SCILARA",
    headline:
      "Rescued an unmaintainable Lovable build and brought a six-role SAT/ACT platform to production.",
    description:
      "Scilara helps students prepare for the SAT and ACT. The client hired me after the Lovable-generated codebase became difficult and costly to maintain.",
    projectType: "EdTech / SAT & ACT Preparation Platform",
    role: "Full-Stack Developer",
    engagement: "AI App Rescue & Production Launch",
    techStack: ["Next.js", "Supabase"],
    websiteUrl: null,
    heroImage: {
      src: "/images/scilara.png",
      alt: "Scilara SAT and ACT preparation platform",
    },
    seo: {
      title: "Scilara — AI EdTech App Rescue & Supabase Optimization",
      description:
        "How I rescued a Lovable-built SAT/ACT EdTech platform by consolidating 300+ Supabase tables to ~40 and 300+ Edge Functions to 50+ for production launch.",
      h1: "Scilara: Lovable-to-production SAT/ACT platform rescue",
      ogImage: "/images/scilara.png",
    },
    relatedSlugs: ["voiced", "voicedmarket"],
    cta: {
      headline: "Need to rescue an AI-built or Supabase application?",
      body: "Book a 30-minute call with Đorđe Kuzmanović to review your codebase, database architecture, and path to production.",
      primaryLabel: "Book a 30-minute call",
    },
    challenge: {
      summary:
        "Scilara needed a production SAT and ACT platform, but the generated codebase was not ready to ship. More than 300 database tables, more than 300 Edge Functions, and six user roles made every change risky and expensive.",
      points: [
        "The Lovable-generated codebase was not production-ready.",
        "300+ database tables and 300+ Edge Functions made changes costly.",
        "The product still had to support six user roles.",
      ],
    },
    roleDetails: {
      summary:
        "I owned the full-stack rescue: simplifying the architecture and Supabase backend, keeping the product behavior the six roles required, and completing the move into production.",
      responsibilities: [
        "Own the rescue from the unmaintainable generated codebase through launch.",
        "Simplify the architecture and Supabase backend without dropping required behavior.",
        "Complete the production transition for all six user roles.",
      ],
    },
    solution: {
      summary:
        "I consolidated the database from 300+ tables to ~40 and reduced Edge Functions from 300+ to 50+, then restructured the platform around workflows that can be maintained in production.",
      contributions: [
        {
          title: "Database consolidation",
          description:
            "Reduced the schema from 300+ tables to ~40 while keeping the data the six roles depend on.",
        },
        {
          title: "Fewer Edge Functions",
          description:
            "Cut Edge Functions from 300+ to 50+ and reorganized them around maintainable production workflows.",
        },
      ],
    },
    results: [
      {
        headline: "Launched in production",
        description:
          "The SAT and ACT platform went live and still supports all six user roles.",
      },
      {
        headline: "300+ tables to ~40",
        description:
          "The production database was consolidated from more than 300 tables to ~40.",
      },
      {
        headline: "300+ functions to 50+",
        description:
          "Edge Functions were reduced from more than 300 to 50+.",
      },
    ],
    gallery: galleryScreens(
      "/images/screenshots/scilara",
      ["1.png", "2.png", "3.png", "4.png"],
      (number) => `Scilara application screen ${number}`,
      "A screen from the Scilara SAT and ACT preparation platform.",
    ),
    testimonial: {
      quote: scilaraQuote,
      attribution: "Scilara · SAT/ACT education platform",
    },
  },
  voiced: {
    title: "VOICED",
    label: "VOICED",
    headline:
      "Took over an unreliable cross-platform social app and shipped it to production.",
    description:
      "VOICED is a web and mobile social platform with bot-resistant signup, stories, statuses, profiles, subscriptions, a showcase, and a shop.",
    projectType: "Cross-Platform Social Media Platform",
    role: "Full-Stack Developer",
    engagement: "Existing Codebase Takeover",
    techStack: [
      "Next.js",
      "React Native",
      "TypeScript",
      "Expo",
      "Python",
      "FastAPI",
      "RevenueCat",
      "Stripe",
    ],
    websiteUrl: null,
    heroImage: {
      src: "/images/screenshots/voiced/og.png",
      alt: "VOICED cross-platform social application",
    },
    seo: {
      title: "VOICED — Web & Mobile Application Development",
      description:
        "Stabilized an inherited Next.js and React Native social platform, completed auth and Stripe/RevenueCat billing, and shipped to App Store and Google Play.",
      h1: "VOICED: Cross-platform social app takeover and launch",
      ogImage: "/images/screenshots/voiced/og.png",
    },
    relatedSlugs: ["voicedmarket", "scilara"],
    cta: {
      headline: "Have an unfinished web or mobile app that needs to ship?",
      body: "Book a 30-minute call to discuss stabilizing your inherited codebase and shipping to production.",
      primaryLabel: "Book a 30-minute call",
    },
    challenge: {
      summary:
        "A previous team had handed over a social product that was not working reliably. The web and mobile apps still needed their shared flows finished, including authentication, verification, and purchases on both platforms.",
      points: [
        "The inherited delivery was not reliable enough to ship.",
        "Web and mobile flows for signup, content, and profiles were still incomplete.",
        "Purchases and subscriptions had to work on the website and the mobile apps.",
      ],
    },
    roleDetails: {
      summary:
        "I diagnosed and stabilized the inherited implementation, finished the core product flows, integrated commerce across web and mobile, and moved VOICED into production.",
      responsibilities: [
        "Diagnose the previous implementation and stabilize what was already built.",
        "Complete authentication, verification, profiles, stories, and statuses on web and mobile.",
        "Integrate cross-platform purchases and take the product to production.",
      ],
    },
    solution: {
      summary:
        "I stabilized and completed the Next.js web app and the React Native mobile app, including authentication and content flows. Web payments run through Stripe, and mobile purchases and subscriptions run through RevenueCat.",
      contributions: [
        {
          title: "Web and mobile product",
          description:
            "Stabilized the inherited Next.js and React Native apps and finished authentication, profiles, stories, and statuses.",
        },
        {
          title: "Cross-platform purchases",
          description:
            "Implemented Stripe payments on the web and RevenueCat purchases and subscriptions on mobile.",
        },
      ],
    },
    results: [
      {
        headline: "Shipped to production",
        description:
          "An unreliable implementation became a working production platform.",
      },
      {
        headline: "Web and mobile completed",
        description: "Both the website and the mobile app were finished and released.",
      },
      {
        headline: "App Store and Google Play",
        description:
          "The mobile app was made available through the App Store and Google Play.",
      },
    ],
    gallery: galleryScreens(
      "/images/screenshots/voiced",
      ["mobile-1.png", "mobile-2.png", "mobile-3.png", "mobile-4.png", "mobile-5.png"],
      (number) => `VOICED mobile application screen ${number}`,
      "A screen from the VOICED mobile application.",
    ),
    testimonial: null,
  },
  voicedmarket: {
    title: "VoicedMarket",
    label: "VOICEDMARKET",
    headline: "Completed and stabilized an unreliable marketplace for real users.",
    description:
      "VoicedMarket is a marketplace where people discover deals, discounts, products, and personalized offers from businesses, sellers, and brands.",
    projectType: "Online Marketplace / Deals Platform",
    role: "Full-Stack Developer",
    engagement: "Existing Product Takeover",
    techStack: [
      "Next.js",
      "TypeScript",
      "Python",
      "FastAPI",
      "Firebase",
      "PostgreSQL",
      "Stripe",
      "SCSS Modules",
    ],
    websiteUrl: "https://voicedmarket.com/",
    heroImage: {
      src: "/images/screenshots/voicedmarket/og.png",
      alt: "VoicedMarket deals and offers marketplace",
    },
    seo: {
      title: "VoicedMarket — Marketplace Stabilization & Full-Stack Takeover",
      description:
        "Completed and stabilized VoicedMarket (voicedmarket.com), a personalized deals marketplace built with Next.js, FastAPI, Firebase, PostgreSQL, and Stripe.",
      h1: "VoicedMarket: Marketplace stabilization for production users",
      ogImage: "/images/screenshots/voicedmarket/og.png",
    },
    relatedSlugs: ["voiced", "scilara"],
    cta: {
      headline: "Need to stabilize an existing marketplace or web product?",
      body: "Book a 30-minute call to discuss your backend integrations, reliability blockers, and launch plan.",
      primaryLabel: "Book a 30-minute call",
    },
    challenge: {
      summary:
        "The marketplace arrived incomplete and unreliable. Browsing and personalized offers still had to connect to the backend and storage services before real users could depend on the product.",
      points: [
        "Previous work was unfinished and not reliable enough for users.",
        "Marketplace and personalization flows still needed backend and storage integration.",
        "The product had to become dependable before real users could rely on it.",
      ],
    },
    roleDetails: {
      summary:
        "I took the product over full stack: resolving the issues left behind, finishing missing functionality, connecting the frontend to the API and data services, and making it ready for production.",
      responsibilities: [
        "Take over the existing product and resolve the reliability issues in the inherited work.",
        "Finish missing functionality across the frontend, API, and data layer.",
        "Make browsing and personalized deals dependable enough for real users.",
      ],
    },
    solution: {
      summary:
        "I stabilized and finished the Next.js marketplace and integrated it with the Python and FastAPI backend, Firebase, and PostgreSQL. The production app kept its TypeScript frontend, SCSS Modules, and Stripe.",
      contributions: [
        {
          title: "Marketplace experience",
          description:
            "Stabilized the Next.js and TypeScript frontend, styled with SCSS Modules, and restored a dependable browsing and personalized-deal experience.",
        },
        {
          title: "Backend and data integration",
          description:
            "Connected the marketplace to the Python and FastAPI backend, with Firebase and PostgreSQL. Stripe stayed part of the production stack.",
        },
      ],
    },
    results: [
      {
        headline: "Ready for real users",
        description:
          "Unfinished, unreliable work became a working marketplace people can use.",
      },
      {
        headline: "Reliable core experience",
        description:
          "Browsing and personalized deals were made dependable enough for production.",
      },
    ],
    gallery: galleryScreens(
      "/images/screenshots/voicedmarket",
      ["1.png", "2.png", "3.png", "4.png"],
      (number) => `VoicedMarket application screen ${number}`,
      "A screen from the VoicedMarket marketplace.",
    ),
    testimonial: null,
  },
  gridzone: {
    title: "GridZone",
    label: "GRIDZONE",
    headline:
      "Built a Web3 social and NFT platform from scratch and launched it on AWS.",
    description:
      "GridZone is an art-focused Ethereum product: a gamified social experience with digital identities, 3D NFT art, marketplace activity, and smart-contract interactions.",
    projectType: "Web3 Social / NFT Platform",
    role: "Full-Stack Developer",
    engagement: "Built From Scratch",
    techStack: [
      "React",
      "TypeScript",
      "Redux",
      "Node.js",
      "Express",
      "MongoDB",
      "Mongoose",
      "AWS EC2",
      "Nginx",
      "SCSS",
    ],
    websiteUrl: null,
    heroImage: {
      src: "/images/grid.png",
      alt: "GridZone Web3 social and NFT platform",
    },
    seo: {
      title: "GridZone — Full-Stack Web3 Product Development",
      description:
        "Built GridZone from scratch on React, Node.js, Express, MongoDB, and AWS EC2/Nginx, including a multi-skin Web3 social frontend and post-launch maintenance.",
      h1: "GridZone: Web3 social and NFT platform built from scratch",
      ogImage: "/images/grid.png",
    },
    relatedSlugs: ["scilara", "voiced"],
    cta: {
      headline: "Building a new web or mobile product from scratch?",
      body: "Book a 30-minute call to discuss your architecture, stack, and production launch roadmap.",
      primaryLabel: "Book a 30-minute call",
    },
    challenge: {
      summary:
        "GridZone started from nothing. The server, database, and deployment had to be chosen up front, the Web3 and social frontend was complex, and the codebase had to stay maintainable as skins and the team grew.",
      points: [
        "Infrastructure and database decisions had to be made before the product existed.",
        "The frontend had to carry digital identities, 3D NFT art, marketplace activity, and smart-contract interactions.",
        "A large codebase had to support ongoing maintenance, multiple skins, and team growth.",
      ],
    },
    roleDetails: {
      summary:
        "I owned the server, database, backend, frontend, and deployment from the start. After launch, I led the team maintaining the network.",
      responsibilities: [
        "Choose and build the server, database, backend, and deployment from scratch.",
        "Structure and implement the React frontend, including the skin system.",
        "Lead the team that maintained the network after launch.",
      ],
    },
    solution: {
      summary:
        "I deployed Node.js and Express with MongoDB and Mongoose behind Nginx on AWS EC2, using an MVC backend. On the frontend I structured the React, Redux, and SCSS application and built a skin system where each skin has its own styles and background media.",
      contributions: [
        {
          title: "AWS production stack",
          description:
            "Ran Node.js, Express, and MongoDB with Mongoose behind Nginx on AWS EC2. MongoDB fit because the data changed often.",
        },
        {
          title: "Frontend and skins",
          description:
            "Structured the React, Redux, and SCSS frontend and implemented skins with distinct styles and background media.",
        },
      ],
    },
    results: [
      {
        headline: "Launched in production",
        description: "The complete product was built from scratch and launched.",
      },
      {
        headline: "MERN on AWS",
        description:
          "The platform runs on the MERN stack, deployed on AWS with Nginx.",
      },
      {
        headline: "Maintained after launch",
        description:
          "The product drew a large number of users after launch and stayed in operation under continued maintenance.",
      },
    ],
    gallery: galleryScreens(
      "/images/screenshots/grid",
      ["1.png", "2.png", "3.png", "4.png", "5.png"],
      (number) => `GridZone application screen ${number}`,
      "A screen from the GridZone platform.",
    ),
    testimonial: {
      quote: gridZoneQuote,
      attribution: "GridZone",
    },
  },
} as const satisfies Record<string, CaseStudyContent>;
