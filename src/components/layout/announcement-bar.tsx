import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";

export function AnnouncementBar() {
  return (
    <div className="w-full border-b border-blue-300/20 bg-gradient-to-r from-[#071D42] via-gulfblue-deep to-[#0D326B] text-white">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-2.5 px-4 py-2 text-center text-xs sm:px-6">
        <span className="hidden items-center gap-1 rounded-full border border-maroon-soft/40 bg-maroon px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-white shadow-sm sm:inline-flex">
          <Sparkles className="h-3 w-3 text-[#F6C85F]" aria-hidden="true" />
          {SITE_CONFIG.announcement.badge}
        </span>
        <Link
          href={SITE_CONFIG.announcement.href}
          className="group inline-flex items-center gap-1.5 font-medium text-blue-50/95 underline-offset-4 transition-colors hover:text-white hover:underline"
        >
          <span>
            Explore <strong className="font-bold text-white">15 GCC career sectors</strong>,{" "}
            <strong className="font-bold text-white">10 official HSE guides</strong>, free{" "}
            <strong className="font-bold text-white">safety calculators</strong> &amp; salary benchmarks.
          </span>
          <ArrowRight
            className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      </div>
    </div>
  );
}
