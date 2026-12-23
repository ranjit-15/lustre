import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact Lustre",
  description:
    "Contact Lustre with questions, corrections, accessibility feedback, or partnership inquiries.",
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-20 lg:px-8">
      <div className="rounded-[2rem] border border-[#eadfd9] bg-white p-7 sm:p-12 dark:border-slate-800 dark:bg-slate-900">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#f5e8e2] text-[#9c4f60] dark:bg-slate-800">
          <Mail className="h-5 w-5" />
        </span>
        <p className="eyebrow mt-6">Get in touch</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-[#302526] sm:text-5xl dark:text-white">
          We&apos;re listening.
        </h1>
        <p className="mt-4 max-w-xl text-base leading-7 text-muted">
          Send feedback, suggest a topic, report an issue, or ask about working
          together. Please don&apos;t include private medical details in email.
        </p>
        <a
          href={`mailto:${SITE_CONFIG.email}`}
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#9c4f60] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#824050]"
        >
          Email Lustre
          <Mail className="h-4 w-4" />
        </a>
        <p className="mt-3 break-all text-xs text-muted">{SITE_CONFIG.email}</p>
      </div>
    </div>
  );
}
