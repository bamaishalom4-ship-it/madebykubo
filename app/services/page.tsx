import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { SITE_URL, SERVICES_LIST } from "@/lib/site";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PackagesGrid } from "@/components/PackagesGrid";

export const metadata: Metadata = {
  title: "WhatsApp automation and Notion setup for businesses in Nigeria | Made by Kubo",
  description:
    "WhatsApp order and follow-up automation, custom Notion systems, workflow automation, and cybersecurity checks for small businesses in Abuja and Nigeria.",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    url: `${SITE_URL}/services`,
    title: "WhatsApp automation and Notion setup for businesses in Nigeria | Made by Kubo",
    description:
      "WhatsApp order automation, custom Notion workspaces, connected workflows, and small business security checks in Abuja and Nigeria.",
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "Made by Kubo services in Abuja and Nigeria",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "WhatsApp automation and Notion setup for businesses in Nigeria | Made by Kubo",
    description:
      "WhatsApp order automation, custom Notion workspaces, and security checks for small businesses in Abuja and Nigeria.",
    images: [`${SITE_URL}/opengraph-image`],
  },
};

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-bg text-ink flex flex-col">
      <SiteHeader />

      <main className="flex-1">
        {/* Intro */}
        <section className="py-12 sm:py-20 bg-bg">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-5">
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-ink leading-[1.07] max-w-[26ch]">
              WhatsApp automation and Notion setup for businesses in Nigeria
            </h1>
            <p className="text-base sm:text-lg text-muted leading-relaxed max-w-[60ch]">
              My primary focus is automating WhatsApp orders, replies, and
              follow-ups for small businesses in Abuja and across Nigeria.
              Custom Notion systems, tool connections, and practical security
              checks are available as add-ons or standalone setups.
            </p>
            <div className="pt-1">
              <Link
                href="/guides"
                className="kubo-key inline-flex items-center gap-1.5 min-h-[44px] text-sm font-semibold text-accent hover:text-accent-hover"
              >
                <span>Read practical WhatsApp &amp; security guides</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* Four Services Ledger */}
        <section className="py-14 sm:py-20 bg-surface">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
            {SERVICES_LIST.map((service, idx) => {
              const detailLink =
                service.id === "whatsapp"
                  ? {
                      href: "/whatsapp-automation-nigeria",
                      label: "Read more about WhatsApp automation",
                    }
                  : service.id === "notion"
                  ? {
                      href: "/notion-setup",
                      label: "Read more about Notion setup",
                    }
                  : service.id === "cybersecurity"
                  ? {
                      href: "/cybersecurity-check-abuja",
                      label: "Read more about the security check",
                    }
                  : null;

              return (
                <article
                  key={service.id}
                  id={service.id}
                  className={`rounded-lg p-6 sm:p-8 border ${
                    idx === 0
                      ? "bg-bg border-console-bg ring-1 ring-console-bg"
                      : "bg-bg border-line"
                  }`}
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    <div className="lg:col-span-4 space-y-2">
                      <span className="font-mono text-xs font-semibold text-muted">
                        {idx === 0 ? "Primary service" : "Add-on or standalone"}
                      </span>
                      <h2 className="text-2xl font-bold text-ink leading-tight">
                        {service.heading}
                      </h2>
                    </div>

                    <div className="lg:col-span-5 space-y-2">
                      <p className="text-base font-medium text-ink leading-snug">
                        {service.whatItIs}
                      </p>
                      <p className="text-sm sm:text-base text-muted leading-relaxed">
                        {service.outcome}
                      </p>
                      {detailLink && (
                        <div className="pt-1">
                          <Link
                            href={detailLink.href}
                            className="kubo-key inline-flex items-center gap-1.5 min-h-[44px] text-sm font-semibold text-ink underline hover:text-accent"
                          >
                            <span>{detailLink.label}</span>
                            <ArrowRight className="w-4 h-4" aria-hidden="true" />
                          </Link>
                        </div>
                      )}
                    </div>

                    <div className="lg:col-span-3 flex flex-col lg:items-end justify-between gap-4">
                      <div className="rounded-sm bg-surface border border-line px-3.5 py-2.5 text-sm font-mono font-medium text-ink">
                        {service.proof}
                      </div>
                      <Link
                        href="/contact"
                        className="kubo-key inline-flex items-center gap-1.5 min-h-[44px] text-sm font-semibold text-accent hover:text-accent-hover"
                      >
                        <span>Ask about {service.name}</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Three Packages Repeated */}
        <section id="packages" className="py-16 sm:py-24 bg-bg">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
            <div className="max-w-2xl">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink leading-tight">
                Packages and what is included
              </h2>
              <p className="mt-3 text-base sm:text-lg text-muted max-w-[58ch] leading-relaxed">
                Not sure which package fits your team? Start with a free
                20-minute Workflow &amp; Security Check and get a plain-language
                one-page findings sheet within 48 hours.
              </p>
            </div>

            <PackagesGrid />
          </div>
        </section>

        {/* Free Check Summary CTA */}
        <section className="py-14 sm:py-20 bg-recessed">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="rounded-lg bg-surface border border-line p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-3">
                <h2 className="text-2xl sm:text-3xl font-bold text-ink">
                  Start with the free 20-minute check
                </h2>
                <ul className="space-y-2 text-sm sm:text-base text-ink">
                  <li className="flex items-start gap-2.5">
                    <Check
                      className="w-4 h-4 text-success shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span>3 repetitive time-wasters identified in your workflow</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check
                      className="w-4 h-4 text-success shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span>1 customer-data security risk flagged</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check
                      className="w-4 h-4 text-success shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span>1 quick fix you can apply right away</span>
                  </li>
                </ul>
              </div>
              <div className="lg:col-span-5 flex lg:justify-end">
                <Link
                  href="/contact"
                  className="kubo-key inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-sm bg-accent hover:bg-accent-hover text-white font-semibold text-base w-full sm:w-auto"
                >
                  <span>Book your free check</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
