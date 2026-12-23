"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Heart, Menu, X } from "lucide-react";
import { NAV_LINKS, SITE_CONFIG } from "@/lib/site-config";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-40 border-b border-[#eadfd9]/80 bg-[#fffaf6]/90 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/90">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 text-[#302526] dark:text-white"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#9c4f60] text-white">
            <Heart className="h-4 w-4 fill-current" />
          </span>
          <span className="text-lg font-bold tracking-tight">
            {SITE_CONFIG.name}
          </span>
          <span className="hidden border-l border-[#dfd0cb] pl-2.5 text-[10px] font-semibold uppercase tracking-[0.17em] text-[#927f77] sm:inline dark:border-slate-700 dark:text-slate-400">
            Wellbeing for adults
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => {
            const active =
              (link.href === "/about/" && pathname === "/about") ||
              (link.href === "/#guides" && pathname?.startsWith("/guides"));
            return (
              <Link
                key={link.label}
                href={link.href}
                className={`text-sm font-medium transition-colors ${
                  active
                    ? "text-[#9c4f60]"
                    : "text-[#665758] hover:text-[#9c4f60] dark:text-slate-300"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <span className="rounded-full border border-[#e4d8d2] px-3 py-1 text-[10px] font-bold tracking-wide text-[#9c4f60] dark:border-slate-700">
            18+
          </span>
          <ThemeToggle />
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#e4d8d2] text-[#514344] dark:border-slate-700 dark:text-slate-200"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#eadfd9] bg-[#fffaf6] px-4 py-4 dark:border-slate-800 dark:bg-slate-950 md:hidden"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="rounded-xl px-3 py-3 text-sm font-medium text-[#514344] hover:bg-[#f5e8e2] dark:text-slate-200 dark:hover:bg-slate-900"
              >
                {link.label}
              </Link>
            ))}
            <span className="px-3 py-3 text-xs font-semibold uppercase tracking-wider text-[#9c4f60]">
              Adults only · 18+
            </span>
          </div>
        </nav>
      )}
    </header>
  );
}
