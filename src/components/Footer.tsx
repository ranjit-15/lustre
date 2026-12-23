import Link from "next/link";
import { Heart } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-16 border-t border-[#eadfd9] bg-[#f5eae4] dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_0.7fr_0.7fr]">
          <div className="max-w-md">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-lg font-bold tracking-tight text-[#302526] dark:text-white"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#9c4f60] text-white">
                <Heart className="h-4 w-4 fill-current" />
              </span>
              {SITE_CONFIG.name}
            </Link>
            <p className="mt-4 text-sm leading-6 text-[#76696a] dark:text-slate-400">
              A calm, inclusive resource for adults exploring communication,
              relationships, consent, and sexual wellbeing.
            </p>
            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#9c4f60]">
              Educational · Adults only · 18+
            </p>
          </div>

          <div>
            <h2 className="text-sm font-bold text-[#302526] dark:text-white">
              Explore
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-[#76696a] dark:text-slate-400">
              <li><Link href="/#guides" className="hover:text-[#9c4f60]">All guides</Link></li>
              <li><Link href="/#topics" className="hover:text-[#9c4f60]">Topics</Link></li>
              <li><Link href="/about/" className="hover:text-[#9c4f60]">About Lustre</Link></li>
              <li><Link href="/contact/" className="hover:text-[#9c4f60]">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-bold text-[#302526] dark:text-white">
              Information
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-[#76696a] dark:text-slate-400">
              <li><Link href="/privacy-policy/" className="hover:text-[#9c4f60]">Privacy policy</Link></li>
              <li><Link href="/terms-of-service/" className="hover:text-[#9c4f60]">Terms of use</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-[#dfd0cb] pt-6 text-xs leading-5 text-[#827574] sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:text-slate-500">
          <p>© {year} {SITE_CONFIG.name}. All rights reserved.</p>
          <p>Wellness articles are educational and are not a substitute for professional care.</p>
        </div>
      </div>
    </footer>
  );
}
