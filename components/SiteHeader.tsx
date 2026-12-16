"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/lib/site";

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 bg-surface border-b border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 sm:h-[72px] flex items-center justify-between gap-3">
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="kubo-key flex items-center gap-2.5 shrink-0 min-h-[44px]"
            aria-label="Made by Kubo home"
          >
            <Image
              src="/made-by-kubo-logo.jpg"
              alt="Made by Kubo logo"
              width={36}
              height={36}
              className="w-9 h-9 rounded-full object-cover border border-line"
            />
            <div className="flex flex-col">
              <span className="font-bold text-sm sm:text-base tracking-tight text-ink leading-none">
                Made by Kubo
              </span>
              <span className="text-xs text-muted mt-0.5">
                Shalom Bamai, Abuja
              </span>
            </div>
          </Link>

          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-1"
          >
            {NAV_LINKS.map((item) => {
              const isCurrent = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isCurrent ? "page" : undefined}
                  className={`kubo-key min-h-[44px] px-3 inline-flex items-center rounded-sm text-sm font-medium ${
                    isCurrent
                      ? "bg-recessed text-ink font-semibold"
                      : "text-muted hover:text-ink hover:bg-bg"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/contact"
              className="kubo-key inline-flex items-center gap-1.5 min-h-[44px] px-3.5 sm:px-4 rounded-sm bg-accent hover:bg-accent-hover text-white font-semibold text-xs sm:text-sm shrink-0"
            >
              <span>Book free check</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="kubo-key md:hidden inline-flex items-center justify-center w-11 h-11 rounded-sm bg-surface border border-line text-ink hover:border-line-strong"
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="md:hidden border-t border-line bg-surface"
          >
            <div className="px-4 py-3 flex flex-col gap-1">
              {NAV_LINKS.map((item) => {
                const isCurrent = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    aria-current={isCurrent ? "page" : undefined}
                    className={`min-h-[44px] px-3 flex items-center justify-between rounded-sm text-base font-medium ${
                      isCurrent
                        ? "bg-recessed text-ink font-semibold"
                        : "text-ink hover:bg-bg"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ArrowRight className="w-4 h-4 text-muted" aria-hidden="true" />
                  </Link>
                );
              })}
            </div>
          </nav>
        )}
      </header>

      {/* Mobile floating "Book free check" button (hidden on /contact itself) */}
      {pathname !== "/contact" && (
        <Link
          href="/contact"
          className="md:hidden kubo-key fixed bottom-4 right-4 z-50 inline-flex items-center gap-2 min-h-[48px] px-5 rounded-full bg-accent hover:bg-accent-hover text-white font-semibold text-sm border-2 border-surface"
          style={{ marginBottom: "env(safe-area-inset-bottom)" }}
        >
          <span>Book free check</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      )}
    </>
  );
}
