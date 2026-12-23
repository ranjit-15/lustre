import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight, Clock3, Heart } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdPlaceholder } from "@/components/AdPlaceholder";
import { SITE_CONFIG } from "@/lib/site-config";
import { WELLNESS_ARTICLES } from "@/lib/wellness-content";

interface GuidePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return WELLNESS_ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: GuidePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = WELLNESS_ARTICLES.find((item) => item.slug === slug);

  if (!article) return { title: "Guide not found" };

  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `/guides/${article.slug}/` },
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: "article",
      siteName: SITE_CONFIG.name,
    },
  };
}

export default async function GuidePage({ params }: GuidePageProps) {
  const { slug } = await params;
  const article = WELLNESS_ARTICLES.find((item) => item.slug === slug);

  if (!article) notFound();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/#guides"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#9c4f60] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          All guides
        </Link>

        <header className="pb-8 pt-8 sm:pb-10 sm:pt-12">
          <p className="eyebrow">{article.category}</p>
          <h1 className="mt-4 text-4xl font-semibold leading-[1.08] tracking-[-0.045em] text-[#302526] sm:text-6xl dark:text-white">
            {article.title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
            {article.excerpt}
          </p>
          <div className="mt-6 flex items-center gap-2 text-xs font-medium text-[#827574] dark:text-slate-400">
            <Clock3 className="h-4 w-4" />
            {article.readTime}
            <span className="px-1">·</span>
            <span>For adults 18+</span>
          </div>
        </header>

        <AdPlaceholder placement={`guide-${article.slug}-top`} className="mb-10" />

        <article className="mx-auto max-w-2xl">
          <div className="mb-10 flex gap-3 rounded-2xl border border-[#eadfd9] bg-[#f7f1ee] p-5 dark:border-slate-800 dark:bg-slate-900">
            <Heart className="mt-0.5 h-5 w-5 shrink-0 text-[#9c4f60]" />
            <p className="text-sm leading-6 text-[#665758] dark:text-slate-300">
              A supportive starting point—not a set of rules. Your comfort,
              boundaries, and circumstances are your own.
            </p>
          </div>

          <div className="space-y-9">
            {article.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-2xl font-semibold tracking-tight text-[#302526] dark:text-white">
                  {section.heading}
                </h2>
                <div className="mt-4 space-y-4">
                  {section.paragraphs.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="text-base leading-7 text-[#665758] dark:text-slate-300"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          <div className="mt-10 border-t border-[#eadfd9] pt-6 text-sm leading-6 text-muted dark:border-slate-800">
            This guide is for general educational purposes and is not medical,
            mental-health, or relationship counseling. For advice about your
            personal circumstances, speak with a qualified professional.
          </div>
        </article>

        <div className="my-12">
          <AdPlaceholder
            placement={`guide-${article.slug}-bottom`}
            size="rectangle"
          />
        </div>

        <section className="mx-auto max-w-2xl rounded-[1.5rem] bg-[#302526] p-6 text-white sm:p-8">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#e9b9b9]">
            Keep exploring
          </p>
          <h2 className="mt-3 text-2xl font-semibold">
            There&apos;s more to learn, at your pace.
          </h2>
          <p className="mt-2 text-sm leading-6 text-white/70">
            Browse more thoughtful guides about relationships, communication,
            and wellbeing.
          </p>
          <Link
            href="/#guides"
            className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#f1c3c4] hover:underline"
          >
            Explore all guides
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </section>
      </div>
    </div>
  );
}
