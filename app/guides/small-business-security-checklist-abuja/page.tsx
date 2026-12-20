import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { SITE_URL } from "@/lib/site";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

const PAGE_PATH = "/guides/small-business-security-checklist-abuja";

export const metadata: Metadata = {
  title:
    "5 quick security fixes for small businesses using WhatsApp and Google Sheets in Abuja | Made by Kubo",
  description:
    "Plain-language cybersecurity checklist for small businesses in Abuja and Nigeria using WhatsApp Business, Google Sheets, and Notion to manage customer records.",
  alternates: {
    canonical: PAGE_PATH,
  },
  openGraph: {
    type: "article",
    url: `${SITE_URL}${PAGE_PATH}`,
    title:
      "5 quick security fixes for small businesses using WhatsApp and Google Sheets in Abuja",
    description:
      "Five practical security checks for logins, shared spreadsheets, WhatsApp linked devices, and backups.",
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "Small business cybersecurity checklist for Abuja by Made by Kubo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "5 quick security fixes for small businesses using WhatsApp and Google Sheets in Abuja",
    description:
      "Five fast, practical security checks any small business owner in Abuja can run today.",
    images: [`${SITE_URL}/opengraph-image`],
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline:
    "5 quick security fixes for small businesses using WhatsApp and Google Sheets in Abuja",
  description:
    "Plain-language cybersecurity checklist for small businesses in Abuja and Nigeria using WhatsApp Business, Google Sheets, and Notion to manage customer records.",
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

const CHECKLIST_ITEMS = [
  {
    num: "1",
    title: "Turn off “Anyone with the link” on customer Google Sheets and Notion",
    detail:
      "Open your main customer list, order tracker, and invoice folders in Google Drive or Notion. Change sharing from “Anyone with the link” to “Restricted”, then add only the specific emails of staff who currently work with you.",
  },
  {
    num: "2",
    title: "Stop sharing one password across multiple staff",
    detail:
      "When three people share one Gmail or Instagram password, you cannot tell who changed a record and you cannot revoke one person without locking everyone out. Give each staff member their own login and use a password manager.",
  },
  {
    num: "3",
    title: "Enable two-step verification on WhatsApp Business and company email",
    detail:
      "In WhatsApp Business, go to Settings, Account, Two-step verification, and set a six-digit PIN plus a recovery email controlled by the business owner. Turn on two-factor authentication on your domain registrar and email accounts too.",
  },
  {
    num: "4",
    title: "Audit WhatsApp Linked Devices whenever a team member leaves",
    detail:
      "Open WhatsApp Business, tap Linked Devices, and check every browser or laptop currently signed in. Remove any old computer or personal phone belonging to former staff immediately.",
  },
  {
    num: "5",
    title: "Keep customer order history off a single phone",
    detail:
      "If your company phone is stolen or damaged, years of customer numbers and pending orders can vanish overnight. Sync order records automatically to a secured Google Sheet or Notion workspace with owner-controlled backups.",
  },
] as const;

export default function SecurityChecklistGuidePage() {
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
                Cybersecurity, Abuja &amp; Nigeria, 4 min read
              </div>
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-ink leading-[1.08]">
                5 quick security fixes for small businesses using WhatsApp and
                Google Sheets in Abuja
              </h1>
              <p className="text-base sm:text-lg text-muted leading-relaxed">
                Most small-business data leaks happen through everyday habits:
                open links, shared passwords, and forgotten laptops still logged
                into WhatsApp Web. You can close these five gaps in one
                afternoon.
              </p>
            </header>

            <ol className="space-y-4">
              {CHECKLIST_ITEMS.map((item) => (
                <li
                  key={item.num}
                  className="rounded-lg bg-surface border border-line p-6 sm:p-7 space-y-2.5"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-sm font-bold text-accent tabular-nums">
                      {item.num}.
                    </span>
                    <h2 className="text-xl font-bold text-ink leading-snug">
                      {item.title}
                    </h2>
                  </div>
                  <p className="text-sm sm:text-base text-muted leading-relaxed pl-6">
                    {item.detail}
                  </p>
                </li>
              ))}
            </ol>

            {/* Bottom CTA */}
            <div className="rounded-lg bg-recessed border border-line p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div className="space-y-1">
                <h2 className="text-xl font-bold text-ink">
                  Want a hands-on security check for your business?
                </h2>
                <p className="text-sm text-muted">
                  A full Small Business Security Check starts from $50 with a
                  plain-language one-page findings sheet within 48 hours.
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
                  href="/cybersecurity-check-abuja"
                  className="kubo-key inline-flex items-center gap-2 min-h-[48px] px-5 rounded-sm bg-surface border border-line hover:border-line-strong text-ink font-semibold text-sm"
                >
                  <span>See security package</span>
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
