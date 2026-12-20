import React from "react";
import Link from "next/link";
import { ArrowRight, Check, MessageSquare } from "lucide-react";
import { WHATSAPP_URL, CONTACT_EMAIL } from "@/lib/site";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceLandingProps {
  priceBadge: string;
  h1: string;
  openingParagraph: string;
  whatYouGet: readonly string[];
  whoItIsForParagraphs: readonly string[];
  proofHeading: string;
  proofParagraph: string;
  priceParagraph: string;
  faqs: readonly ServiceFaq[];
  finalHeading: string;
  finalParagraphPrefix: string;
  finalParagraphMiddle: string;
  finalParagraphSuffix: string;
}

function ActionButtons() {
  return (
    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
      <Link
        href="/contact"
        className="kubo-key inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-sm bg-accent hover:bg-accent-hover text-white font-semibold text-base"
      >
        <span>Book free check</span>
        <ArrowRight className="w-4 h-4" aria-hidden="true" />
      </Link>

      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="kubo-key inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-sm bg-surface hover:bg-recessed border border-line text-ink font-semibold text-base"
      >
        <MessageSquare className="w-4 h-4 text-muted" aria-hidden="true" />
        <span>Chat on WhatsApp</span>
      </a>
    </div>
  );
}

export function ServiceLandingPage({
  priceBadge,
  h1,
  openingParagraph,
  whatYouGet,
  whoItIsForParagraphs,
  proofHeading,
  proofParagraph,
  priceParagraph,
  faqs,
  finalHeading,
  finalParagraphPrefix,
  finalParagraphMiddle,
  finalParagraphSuffix,
}: ServiceLandingProps) {
  return (
    <div className="min-h-screen bg-bg text-ink flex flex-col">
      <SiteHeader />

      <main className="flex-1">
        {/* Hero / Opening */}
        <section className="py-12 sm:py-20 bg-bg">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-6">
            <div className="inline-flex items-center rounded-sm bg-surface border border-line px-3.5 py-1.5 font-mono text-sm sm:text-base font-bold text-ink tabular-nums">
              {priceBadge}
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-ink leading-[1.07]">
              {h1}
            </h1>

            <p className="text-base sm:text-lg text-muted leading-relaxed max-w-[62ch]">
              {openingParagraph}
            </p>

            <ActionButtons />
          </div>
        </section>

        {/* Main Content Sections */}
        <section className="py-14 sm:py-20 bg-surface">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-12">
            {/* What you get */}
            <div className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink">
                What you get
              </h2>
              <ul className="space-y-3 rounded-lg bg-bg border border-line p-6 sm:p-7">
                {whatYouGet.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-base text-ink leading-relaxed"
                  >
                    <Check
                      className="w-5 h-5 text-success shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Who it is for */}
            <div className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink">
                Who it is for
              </h2>
              <div className="space-y-4 text-base sm:text-lg text-muted leading-relaxed max-w-[65ch]">
                {whoItIsForParagraphs.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
            </div>

            {/* Proof / Background section */}
            <div className="rounded-lg bg-bg border border-line p-6 sm:p-8 space-y-3">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink">
                {proofHeading}
              </h2>
              <p className="text-base sm:text-lg text-muted leading-relaxed max-w-[65ch]">
                {proofParagraph}
              </p>
            </div>

            {/* Price */}
            <div className="rounded-lg bg-recessed border border-line p-6 sm:p-8 space-y-3">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink">
                Price
              </h2>
              <p className="text-base sm:text-lg font-medium text-ink leading-relaxed max-w-[62ch]">
                {priceParagraph}
              </p>
            </div>

            {/* Common questions (all answers visible without JS) */}
            <div className="space-y-6">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink">
                Common questions
              </h2>
              <div className="divide-y divide-line border-y border-line">
                {faqs.map((faq) => (
                  <div key={faq.question} className="py-5 space-y-2">
                    <h3 className="text-lg sm:text-xl font-bold text-ink leading-snug">
                      {faq.question}
                    </h3>
                    <p className="text-base text-muted leading-relaxed max-w-[65ch]">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Final Contact Section + Buttons */}
        <section className="py-14 sm:py-20 bg-recessed">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <div className="rounded-lg bg-surface border border-line p-6 sm:p-10 space-y-5">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink">
                {finalHeading}
              </h2>

              <p className="text-base sm:text-lg text-muted leading-relaxed max-w-[62ch]">
                {finalParagraphPrefix}
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono font-semibold text-ink underline hover:text-accent whitespace-nowrap"
                >
                  +234 813 371 0146
                </a>
                {finalParagraphMiddle}
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="font-mono font-semibold text-ink underline hover:text-accent break-all"
                >
                  {CONTACT_EMAIL}
                </a>
                {finalParagraphSuffix}
              </p>

              <ActionButtons />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
