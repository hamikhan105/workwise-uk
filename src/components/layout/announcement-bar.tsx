import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";

export function AnnouncementBar() {
  return (
    <div className="w-full bg-electric text-white">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-2.5 px-4 py-2 text-center text-xs sm:px-6">
        <span className="hidden rounded-sm bg-white/15 px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-white sm:inline-block">
          {SITE_CONFIG.announcement.badge}
        </span>
        <Link
          href={SITE_CONFIG.announcement.href}
          className="inline-flex items-center gap-1.5 font-medium text-white/95 underline-offset-4 hover:text-white hover:underline"
        >
          <span>{SITE_CONFIG.announcement.text}</span>
          <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
