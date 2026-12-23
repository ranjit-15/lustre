export const SITE_CONFIG = {
  name: "Lustre",
  tagline: "Adult wellness, explained with care",
  description:
    "An adults-only guide to sexual wellness, communication, consent, and healthier relationships.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://toolsern.vercel.app",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "support@toolsern.vercel.app",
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
] as const;
