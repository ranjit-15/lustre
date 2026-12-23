import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: `Terms for using ${SITE_CONFIG.name}, an adults-only educational publication.`,
  alternates: { canonical: "/terms-of-service/" },
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <article className="rounded-[2rem] border border-[#eadfd9] bg-white p-6 text-sm leading-7 text-[#665758] sm:p-10 sm:text-base dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
        <p className="eyebrow">The important details</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-[#302526] dark:text-white">
          Terms of use
        </h1>
        <p className="mt-3 text-xs text-muted">Last updated: December 2026</p>

        <h2 className="policy-heading">Adults-only access</h2>
        <p>
          This publication is intended for adults aged 18 and over. Do not use
          it if you are under 18 or below the age required to access this type
          of content where you live. This website does not currently provide
          age or identity verification.
        </p>

        <h2 className="policy-heading">Educational information</h2>
        <p>
          Articles are provided for general educational and informational
          purposes. They are not medical, mental-health, legal, or relationship
          advice, and do not replace assessment or care from a qualified
          professional. Seek qualified help for advice specific to your
          circumstances.
        </p>

        <h2 className="policy-heading">Respectful use</h2>
        <p>
          Do not use this site in a way that is unlawful, interferes with its
          operation, or violates another person&apos;s rights. You are responsible
          for deciding whether the content is appropriate for you and for
          following applicable laws.
        </p>

        <h2 className="policy-heading">Third-party services and availability</h2>
        <p>
          The site may link to or use third-party services, including hosting,
          analytics, and current advertising providers. Those services have
          separate terms and privacy practices. Content and availability are
          provided on an &ldquo;as available&rdquo; basis, without a guarantee
          that every page or service will always be uninterrupted or error-free.
        </p>

        <h2 className="policy-heading">Contact</h2>
        <p>
          Questions about these terms can be sent to{" "}
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="font-semibold text-[#9c4f60] hover:underline"
          >
            {SITE_CONFIG.email}
          </a>
          .
        </p>
      </article>
    </div>
  );
}
