import type { Metadata } from "next";
import { HeartHandshake, ShieldCheck, Sparkles } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `About ${SITE_CONFIG.name}`,
  description:
    `Learn how ${SITE_CONFIG.name} approaches adults-only relationship and sexual-wellness education, including its sources and limitations.`,
  alternates: { canonical: "/about/" },
};

const principles = [
  {
    icon: HeartHandshake,
    title: "Respect comes first",
    description:
      "We approach adult wellbeing with care, respect for personal boundaries, and room for different experiences.",
  },
  {
    icon: ShieldCheck,
    title: "Privacy matters",
    description:
      "We aim to be clear about the information this site uses and how third-party services may work.",
  },
  {
    icon: Sparkles,
    title: "Useful, not judgmental",
    description:
      "Our guides are designed to make it easier to learn, ask questions, and find qualified help when needed.",
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-20 lg:px-8">
      <header className="max-w-3xl">
        <p className="eyebrow">A note about us</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-[-0.045em] text-[#302526] sm:text-6xl dark:text-white">
          Clear information. No perfect-person act.
        </h1>
        <p className="mt-6 text-base leading-7 text-muted sm:text-lg sm:leading-8">
          {SITE_CONFIG.name} is an adults-only guide to the conversations
          people often put off: boundaries, health questions, conflict, and
          what feeling close can mean to different people. We write for curious
          adults, not for an imaginary “perfect” relationship.
        </p>
      </header>

      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {principles.map(({ icon: Icon, title, description }) => (
          <section
            key={title}
            className="rounded-3xl border border-[#eadfd9] bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
          >
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#f5e8e2] text-[#9c4f60] dark:bg-slate-800">
              <Icon className="h-5 w-5" />
            </span>
            <h2 className="mt-5 text-lg font-semibold text-[#302526] dark:text-white">
              {title}
            </h2>
            <p className="mt-2 text-sm leading-6 text-muted">{description}</p>
          </section>
        ))}
      </div>

      <section className="mt-14 max-w-3xl">
        <p className="eyebrow">How we work</p>
        <h2 className="mt-3 text-2xl font-semibold tracking-tight text-[#302526] sm:text-3xl dark:text-white">
          Useful context, honest limits.
        </h2>
        <div className="mt-5 space-y-4 text-sm leading-7 text-muted sm:text-base">
          <p>
            {SITE_CONFIG.name} is a starting point for learning, not a substitute for
            medical care or counseling. When a question depends on someone&apos;s
            health or circumstances, we say so and point readers toward
            qualified help.
          </p>
          <p>
            Health-related guides link to resources such as the U.S. Centers
            for Disease Control and Prevention and RAINN. Those organizations
            provide the underlying information; follow their
            links for details and check that guidance applies where you live.
          </p>
          <p>
            Found a factual error or a link that no longer works?{" "}
            <a href="/contact/" className="font-semibold text-[#9c4f60] hover:underline">
              Tell us what needs correcting.
            </a>
          </p>
        </div>
      </section>

      <aside className="mt-8 rounded-3xl bg-[#302526] p-6 text-white sm:p-8">
        <h2 className="text-xl font-semibold">A note on health information</h2>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-white/75">
          Lustre offers general educational content, not medical diagnosis,
          treatment, or therapy. Individual health questions are best discussed
          with a licensed healthcare professional or a recognized local clinic.
        </p>
      </aside>
    </div>
  );
}
