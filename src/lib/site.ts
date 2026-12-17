export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://kuzma-studio.dev";
export const SITE_NAME = "Kuzma Studio";
export const FOUNDER_NAME = "Đorđe Kuzmanović";
export const FOUNDER_ALTERNATE_NAME = "Djordje Kuzmanovic";
export const FOUNDER_ROLE = "Founder & Independent Full-Stack Developer";

export const DEFAULT_TITLE =
  "Kuzma Studio — AI-Built App Rescue & Full-Stack Development";
export const DEFAULT_DESCRIPTION =
  "Kuzma Studio, led by Đorđe Kuzmanović, helps global founders and startups rescue AI-built prototypes (Lovable, Bolt, Cursor, Replit), stabilize existing codebases, and launch production web and mobile apps.";
export const DEFAULT_OG_IMAGE = {
  url: "/images/og.jpeg",
  width: 1200,
  height: 630,
  alt: "Kuzma Studio — AI-Built App Rescue & Full-Stack Development by Đorđe Kuzmanović",
} as const;

export const CONTACT_EMAIL = "djordje.kuzmastudio@gmail.com";
export const CALENDLY_URL = "https://calendly.com/djordje-kuzmastudio";
export const GOOGLE_ANALYTICS_MEASUREMENT_ID = "G-R59YDCPLJ4";

export const SOCIAL_LINKS = {
  linkedin: "https://www.linkedin.com/in/djordje-kuzmanovic-447383144/",
  github: "https://github.com/kuzma031",
  upwork: "https://www.upwork.com/freelancers/~0195625e67b211557b",
} as const;

export const SAME_AS_URLS = [
  SOCIAL_LINKS.linkedin,
  SOCIAL_LINKS.github,
  SOCIAL_LINKS.upwork,
] as const;

export const SITE_LAST_MODIFIED = "2026-12-17";
