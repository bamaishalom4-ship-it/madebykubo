import React from "react";
import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight, Mail, MessageSquare } from "lucide-react";
import {
  SITE_URL,
  BOOKING_URL,
  WHATSAPP_URL,
  WHATSAPP_DISPLAY,
  CONTACT_EMAIL,
  SOCIAL_PROFILES,
  isBookingConfigured,
  buildEmailUrl,
} from "@/lib/site";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact & Book a Free Check | Made by Kubo, Abuja",
  description:
    "Book a free 20-minute Workflow & Security Check with Shalom Bamai in Abuja. Reach out via short form, WhatsApp, or email.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    url: `${SITE_URL}/contact`,
    title: "Contact & Book a Free Check | Made by Kubo, Abuja",
    description:
      "Share your business name and biggest repetitive task to book a free 20-minute Workflow & Security Check.",
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "Contact Made by Kubo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact & Book a Free Check | Made by Kubo, Abuja",
    description:
      "Book a free 20-minute Workflow & Security Check via form, WhatsApp, or email.",
    images: [`${SITE_URL}/opengraph-image`],
  },
};

export default function ContactPage() {
  const showBookingButton = isBookingConfigured();
  const emailHref = buildEmailUrl();

  return (
    <div className="min-h-screen bg-bg text-ink flex flex-col">
      <SiteHeader />

      <main className="flex-1">
        <section className="py-12 sm:py-20 bg-bg">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-4">
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-ink leading-[1.07] max-w-[24ch]">
              Book your free 20-minute check
            </h1>
            <p className="text-base sm:text-lg text-muted leading-relaxed max-w-[60ch]">
              Share your name, business, and the biggest repetitive task slowing
              your team down. You get 3 time-wasters identified, 1 security risk
              flagged, and 1 quick fix in a one-page sheet within 48 hours.
            </p>
          </div>
        </section>

        <section className="py-14 sm:py-20 bg-surface">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Short Form */}
            <div className="lg:col-span-7 rounded-lg bg-surface border border-line p-6 sm:p-8 space-y-5">
              <div>
                <h2 className="text-2xl font-bold text-ink">
                  Send your workflow details
                </h2>
                <p className="text-sm text-muted mt-1">
                  Takes less than a minute. No obligation.
                </p>
              </div>
              <ContactForm />
            </div>

            {/* Direct WhatsApp, Email, Optional Booking & Socials */}
            <div className="lg:col-span-5 rounded-lg bg-bg border border-line p-6 sm:p-8 space-y-5">
              <h2 className="text-xl font-bold text-ink">
                Direct contact options
              </h2>

              {showBookingButton && (
                <a
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="kubo-key w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-sm bg-accent hover:bg-accent-hover text-white font-semibold text-base"
                >
                  <span>Pick a calendar slot</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="kubo-key inline-flex items-center justify-center gap-2 min-h-[48px] px-4 rounded-sm bg-console-bg hover:bg-console-surface text-console-text font-semibold text-sm sm:text-base"
                >
                  <MessageSquare className="w-4 h-4" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>

                <a
                  href={emailHref}
                  className="kubo-key inline-flex items-center justify-center gap-2 min-h-[48px] px-4 rounded-sm bg-surface hover:bg-recessed border border-line text-ink font-semibold text-sm sm:text-base"
                >
                  <Mail className="w-4 h-4 text-muted" aria-hidden="true" />
                  <span>Send an email</span>
                </a>
              </div>

              <dl className="rounded-sm bg-surface border border-line divide-y divide-line text-sm">
                <div className="px-4 py-3 flex items-center justify-between gap-3">
                  <dt className="text-muted">WhatsApp</dt>
                  <dd>
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono font-semibold text-ink hover:text-accent tabular-nums"
                    >
                      {WHATSAPP_DISPLAY}
                    </a>
                  </dd>
                </div>
                <div className="px-4 py-3 flex items-center justify-between gap-3">
                  <dt className="text-muted">Email</dt>
                  <dd>
                    <a
                      href={emailHref}
                      className="font-mono font-semibold text-ink hover:text-accent break-all"
                    >
                      {CONTACT_EMAIL}
                    </a>
                  </dd>
                </div>
              </dl>

              <div className="pt-3 border-t border-line space-y-2.5">
                <p className="text-xs text-muted">Social profiles:</p>
                <div className="grid grid-cols-2 gap-2">
                  {SOCIAL_PROFILES.map((profile) => (
                    <a
                      key={profile.name}
                      href={profile.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="kubo-key min-h-[44px] px-3.5 rounded-sm bg-surface border border-line hover:border-line-strong text-sm font-medium text-ink inline-flex items-center justify-between"
                    >
                      <span>{profile.name}</span>
                      <ArrowUpRight
                        className="w-4 h-4 text-muted"
                        aria-hidden="true"
                      />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
