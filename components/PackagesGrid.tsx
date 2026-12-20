import React from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { PACKAGES } from "@/lib/site";

const PACKAGE_DETAIL_PATHS: Record<"security" | "notion" | "whatsapp", string> = {
  security: "/cybersecurity-check-abuja",
  notion: "/notion-setup",
  whatsapp: "/whatsapp-automation-nigeria",
};

export function PackagesGrid() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
      {PACKAGES.map((pkg) => {
        const isPrimary = pkg.id === "whatsapp";
        const detailHref = PACKAGE_DETAIL_PATHS[pkg.id];
        return (
          <article
            key={pkg.id}
            className={`rounded-lg p-6 sm:p-7 flex flex-col justify-between gap-6 border ${
              isPrimary
                ? "bg-surface border-console-bg ring-1 ring-console-bg"
                : "bg-surface border-line"
            }`}
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs text-muted">{pkg.role}</span>
                {isPrimary && (
                  <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded-sm bg-console-bg text-console-text">
                    Lead offer
                  </span>
                )}
              </div>

              <div>
                <h3 className="text-2xl font-bold text-ink">{pkg.name}</h3>
                <div className="mt-2 font-mono text-xl sm:text-2xl font-extrabold text-ink tracking-tight">
                  {pkg.priceLabel}
                </div>
              </div>

              <p className="text-sm sm:text-base text-muted leading-relaxed">
                {pkg.summary}
              </p>

              <ul className="space-y-2.5 pt-2 border-t border-line">
                {pkg.included.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-ink leading-snug"
                  >
                    <Check
                      className="w-4 h-4 text-success shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-line space-y-2">
              <Link
                href="/contact"
                className={`kubo-key w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-sm font-semibold text-sm sm:text-base ${
                  isPrimary
                    ? "bg-accent hover:bg-accent-hover text-white"
                    : "bg-console-bg hover:bg-console-surface text-console-text"
                }`}
              >
                <span>Book free check</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <div className="text-center">
                <Link
                  href={detailHref}
                  className="kubo-key inline-flex items-center justify-center gap-1 min-h-[44px] px-3 text-sm font-semibold text-ink underline hover:text-accent"
                >
                  <span>Details</span>
                </Link>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
