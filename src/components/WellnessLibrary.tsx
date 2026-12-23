"use client";

import { useState } from "react";
import { ArrowUpRight, Search } from "lucide-react";
import Link from "next/link";
import { EditorialPhoto } from "@/components/EditorialPhoto";
import {
  getReadTime,
  WELLNESS_ARTICLES,
  type WellnessTopic,
} from "@/lib/wellness-content";
import { WELLNESS_TOPICS } from "@/lib/site-config";

export function WellnessLibrary() {
  const [topic, setTopic] = useState<"All" | WellnessTopic>("All");
  const [query, setQuery] = useState("");

  const search = query.trim().toLowerCase();
  const articles = WELLNESS_ARTICLES.filter((article) => {
    const matchesTopic = topic === "All" || article.category === topic;
    const matchesSearch =
      !search ||
      `${article.title} ${article.excerpt} ${article.category}`
        .toLowerCase()
        .includes(search);
    return matchesTopic && matchesSearch;
  });

  return (
    <section id="guides" className="scroll-mt-24 py-16 sm:py-20">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="eyebrow">The Lustre journal</p>
          <h2 className="section-title mt-3">For the things worth talking about.</h2>
          <p className="mt-3 max-w-xl text-sm leading-6 text-muted sm:text-base">
            No perfect scripts or one-size-fits-all answers. Just grounded
            starting points, useful questions, and places to learn more.
          </p>
        </div>
        <label className="relative block w-full lg:max-w-sm">
          <span className="sr-only">Search wellness guides</span>
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#928180]" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search guides"
            className="w-full rounded-full border border-[#e4d8d2] bg-white py-3 pl-11 pr-4 text-sm text-[#302526] outline-none transition focus:border-[#9c4f60] focus:ring-2 focus:ring-[#9c4f60]/15 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
          />
        </label>
      </div>

      <div
        id="topics"
        className="mt-8 flex scroll-mt-24 flex-wrap gap-2"
        role="group"
        aria-label="Filter guides by topic"
      >
        {(["All", ...WELLNESS_TOPICS] as const).map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={topic === item}
            onClick={() => setTopic(item)}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
              topic === item
                ? "bg-[#302526] text-white dark:bg-[#f5e8e2] dark:text-[#302526]"
                : "border border-[#e4d8d2] bg-white text-[#665758] hover:border-[#9c4f60] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      {articles.length > 0 ? (
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((article, index) => (
            <Link
              key={article.slug}
              href={`/guides/${article.slug}/`}
              className={`article-card group ${
                index === 0 && topic === "All" && !query
                  ? "sm:col-span-2 sm:grid sm:grid-cols-[0.8fr_1.2fr] sm:items-center"
                  : ""
              }`}
            >
              <EditorialPhoto
                image={article.image}
                sizes={
                  index === 0 && topic === "All" && !query
                    ? "(max-width: 640px) 100vw, 40vw"
                    : "(max-width: 640px) 100vw, 33vw"
                }
                linkCredit={false}
                className={`article-art aspect-[16/9] ${
                  index === 0 && topic === "All" && !query
                    ? "sm:aspect-auto sm:min-h-[250px]"
                    : ""
                }`}
              />
              <div className="flex h-full flex-col p-5 sm:p-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#9c4f60]">
                    {article.category}
                  </span>
                  <span className="text-xs text-muted">{getReadTime(article)}</span>
                </div>
                <h3 className="mt-4 text-xl font-semibold leading-snug tracking-tight text-[#302526] transition-colors group-hover:text-[#9c4f60] dark:text-white">
                  {article.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-muted">
                  {article.excerpt}
                </p>
                <span className="mt-auto inline-flex items-center gap-1 pt-6 text-sm font-semibold text-[#9c4f60]">
                  Read guide
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <p className="mt-8 rounded-2xl border border-dashed border-[#d6c9c4] p-8 text-center text-sm text-muted">
          No guides found. Try another search or topic.
        </p>
      )}
    </section>
  );
}
