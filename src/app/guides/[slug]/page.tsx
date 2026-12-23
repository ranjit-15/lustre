import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight, Clock3, ExternalLink } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EditorialPhoto } from "@/components/EditorialPhoto";
import { SITE_CONFIG } from "@/lib/site-config";
import {
  getReadTime,
  getWordCount,
  WELLNESS_ARTICLES,
} from "@/lib/wellness-content";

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

  const articleUrl = `/guides/${article.slug}/`;

  return {
    title: article.title,
    description: article.excerpt,
    keywords: [article.title, article.category, ...SITE_CONFIG.keywords],
    alternates: { canonical: articleUrl },
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: "article",
      siteName: SITE_CONFIG.name,
      url: articleUrl,
      publishedTime: article.publishedAt,
      modifiedTime: article.publishedAt,
      authors: [SITE_CONFIG.name],
      tags: [article.category],
      images: [
        {
          url: article.image.src,
          width: 1200,
          height: 900,
          alt: article.image.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.excerpt,
      images: [article.image.src],
    },
  };
}

export default async function GuidePage({ params }: GuidePageProps) {
  const { slug } = await params;
  const article = WELLNESS_ARTICLES.find((item) => item.slug === slug);

  if (!article) notFound();

  const articleUrl = new URL(
    `/guides/${article.slug}/`,
    SITE_CONFIG.url,
  ).toString();
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    image: new URL(article.image.src, SITE_CONFIG.url).toString(),
    datePublished: article.publishedAt,
    dateModified: article.publishedAt,
    author: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
    },
    mainEntityOfPage: articleUrl,
    articleSection: article.category,
    keywords: [article.title, article.category, ...SITE_CONFIG.keywords],
    wordCount: getWordCount(article),
    citation: article.references?.map((reference) => reference.url),
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.url },
      {
        "@type": "ListItem",
        position: 2,
        name: "Guides",
        item: new URL("/#guides", SITE_CONFIG.url).toString(),
      },
      {
        "@type": "ListItem",
        position: 3,
        name: article.title,
        item: articleUrl,
      },
    ],
  };
  const safeJsonLd = (value: object) =>
    JSON.stringify(value).replace(/</g, "\\u003c");
  const publishedDate = new Date(
    `${article.publishedAt}T00:00:00Z`,
  ).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbSchema) }}
      />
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
          <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs font-medium text-[#827574] dark:text-slate-400">
            <span>
              By <strong className="text-[#514344] dark:text-slate-200">{SITE_CONFIG.name}</strong>
            </span>
            <span aria-hidden="true">·</span>
            <time dateTime={article.publishedAt}>{publishedDate}</time>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1.5">
              <Clock3 className="h-4 w-4" />
              {getReadTime(article)}
            </span>
            <span aria-hidden="true">·</span>
            <span>For adults 18+</span>
          </div>
        </header>

        <article className="mx-auto max-w-2xl">
          <EditorialPhoto
            image={article.image}
            className="mb-9 aspect-[4/3] w-full rounded-[1.5rem] sm:rounded-[2rem]"
            sizes="(max-width: 768px) 100vw, 672px"
            priority
          />
          <aside className="mb-10 rounded-2xl border-l-2 border-[#b76b76] bg-[#f7f1ee] px-5 py-4 dark:bg-slate-900">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#9c4f60]">
              The short version
            </p>
            <p className="mt-2 text-sm leading-6 text-[#514344] dark:text-slate-200">
              {article.keyTakeaway}
            </p>
          </aside>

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

          {article.references && article.references.length > 0 && (
            <section className="mt-10 border-t border-[#eadfd9] pt-6 dark:border-slate-800">
              <h2 className="text-lg font-semibold text-[#302526] dark:text-white">
                Sources and further reading
              </h2>
              <ul className="mt-4 space-y-3">
                {article.references.map((reference) => (
                  <li key={reference.url}>
                    <a
                      href={reference.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-start gap-2 text-sm leading-6 text-[#9c4f60] hover:underline"
                    >
                      <span>
                        {reference.title}
                        <span className="block text-xs text-muted">
                          {reference.publisher}
                        </span>
                      </span>
                      <ExternalLink
                        aria-hidden="true"
                        className="mt-1 h-3.5 w-3.5 shrink-0"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <div className="mt-10 border-t border-[#eadfd9] pt-6 text-sm leading-6 text-muted dark:border-slate-800">
            This guide is for general educational purposes and is not medical,
            mental-health, or relationship counseling. For advice about your
            personal circumstances, speak with a qualified professional.
          </div>
        </article>

        <section className="mx-auto max-w-2xl rounded-[1.5rem] bg-[#302526] p-6 text-white sm:p-8">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#e9b9b9]">
            Keep exploring
          </p>
          <h2 className="mt-3 text-2xl font-semibold">
            There&apos;s more to learn, at your pace.
          </h2>
          <p className="mt-2 text-sm leading-6 text-white/70">
            Find another starting point in relationships, consent, or sexual
            health.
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
