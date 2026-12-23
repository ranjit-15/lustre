export const SITE_CONFIG = {
  name: "Lustre",
  tagline: "Good questions. Clearer conversations.",
  description:
    "Adults-only guides to relationships, consent, and sexual health, with links to trusted resources.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://lustre-rose.vercel.app",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "support@toolsern.vercel.app",
  keywords: [
    "sexual wellness",
    "consent and boundaries",
    "relationship communication",
    "sexual health resources",
    "adult wellbeing",
  ],
};

export const NAV_LINKS = [
  { label: "Guides", href: "/#guides" },
  { label: "Topics", href: "/#topics" },
  { label: "About", href: "/about/" },
] as const;

export const WELLNESS_TOPICS = [
  "Communication",
  "Consent & Boundaries",
  "Sexual Health",
  "Relationships",
  "Body & Wellbeing",
  "Dating & Digital Life",
  "Conflict & Repair",
] as const;
