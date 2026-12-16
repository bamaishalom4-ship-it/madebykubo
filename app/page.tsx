import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MessageSquare, Gamepad2 } from "lucide-react";
import {
  SITE_URL,
  WHATSAPP_URL,
  HOME_PROOF_STRIP,
  CASE_STUDIES,
  CONTENT_PLACEHOLDERS,
} from "@/lib/site";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PackagesGrid } from "@/components/PackagesGrid";
import { ProcessSection } from "@/components/ProcessSection";
import { WorkflowDiagnosticBoard } from "@/components/WorkflowDiagnosticBoard";
import { HashRedirector } from "@/components/HashRedirector";

export const metadata: Metadata = {
  title: "WhatsApp Automation & Notion Systems in Abuja | Made by Kubo",
  description:
    "Shalom Bamai automates WhatsApp orders and follow-ups for Abuja businesses, builds custom Notion systems, and keeps customer data secure. Book a free 20-minute check.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    url: SITE_URL,
    title: "WhatsApp Automation & Notion Systems in Abuja | Made by Kubo",
    description:
      "WhatsApp order and follow-up automation, Notion systems, and security checks for small businesses in Abuja and Nigeria.",
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "Shalom Bamai, founder of Made by Kubo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "WhatsApp Automation & Notion Systems in Abuja | Made by Kubo",
    description:
      "WhatsApp order and follow-up automation, Notion systems, and security checks for small businesses in Abuja and Nigeria.",
    images: [`${SITE_URL}/opengraph-image`],
  },
};

