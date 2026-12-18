import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SITE_URL } from "@/lib/site";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Practical Guides for Abuja & Nigerian Businesses | Made by Kubo",
  description:
    "Plain-language guides on automating WhatsApp orders, organizing customer files, and securing Google Sheets and WhatsApp Business for small businesses in Abuja and Nigeria.",
  alternates: {
    canonical: "/guides",
  },
  openGraph: {
    url: `${SITE_URL}/guides`,
    title: "Practical Guides for Abuja & Nigerian Businesses | Made by Kubo",
    description:
      "Step-by-step walkthroughs on WhatsApp order automation and practical small-business security in Abuja and Nigeria.",
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "Made by Kubo practical guides",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Practical Guides for Abuja & Nigerian Businesses | Made by Kubo",
    description:
      "Plain-language walkthroughs on WhatsApp automation and small-business data security.",
    images: [`${SITE_URL}/opengraph-image`],
  },
};

const GUIDES = [
  {
    href: "/guides/automate-whatsapp-orders-nigeria",
    topic: "WhatsApp Automation",
    readTime: "4 min read",
    title:
      "How a Nigerian fashion brand automates WhatsApp orders without losing customer photos",
    summary:
      "A plain-language walkthrough of capturing enquiries, organizing reference pictures, sending tailor progress updates, and protecting customer records in one WhatsApp flow.",
  },
  {
    href: "/guides/small-business-security-checklist-abuja",
    topic: "Small Business Security",
    readTime: "4 min read",
    title:
      "5 quick security fixes for small businesses using WhatsApp and Google Sheets in Abuja",
    summary:
      "Five practical checks you can run in one afternoon to lock down customer phone numbers, shared spreadsheets, staff logins, and linked WhatsApp Business devices.",
  },
] as const;

export default function GuidesPage() {
  return (
    <div className="min-h-screen bg-bg text-ink flex flex-col">
      <SiteHeader />

      <main className="flex-1">
        <section className="py-12 sm:py-20 bg-bg">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-4">
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-ink leading-[1.07] max-w-[24ch]">
              Practical guides for small businesses in Nigeria
            </h1>
            <p className="text-base sm:text-lg text-muted leading-relaxed max-w-[58ch]">
              Straightforward walkthroughs on WhatsApp order automation, Notion
              organization, and keeping customer data safe. No buzzwords.
            </p>
          </div>
        </section>

        <section className="py-14 sm:py-20 bg-surface">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            {GUIDES.map((guide) => (
              <article
                key={guide.href}
                className="rounded-lg bg-bg border border-line p-6 sm:p-8 flex flex-col justify-between gap-6"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 font-mono text-xs text-muted">
                    <span>{guide.topic}</span>
                    <span>{guide.readTime}</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-ink leading-snug">
                    <Link href={guide.href} className="hover:text-accent">
                      {guide.title}
                    </Link>
                  </h2>
                  <p className="text-sm sm:text-base text-muted leading-relaxed">
                    {guide.summary}
                  </p>
                </div>

                <div>
                  <Link
                    href={guide.href}
                    className="kubo-key inline-flex items-center gap-1.5 min-h-[44px] text-sm font-semibold text-accent hover:text-accent-hover"
                  >
                    <span>Read guide</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="py-14 sm:py-20 bg-recessed">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <div className="rounded-lg bg-surface border border-line p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div>
                <h2 className="text-2xl font-bold text-ink">
                  Want help setting this up for your team?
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
