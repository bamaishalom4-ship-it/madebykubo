import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { SITE_URL } from "@/lib/site";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

const PAGE_PATH = "/guides/automate-whatsapp-orders-nigeria";

export const metadata: Metadata = {
  title:
    "How a Nigerian fashion brand automates WhatsApp orders without losing customer photos | Made by Kubo",
  description:
    "Practical guide for Nigerian clothing and service brands on capturing WhatsApp Business orders, organizing customer reference pictures, and sending automatic progress updates.",
  alternates: {
    canonical: PAGE_PATH,
  },
  openGraph: {
    type: "article",
    url: `${SITE_URL}${PAGE_PATH}`,
    title:
      "How a Nigerian fashion brand automates WhatsApp orders without losing customer photos",
    description:
      "Step-by-step look at moving enquiries, sample photos, tailoring stage updates, and complaints into one organized WhatsApp system.",
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "WhatsApp order automation guide by Made by Kubo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "How a Nigerian fashion brand automates WhatsApp orders without losing customer photos",
    description:
      "Practical WhatsApp Business order workflow for Nigerian fashion and retail brands.",
    images: [`${SITE_URL}/opengraph-image`],
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline:
    "How a Nigerian fashion brand automates WhatsApp orders without losing customer photos",
  description:
    "Practical guide for Nigerian clothing and service brands on capturing WhatsApp Business orders, organizing customer reference pictures, and sending automatic progress updates.",
  author: {
    "@type": "Person",
    name: "Shalom Bamai",
    url: SITE_URL,
  },
  publisher: {
    "@type": "Organization",
    name: "Made by Kubo",
    url: SITE_URL,
  },
  mainEntityOfPage: `${SITE_URL}${PAGE_PATH}`,
  datePublished: "2026-12-18",
  dateModified: "2026-12-18",
};

export default function AutomateWhatsAppOrdersGuidePage() {
  return (
    <div className="min-h-screen bg-bg text-ink flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <SiteHeader />

      <main className="flex-1">
        <article className="py-12 sm:py-20 bg-bg">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-8">
            <Link
              href="/guides"
              className="kubo-key inline-flex items-center gap-1.5 min-h-[44px] text-sm font-medium text-muted hover:text-ink"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>All guides</span>
            </Link>

            <header className="space-y-4">
              <div className="font-mono text-xs text-muted">
                WhatsApp Automation, Abuja &amp; Nigeria, 4 min read
              </div>
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-ink leading-[1.08]">
                How a Nigerian fashion brand automates WhatsApp orders without
                losing customer photos
              </h1>
              <p className="text-base sm:text-lg text-muted leading-relaxed">
                For bespoke kaftan brands, tailors, bakers, and retail shops in
                Abuja and Lagos, WhatsApp is where almost every sale starts. It
                is also where order details quietly disappear.
              </p>
            </header>

            <div className="rounded-lg bg-surface border border-line p-6 sm:p-8 space-y-6 text-base text-ink leading-relaxed">
              <section className="space-y-3">
                <h2 className="text-2xl font-bold text-ink">
                  Where manual WhatsApp ordering breaks down
                </h2>
                <p className="text-muted">
                  When orders grow past a few messages a day, three bottlenecks
                  show up quickly:
                </p>
                <ul className="space-y-2.5 text-ink">
                  <li className="flex items-start gap-2.5">
                    <Check
                      className="w-4 h-4 text-accent shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span>
                      Customer phone numbers, measurements, and delivery dates
                      live in scattered chats and personal notebooks.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check
                      className="w-4 h-4 text-accent shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span>
                      Reference pictures get buried under voice notes and
                      receipts, so tailors have to ask the customer to resend
                      them.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check
                      className="w-4 h-4 text-accent shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span>
                      Customers message every two days asking &ldquo;how far
                      with my outfit?&rdquo; because nobody updates them when a
                      stage changes.
                    </span>
                  </li>
                </ul>
              </section>

              <section className="space-y-3 pt-6 border-t border-line">
                <h2 className="text-2xl font-bold text-ink">
                  The four-part flow that fixes it
                </h2>
                <p className="text-muted">
                  Instead of forcing buyers onto a complicated website, keep the
                  customer inside WhatsApp while your backend stays structured.
                </p>

                <ol className="space-y-4 pt-2">
                  <li className="rounded-md bg-bg border border-line p-4 space-y-1">
                    <div className="font-bold text-ink">
                      1. Guided enquiry and order capture
                    </div>
                    <p className="text-sm text-muted">
                      When a customer messages, an automated prompt collects
                      their name, style choice, measurements or fitting choice,
                      and target delivery date in one clean sequence.
                    </p>
                  </li>
                  <li className="rounded-md bg-bg border border-line p-4 space-y-1">
                    <div className="font-bold text-ink">
                      2. Reference photos logged straight to the order record
                    </div>
                    <p className="text-sm text-muted">
                      Every style picture the buyer sends is attached to their
                      row inside Google Sheets or a Notion workspace, so the
                      tailor sees the exact reference photo beside the
                      measurements.
                    </p>
                  </li>
                  <li className="rounded-md bg-bg border border-line p-4 space-y-1">
                    <div className="font-bold text-ink">
                      3. Automatic progress updates as the tailor works
                    </div>
                    <p className="text-sm text-muted">
                      When staff change an order status (for example: Fabric
                      received, Sewing, Ready for pickup, Out for delivery), the
                      customer automatically receives a short WhatsApp update.
                    </p>
                  </li>
                  <li className="rounded-md bg-bg border border-line p-4 space-y-1">
                    <div className="font-bold text-ink">
                      4. Delivery and complaints handled in the same thread
                    </div>
                    <p className="text-sm text-muted">
                      Post-delivery feedback or alteration requests stay linked
                      to the original order record instead of starting from
                      scratch.
                    </p>
                  </li>
                </ol>
              </section>

              <section className="space-y-3 pt-6 border-t border-line">
                <h2 className="text-2xl font-bold text-ink">
                  Real result from a Kaftan brand build
                </h2>
                <p className="text-muted">
                  On a WhatsApp order automation system built for a kaftan
                  fashion brand, moving enquiry capture, reference photos,
                  progress updates, delivery, and complaints into one chat saved
                  about 10 hours per week (approximate metric) and kept
                  customers informed without manual chasing.
                </p>
              </section>

              <section className="space-y-3 pt-6 border-t border-line">
                <h2 className="text-2xl font-bold text-ink">
                  Do not skip customer data security
                </h2>
                <p className="text-muted">
                  Your order log holds customer phone numbers, home addresses,
                  and payment proofs. Make sure the connected Google Sheet or
                  Notion workspace is restricted to staff emails only, never set
                  to &ldquo;Anyone with the link&rdquo;.
                </p>
              </section>
            </div>

            {/* Bottom CTA */}
            <div className="rounded-lg bg-recessed border border-line p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div className="space-y-1">
                <h2 className="text-xl font-bold text-ink">
                  Want this built for your WhatsApp Business?
                </h2>
                <p className="text-sm text-muted">
                  WhatsApp Automation starts from $200, or start with a free
                  20-minute Workflow &amp; Security Check.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <Link
                  href="/contact"
                  className="kubo-key inline-flex items-center gap-2 min-h-[48px] px-5 rounded-sm bg-accent hover:bg-accent-hover text-white font-semibold text-sm"
                >
                  <span>Book free check</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/whatsapp-automation-nigeria"
                  className="kubo-key inline-flex items-center gap-2 min-h-[48px] px-5 rounded-sm bg-surface border border-line hover:border-line-strong text-ink font-semibold text-sm"
                >
                  <span>See packages</span>
                </Link>
              </div>
            </div>
          </div>
        </article>
      </main>

      <SiteFooter />
    </div>
  );
}
