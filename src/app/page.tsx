import type { Metadata } from "next";
import { ArrowDown, ArrowUpRight, HeartHandshake } from "lucide-react";
import Link from "next/link";
import { EditorialPhoto } from "@/components/EditorialPhoto";
import { WellnessLibrary } from "@/components/WellnessLibrary";
import { SITE_CONFIG } from "@/lib/site-config";
import { getReadTime, WELLNESS_ARTICLES } from "@/lib/wellness-content";

export const metadata: Metadata = {
  title: `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`,
  description: SITE_CONFIG.description,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const featured = WELLNESS_ARTICLES.find((article) => article.featured);

  return (
    <div>
      <section className="relative overflow-hidden bg-[#f5eae4] dark:bg-[#211b1d]">
        <div aria-hidden="true" className="hero-orb hero-orb-one" />
        <div aria-hidden="true" className="hero-orb hero-orb-two" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:px-8 lg:py-28">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#d9c1bb] bg-white/70 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#8c4959] dark:border-white/15 dark:bg-white/5 dark:text-[#f1c3c4]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#9c4f60]" />
              RELATIONSHIPS, CONSENT & EVERYDAY WELLBEING
            </div>
            <h1 className="mt-6 max-w-xl text-5xl font-semibold leading-[1.04] tracking-[-0.055em] text-[#302526] sm:text-6xl lg:text-7xl dark:text-white">
              A little less guessing.
              <br />
              A little more talking.
            </h1>
            <p className="mt-6 max-w-lg text-base leading-7 text-[#76696a] sm:text-lg sm:leading-8 dark:text-slate-300">
              Real conversations can be awkward. Finding a place to start
              shouldn&apos;t be. Lustre offers adults thoughtful guides on
              boundaries, relationships, and sexual health—with trusted
              resources when the question needs more than an article.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/#guides"
                className="inline-flex items-center gap-2 rounded-full bg-[#9c4f60] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#824050]"
              >
                Find a starting point
                <ArrowDown className="h-4 w-4" />
              </Link>
              <span className="inline-flex items-center gap-2 px-2 py-3 text-xs font-semibold text-[#76696a] dark:text-slate-300">
                <HeartHandshake className="h-4 w-4 text-[#9c4f60]" />
                For adults 18+
              </span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[500px]">
            <EditorialPhoto
              image={featured?.image ?? WELLNESS_ARTICLES[0].image}
              className="aspect-[4/5] max-h-[500px] rounded-[2.5rem] shadow-[0_30px_80px_rgb(87_47_54_/_16%)]"
              sizes="(max-width: 1024px) 100vw, 500px"
              priority
            />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {featured && (
          <section className="grid overflow-hidden rounded-[2rem] border border-[#eadfd9] bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900 md:grid-cols-[0.9fr_1.1fr]">
            <div className="relative min-h-[260px] overflow-hidden md:min-h-full">
              <EditorialPhoto
                image={featured.image}
                className="absolute inset-0 h-full w-full"
                sizes="(max-width: 768px) 100vw, 45vw"
              />
              <span className="rounded-full border border-white/40 bg-white/20 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-white backdrop-blur">
                Editor&apos;s pick
              </span>
            </div>
            <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-14">
              <p className="eyebrow">{featured.category} <span>·</span> {getReadTime(featured)}</p>
              <h2 className="mt-4 max-w-lg text-3xl font-semibold leading-tight tracking-tight text-[#302526] sm:text-4xl dark:text-white">
                {featured.title}
              </h2>
              <p className="mt-4 max-w-lg text-sm leading-6 text-muted sm:text-base sm:leading-7">
                {featured.excerpt}
              </p>
              <Link
                href={`/guides/${featured.slug}/`}
                className="mt-7 inline-flex w-fit items-center gap-2 text-sm font-bold text-[#9c4f60] hover:underline"
              >
                Read the guide
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </section>
        )}

        <WellnessLibrary />

        <section className="mb-16 grid gap-8 rounded-[2rem] bg-[#302526] p-7 text-white sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center lg:p-12">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#e9b9b9]">
              A note on care
            </p>
            <h2 className="mt-3 max-w-2xl text-2xl font-semibold tracking-tight sm:text-3xl">
              Good information should feel safe to explore.
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-white/70">
              Our articles are for general education, not diagnosis or
              treatment. For personal health advice, reach out to a qualified
              healthcare professional.
            </p>
          </div>
          <Link
            href="/about/"
            className="inline-flex w-fit items-center gap-2 rounded-full border border-white/25 px-5 py-3 text-sm font-semibold transition hover:bg-white/10"
          >
            About Lustre
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </section>
      </div>
    </div>
  );
}
