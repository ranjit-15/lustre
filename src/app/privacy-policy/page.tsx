import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${SITE_CONFIG.name} handles site preferences, analytics, and third-party advertising.`,
  alternates: { canonical: "/privacy-policy/" },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <article className="rounded-[2rem] border border-[#eadfd9] bg-white p-6 text-sm leading-7 text-[#665758] sm:p-10 sm:text-base dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
        <p className="eyebrow">Your information</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-[#302526] dark:text-white">
          Privacy policy
        </h1>
        <p className="mt-3 text-xs text-muted">Last updated: December 2026</p>
        <p className="mt-6">
          This policy describes how {SITE_CONFIG.name} handles information when
          you visit this website. Hosting, analytics, and advertising services
          may change; this policy should be revisited when the services or their
          data practices change.
        </p>

        <h2 className="policy-heading">Information you provide</h2>
        <p>
          This site currently publishes educational articles and does not
          require an account. If you contact us by email, your email provider
          and our configured email service will process the information in your
          message. Avoid sending sensitive medical or personal details.
        </p>

        <h2 className="policy-heading">Preferences and analytics</h2>
        <p>
          The site may store your display theme preference in your browser&apos;s
          local storage. Vercel Web Analytics is included for aggregate site
          usage measurement; consult Vercel&apos;s current privacy documentation
          for details about its processing.
        </p>

        <h2 className="policy-heading">Advertising</h2>
        <p>
          This site loads third-party advertising scripts for Popunder, Social
          Bar, and Native Banner placements from sufae.com and carwheelcn.com.
          Those scripts may collect technical information such as IP address,
          browser or device details, page URL, and advertising interactions, and
          may use cookies or similar technologies according to the providers&apos;
          own policies. We do not control their data practices. This site does
          not currently provide an advertising consent-management interface.
          Where consent is required, the ads must be configured to wait for
          consent before loading.
        </p>

        <h2 className="policy-heading">Age affirmation</h2>
        <p>
          Lustre is intended for adults. This website does not currently
          provide age verification. Follow the age requirements that apply
          where you live.
        </p>

        <h2 className="policy-heading">Contact</h2>
        <p>
          Privacy questions can be sent to{" "}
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
