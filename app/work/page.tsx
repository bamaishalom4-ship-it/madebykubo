import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SITE_URL, CASE_STUDIES } from "@/lib/site";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { AzeezaShowcase } from "@/components/AzeezaShowcase";

export const metadata: Metadata = {
  title: "Case Studies & Selected Work | Made by Kubo",
  description:
    "WhatsApp order automation for a Kaftan brand, Carpilot startup waitlist and automated email follow-up (44 sign-ups), Azeeza Lawal portfolio, and Notion Idea Incubator.",
  alternates: {
    canonical: "/work",
  },
  openGraph: {
    url: `${SITE_URL}/work`,
    title: "Case Studies & Selected Work | Made by Kubo",
    description:
      "Four real builds by Shalom Bamai: WhatsApp automation, startup waitlist automation, custom portfolio design, and Notion systems.",
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "Made by Kubo selected case studies",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Case Studies & Selected Work | Made by Kubo",
    description:
      "WhatsApp automation, startup waitlist follow-ups, web portfolio design, and Notion systems by Made by Kubo.",
    images: [`${SITE_URL}/opengraph-image`],
  },
};

export default function WorkPage() {
  const orderedCases = [
    CASE_STUDIES.kaftan,
    CASE_STUDIES.carpilot,
    CASE_STUDIES.ideaIncubator,
  ];

  return (
    <div className="min-h-screen bg-bg text-ink flex flex-col">
      <SiteHeader />

      <main className="flex-1">
        <section className="py-12 sm:py-20 bg-bg">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-4">
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-ink leading-[1.07] max-w-[24ch]">
              Case studies and selected work
            </h1>
            <p className="text-base sm:text-lg text-muted leading-relaxed max-w-[60ch]">
              Four shipped projects across WhatsApp automation, waitlist
              validation, web portfolio design, and Notion systems. Approximate
              figures are marked clearly.
            </p>
          </div>
        </section>

        <section className="py-14 sm:py-20 bg-surface">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
            {/* Case 1 (Kaftan) & Case 2 (Carpilot) */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {orderedCases.slice(0, 2).map((study) => (
                <article
                  key={study.id}
                  className="rounded-lg bg-bg border border-line p-6 sm:p-7 flex flex-col justify-between gap-6"
                >
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h2 className="text-xl sm:text-2xl font-bold text-ink">
                        {study.clientType}
                      </h2>
                      <span className="font-mono text-xs text-muted">
                        {study.category}
                      </span>
                    </div>

                    <dl className="space-y-3 text-sm sm:text-base">
                      <div>
                        <dt className="font-mono text-xs font-semibold text-muted">
                          Problem
                        </dt>
                        <dd className="text-ink mt-1 leading-relaxed">
                          {study.problem}
                        </dd>
                      </div>
                      <div>
                        <dt className="font-mono text-xs font-semibold text-muted">
                          What I built
                        </dt>
                        <dd className="text-muted mt-1 leading-relaxed">
                          {study.whatIBuilt}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="rounded-md bg-surface border border-line p-4 sm:p-5">
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="font-mono text-xs font-semibold text-muted">
                        Result
                      </span>
                      <span className="font-mono text-xs text-muted">
                        {study.note}
                      </span>
                    </div>
                    <div className="text-xl sm:text-2xl font-extrabold text-ink tracking-tight tabular-nums">
                      {study.primaryResult}
                    </div>
                    <p className="text-sm font-medium text-muted mt-1">
                      {study.secondaryResult}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            {/* Case 3: Azeeza Portfolio with Interactive Preview */}
            <AzeezaShowcase />

            {/* Case 4: Idea Incubator (Notion) */}
            <article className="rounded-lg bg-bg border border-line p-6 sm:p-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-7 space-y-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h2 className="text-xl sm:text-2xl font-bold text-ink">
                      {orderedCases[2].clientType}
                    </h2>
                    <span className="font-mono text-xs text-muted">
                      {orderedCases[2].category}
                    </span>
                  </div>

                  <dl className="space-y-3 text-sm sm:text-base">
                    <div>
                      <dt className="font-mono text-xs font-semibold text-muted">
                        Problem
                      </dt>
                      <dd className="text-ink mt-1 leading-relaxed">
                        {orderedCases[2].problem}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-xs font-semibold text-muted">
                        What I built
                      </dt>
                      <dd className="text-muted mt-1 leading-relaxed">
                        {orderedCases[2].whatIBuilt}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="lg:col-span-5 rounded-md bg-surface border border-line p-4 sm:p-5">
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="font-mono text-xs font-semibold text-muted">
                      Result
                    </span>
                    <span className="font-mono text-xs text-muted">
                      {orderedCases[2].note}
                    </span>
                  </div>
                  <div className="text-xl sm:text-2xl font-extrabold text-ink tracking-tight">
                    {orderedCases[2].primaryResult}
                  </div>
                  <p className="text-sm font-medium text-muted mt-1">
                    {orderedCases[2].secondaryResult}
                  </p>
                </div>
              </div>
            </article>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="py-14 sm:py-20 bg-recessed">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="rounded-lg bg-surface border border-line p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div>
                <h2 className="text-2xl font-bold text-ink">
                  Want a practical system built for your team?
                </h2>
                <p className="text-sm sm:text-base text-muted mt-1">
                  Book a free 20-minute Workflow &amp; Security Check.
                </p>
              </div>
              <Link
                href="/contact"
                className="kubo-key inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-sm bg-accent hover:bg-accent-hover text-white font-semibold text-base shrink-0"
              >
                <span>Book free check</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