export default function HomePage() {
  const kaftan = CASE_STUDIES.kaftan;

  return (
    <div className="min-h-screen bg-bg text-ink flex flex-col">
      <HashRedirector />
      <SiteHeader />

      <main className="flex-1">
        {/* 1. HERO */}
        <section className="py-10 sm:py-16 lg:py-20 bg-bg">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="order-2 lg:order-1 lg:col-span-7 space-y-6">
                <h1 className="text-3xl sm:text-5xl lg:text-[3.1rem] font-extrabold tracking-[-0.03em] text-ink leading-[1.07]">
                  I automate{" "}
                  <span className="kubo-mark">
                    WhatsApp orders and follow-ups
                  </span>{" "}
                  for Abuja businesses, and keep your customer data secure.
                </h1>

                <p className="text-base sm:text-lg text-muted leading-relaxed max-w-[58ch]">
                  Made by Kubo builds practical WhatsApp automation, custom
                  Notion workspaces, and security checks for small businesses in
                  Abuja and across Nigeria.
                </p>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                  <Link
                    href="/contact"
                    className="kubo-key inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-sm bg-accent hover:bg-accent-hover text-white font-semibold text-base"
                  >
                    <span>Book your free check</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>

                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="kubo-key inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-sm bg-surface hover:bg-recessed border border-line text-ink font-semibold text-base"
                  >
                    <MessageSquare
                      className="w-4 h-4 text-muted"
                      aria-hidden="true"
                    />
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>
              </div>

              <div className="order-1 lg:order-2 lg:col-span-5">
                <div className="max-w-[260px] sm:max-w-[320px] lg:max-w-none mx-auto rounded-lg overflow-hidden border border-line bg-recessed">
                  <Image
                    src="/shalom-bamai.png"
                    alt="Shalom Bamai, founder of Made by Kubo"
                    width={480}
                    height={560}
                    priority
                    sizes="(max-width: 640px) 260px, (max-width: 1024px) 320px, 440px"
                    className="w-full h-auto aspect-[4/5] object-cover object-top block"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. PROOF STRIP (THREE ITEMS) */}
        <section
          aria-label="Key proof points"
          className="py-6 sm:py-8 bg-surface border-y border-line"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <ul className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {HOME_PROOF_STRIP.map((item) => (
                <li
                  key={item}
                  className="rounded-md bg-bg border border-line px-4 py-3.5 font-mono text-sm font-semibold text-ink leading-snug tabular-nums"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 3. PACKAGES (THREE CARDS) */}
        <section id="packages" className="py-16 sm:py-24 bg-bg">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="max-w-2xl">
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink leading-tight">
                  Packages built for small businesses
                </h2>
                <p className="mt-3 text-base sm:text-lg text-muted max-w-[58ch] leading-relaxed">
                  Start with WhatsApp order automation or add a Notion setup and
                  security check. Every project begins with a free 20-minute
                  check.
                </p>
              </div>
              <Link
                href="/services"
                className="kubo-key inline-flex items-center gap-1.5 min-h-[44px] text-sm font-semibold text-accent hover:text-accent-hover self-start md:self-auto"
              >
                <span>Compare all services</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            <PackagesGrid />
          </div>
        </section>

        {/* 4. FOUR-STEP PROCESS */}
        <ProcessSection />

        {/* 5. KAFTAN CASE STUDY + NAMED QUOTE PLACEHOLDER */}
        <section className="py-16 sm:py-24 bg-bg">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="max-w-2xl">
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink leading-tight">
                  Featured build: WhatsApp order automation
                </h2>
                <p className="mt-3 text-base sm:text-lg text-muted max-w-[58ch] leading-relaxed">
                  How one Abuja fashion brand moved enquiries, reference
                  pictures, progress updates, and complaints into a single
                  automated chat.
                </p>
              </div>
              <Link
                href="/work"
                className="kubo-key inline-flex items-center gap-1.5 min-h-[44px] text-sm font-semibold text-accent hover:text-accent-hover self-start md:self-auto"
              >
                <span>See all 4 case studies</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            <article className="rounded-lg bg-surface border border-line p-6 sm:p-8 lg:p-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-7 space-y-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-2xl font-bold text-ink">
                      {kaftan.clientType}
                    </h3>
                    <span className="font-mono text-xs text-muted">
                      {kaftan.category}
                    </span>
                  </div>

                  <dl className="space-y-3 text-sm sm:text-base">
                    <div>
                      <dt className="font-mono text-xs font-semibold text-muted">
                        Problem
                      </dt>
                      <dd className="text-ink mt-1 leading-relaxed">
                        {kaftan.problem}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-xs font-semibold text-muted">
                        What I built
                      </dt>
                      <dd className="text-muted mt-1 leading-relaxed">
                        {kaftan.whatIBuilt}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="lg:col-span-5 space-y-4">
                  <div className="rounded-md bg-bg border border-line p-5">
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="font-mono text-xs font-semibold text-muted">
                        Result
                      </span>
                      <span className="font-mono text-xs text-muted">
                        {kaftan.note}
                      </span>
                    </div>
                    <div className="text-2xl font-extrabold text-ink tracking-tight tabular-nums">
                      {kaftan.primaryResult}
                    </div>
                    <p className="text-sm font-medium text-muted mt-1">
                      {kaftan.secondaryResult}
                    </p>
                  </div>

                  {/* Named client quote placeholder slot */}
                  <figure className="rounded-md bg-recessed border border-line p-5 space-y-2">
                    <blockquote className="text-sm text-ink leading-relaxed">
                      Client quote slot for the Kaftan WhatsApp order automation
                      project.
                    </blockquote>
                    <figcaption className="font-mono text-xs font-semibold text-muted">
                      {CONTENT_PLACEHOLDERS.kaftanQuoteAttribution}
                    </figcaption>
                  </figure>
                </div>
              </div>
            </article>
          </div>
        </section>

        {/* 6. TAP THE BOTTLENECKS CALCULATOR (WHATSAPP OFFER FRAMING) */}
        <section className="py-16 sm:py-24 bg-surface">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <WorkflowDiagnosticBoard />
          </div>
        </section>

        {/* 7. SLIM GAMES BANNER */}
        <section className="py-8 bg-console-surface text-console-text border-y border-console-line">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Gamepad2
                className="w-5 h-5 text-console-accent shrink-0"
                aria-hidden="true"
              />
              <p className="text-base sm:text-lg font-semibold text-console-text">
                I also build engagement games for apps and blogs
              </p>
            </div>
            <Link
              href="/games"
              className="kubo-key inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-sm bg-console-text text-console-bg hover:bg-highlight-bg font-semibold text-sm shrink-0"
            >
              <span>Explore the games</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </section>

        {/* 8. FINAL CTA TO /CONTACT */}
        <section className="py-16 sm:py-24 bg-recessed">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="rounded-lg bg-surface border border-line p-6 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-2 max-w-[56ch]">
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-ink">
                  Start with a free 20-minute Workflow &amp; Security Check
                </h2>
                <p className="text-base text-muted leading-relaxed">
                  Share your business name and biggest repetitive task. You walk
                  away with 3 time-wasters identified, 1 security risk, and 1
                  quick fix.
                </p>
              </div>
              <Link
                href="/contact"
                className="kubo-key inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-sm bg-accent hover:bg-accent-hover text-white font-semibold text-base shrink-0"
              >
                <span>Book your free check</span>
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
