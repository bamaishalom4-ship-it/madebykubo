import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Mail,
  MessageSquare,
} from "lucide-react";
import {
  PRIMARY_BOOKING_URL,
  WHATSAPP_URL,
  CONTACT_EMAIL,
  WHATSAPP_DISPLAY,
  SERVICE_PAGE_LINKS,
  SOCIAL_PROFILES,
  buildEmailUrl,
  type ServicePackage,
} from "@/lib/site";

export interface ServicePageCaseStudy {
  heading: string;
  clientType: string;
  problem: string;
  whatIBuilt: string;
  primaryResult: string;
  secondaryResult: string;
  note: string;
}

interface ServicePageLayoutProps {
  currentPath: string;
  h1: string;
  intro: string;
  highlights: string[];
  caseStudy: ServicePageCaseStudy;
  pkg: ServicePackage;
  extraNotes?: { title: string; items: readonly string[] };
}

export function ServicePageLayout({
  currentPath,
  h1,
  intro,
  highlights,
  caseStudy,
  pkg,
  extraNotes,
}: ServicePageLayoutProps) {
  const emailHref = buildEmailUrl();

  return (
    <div className="min-h-screen bg-bg text-ink flex flex-col justify-between">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-surface border-b border-line">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <Link
            href="/"
            className="kubo-key inline-flex items-center gap-2.5 min-h-[44px]"
          >
            <Image
              src="/made-by-kubo-logo.jpg"
              alt="Made by Kubo logo"
              width={36}
              height={36}
              className="w-9 h-9 rounded-full object-cover border border-line"
            />
            <span className="font-bold text-sm sm:text-base text-ink">
              Made by Kubo
            </span>
          </Link>

          <div className="flex items-center gap-2">
            <Link
              href="/"
              className="kubo-key hidden sm:inline-flex items-center gap-1.5 min-h-[44px] px-3 rounded-sm bg-bg border border-line hover:border-line-strong text-sm font-medium text-ink"
            >
              <ArrowLeft className="w-4 h-4 text-muted" aria-hidden="true" />
              <span>All services</span>
            </Link>
            <a
              href={PRIMARY_BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="kubo-key inline-flex items-center gap-1.5 min-h-[44px] px-3.5 sm:px-4 rounded-sm bg-accent hover:bg-accent-hover text-white font-semibold text-sm"
            >
              <span>Book free check</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Intro Band */}
        <section className="py-12 sm:py-20 bg-bg">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-6">
            <Link
              href="/"
              className="kubo-key inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-ink min-h-[44px]"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to Made by Kubo</span>
            </Link>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-ink leading-[1.08] max-w-[26ch]">
              {h1}
            </h1>

            <p className="text-base sm:text-lg text-muted leading-relaxed max-w-[60ch]">
              {intro}
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              {highlights.map((item) => (
                <li
                  key={item}
                  className="rounded-md bg-surface border border-line p-4 flex items-start gap-2.5 text-sm text-ink leading-snug"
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
        </section>

        {/* Case Study + Matching Package Band */}
        <section className="py-14 sm:py-20 bg-surface">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Relevant Case Study */}
            <article className="lg:col-span-7 rounded-lg bg-bg border border-line p-6 sm:p-8 space-y-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="text-xl sm:text-2xl font-bold text-ink">
                  {caseStudy.heading}
                </h2>
                <span className="font-mono text-xs text-muted">
                  {caseStudy.clientType}
                </span>
              </div>

              <dl className="space-y-3 text-sm sm:text-base">
                <div>
                  <dt className="font-mono text-xs font-semibold text-muted">
                    Problem
                  </dt>
                  <dd className="text-ink mt-1 leading-relaxed">
                    {caseStudy.problem}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-xs font-semibold text-muted">
                    What I built
                  </dt>
                  <dd className="text-muted mt-1 leading-relaxed">
                    {caseStudy.whatIBuilt}
                  </dd>
                </div>
              </dl>

              <div className="rounded-md bg-surface border border-line p-4 sm:p-5">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="font-mono text-xs font-semibold text-muted">
                    Result
                  </span>
                  <span className="font-mono text-xs text-muted">
                    {caseStudy.note}
                  </span>
                </div>
                <div className="text-xl sm:text-2xl font-extrabold text-ink tabular-nums">
                  {caseStudy.primaryResult}
                </div>
                <p className="text-sm text-muted mt-1">
                  {caseStudy.secondaryResult}
                </p>
              </div>
            </article>

            {/* Matching Package Card */}
            <aside className="lg:col-span-5 rounded-lg bg-surface border border-console-bg ring-1 ring-console-bg p-6 sm:p-8 space-y-5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs text-muted">{pkg.role}</span>
                {pkg.badge && (
                  <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded-sm bg-console-bg text-console-text">
                    {pkg.badge}
                  </span>
                )}
              </div>

              <div>
                <h2 className="text-2xl font-bold text-ink">{pkg.name}</h2>
                <div className="mt-2 font-mono text-3xl font-extrabold text-ink tabular-nums">
                  {pkg.startingPrice}
                </div>
              </div>

              <p className="text-sm sm:text-base text-muted leading-relaxed">
                {pkg.summary}
              </p>

              <div className="space-y-3 pt-4 border-t border-line">
                <a
                  href={PRIMARY_BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="kubo-key w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-sm bg-accent hover:bg-accent-hover text-white font-semibold text-base"
                >
                  <span>Book free check</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="kubo-key w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-sm bg-bg hover:bg-recessed border border-line text-ink font-semibold text-sm sm:text-base"
                >
                  <MessageSquare className="w-4 h-4 text-muted" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>

              <p className="text-xs text-muted">
                Not sure which package fits? Start with the free 20-minute
                Workflow &amp; Security Check.
              </p>
            </aside>
          </div>

          {extraNotes && (
            <div className="max-w-5xl mx-auto px-4 sm:px-6 mt-10">
              <div className="rounded-lg bg-bg border border-line p-6 sm:p-8 space-y-4">
                <h2 className="text-xl font-bold text-ink">
                  {extraNotes.title}
                </h2>
                <ul className="divide-y divide-line border-y border-line">
                  {extraNotes.items.map((item) => (
                    <li
                      key={item}
                      className="py-3 flex items-start gap-2.5 text-sm sm:text-base text-ink"
                    >
                      <Check
                        className="w-4 h-4 text-success shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </section>

        {/* Direct CTA Band */}
        <section className="py-14 sm:py-20 bg-recessed">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <div className="rounded-lg bg-surface border border-line p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-1.5 max-w-[54ch]">
                <h2 className="text-2xl font-bold text-ink">
                  Start with a free 20-minute check
                </h2>
                <p className="text-sm sm:text-base text-muted leading-relaxed">
                  Share your business name and biggest repetitive task on
                  WhatsApp ({WHATSAPP_DISPLAY}) or email ({CONTACT_EMAIL}).
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                <a
                  href={PRIMARY_BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="kubo-key inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-sm bg-accent hover:bg-accent-hover text-white font-semibold text-sm sm:text-base"
                >
                  <span>Book free check</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={emailHref}
                  className="kubo-key inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-sm bg-bg hover:bg-recessed border border-line text-ink font-semibold text-sm sm:text-base"
                >
                  <Mail className="w-4 h-4 text-muted" aria-hidden="true" />
                  <span>Send an email</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer with bottom padding for mobile sticky bar */}
      <footer className="console-zone bg-console-bg text-console-text pt-12 pb-28 md:pb-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-console-line">
            <div className="flex flex-wrap items-center gap-4 text-sm">
              <Link
                href="/"
                className="text-console-text hover:text-console-accent font-medium"
              >
                Home
              </Link>
              {SERVICE_PAGE_LINKS.filter((s) => s.href !== currentPath).map(
                (item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="text-console-muted hover:text-console-accent"
                  >
                    {item.name}
                  </Link>
                )
              )}
            </div>
            <div className="flex flex-wrap items-center gap-3 text-xs">
              {SOCIAL_PROFILES.map((profile) => (
                <a
                  key={profile.name}
                  href={profile.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-console-muted hover:text-console-accent"
                >
                  {profile.name}
                </a>
              ))}
            </div>
          </div>
          <p className="text-xs text-console-muted">
            © {new Date().getFullYear()} Made by Kubo, Abuja, Nigeria.
          </p>
        </div>
      </footer>

      {/* Mobile Sticky Bottom Bar */}
      <div
        className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-surface border-t border-line px-4 py-3"
        style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
      >
        <a
          href={PRIMARY_BOOKING_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="kubo-key w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-sm bg-accent hover:bg-accent-hover text-white font-semibold text-base"
        >
          <span>Book free check</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
