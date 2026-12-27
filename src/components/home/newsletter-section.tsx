import Link from "next/link";
import { Mail } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";

export function NewsletterSection() {
  return (
    <section
      aria-labelledby="newsletter-heading"
      className="bg-surface/40 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl rounded-2xl border border-hairline/20 bg-canvas p-6 shadow-sm sm:p-10">
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-sand-ink dark:text-sand">
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Gulf Opportunities Updates</span>
          </div>

          <h2
            id="newsletter-heading"
            className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl"
          >
            Career resources and safety updates,{" "}
            <em className="font-serif font-normal italic text-sand-ink dark:text-sand">
              without the noise.
            </em>
          </h2>

          <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
            We are preparing a weekly GCC career digest with HSE resources,
            certification guides and job-board updates.
          </p>

          <div
            role="status"
            className="mt-6 rounded-xl border border-sand/50 bg-surface p-5 sm:p-6"
          >
            <div className="flex items-start gap-3">
              <Mail
                className="mt-0.5 h-5 w-5 shrink-0 text-sand-ink dark:text-sand"
                aria-hidden="true"
              />
              <div>
                <p className="text-sm font-semibold text-ink">
                  Newsletter sign-ups are launching soon
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                  Secure subscriber storage and confirmation emails are not
                  connected yet. We are not collecting email addresses until
                  those protections are ready.
                </p>
              </div>
            </div>
          </div>

          <p className="mt-4 text-xs text-ink-subtle">
            Read our{" "}
            <Link
              href="/privacy"
              className="text-electric underline underline-offset-2 hover:text-electric-hover"
            >
              Privacy Policy
            </Link>{" "}
            to understand how subscriber information will be handled when
            sign-ups open. For general inquiries, email{" "}
            <a
              href={`mailto:${SITE_CONFIG.supportEmail}`}
              className="font-medium text-electric hover:underline"
            >
              {SITE_CONFIG.supportEmail}
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
