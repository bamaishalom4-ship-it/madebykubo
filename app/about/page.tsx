import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Download } from "lucide-react";
import { SITE_URL, CV_PATH, CREDENTIALS } from "@/lib/site";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "About Shalom Bamai | Made by Kubo, Abuja",
  description:
    "Shalom Bamai is a Cybersecurity B.Tech graduate from FUT Minna who builds WhatsApp automations, Notion systems, security checks, and browser games in Abuja.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    url: `${SITE_URL}/about`,
    title: "About Shalom Bamai | Made by Kubo, Abuja",
    description:
      "Cybersecurity B.Tech graduate turned builder. Security-first automation, plain language, and measurable results from Abuja, Nigeria.",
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
    title: "About Shalom Bamai | Made by Kubo, Abuja",
    description:
      "Cybersecurity B.Tech graduate building WhatsApp automation, Notion workspaces, and security checks in Abuja.",
    images: [`${SITE_URL}/opengraph-image`],
  },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-bg text-ink flex flex-col">
      <SiteHeader />

      <main className="flex-1">
        <section className="py-12 sm:py-20 bg-bg">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <figure className="lg:col-span-5 max-w-sm lg:max-w-none">
                <div className="rounded-lg overflow-hidden border border-line bg-recessed">
                  <Image
                    src="/shalom-bamai.png"
                    alt="Shalom Bamai, founder of Made by Kubo"
                    width={480}
                    height={560}
                    priority
                    sizes="(max-width: 1024px) 360px, 440px"
                    className="w-full h-auto aspect-[4/5] object-cover object-top block"
                  />
                </div>
                <figcaption className="mt-3 flex items-baseline justify-between gap-3 text-sm">
                  <span className="font-semibold text-ink">Shalom Bamai</span>
                  <span className="font-mono text-xs text-muted">
                    B.Tech Cybersecurity, FUT Minna
                  </span>
                </figcaption>
              </figure>

              <div className="lg:col-span-7 space-y-6">
                <h1 className="text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-ink leading-[1.07]">
                  I’m a Cybersecurity B.Tech graduate who became a builder.
                </h1>

                <div className="space-y-4 text-base sm:text-lg text-muted leading-relaxed max-w-[60ch]">
                  <p>
                    Hi, I’m <strong className="text-ink">Shalom Bamai</strong>,
                    founder of{" "}
                    <strong className="text-ink">Made by Kubo</strong> in Abuja,
                    Nigeria.
                  </p>
                  <p>
                    My security training from the Federal University of
                    Technology, Minna is why I treat customer data as a priority
                    in every automation I build, and I bring the same discipline
                    to design, web development, and browser games. Too many
                    small businesses glue tools together without checking who
                    can open client records, or pay for software nobody on the
                    team knows how to run.
                  </p>
                  <p>
                    I build calm, practical systems that take repetitive work
                    off your team’s plate while keeping your records locked
                    down.
                  </p>
                </div>

                {/* Values */}
                <dl className="grid sm:grid-cols-3 gap-6 pt-6 border-t border-line">
                  <div>
                    <dt className="font-bold text-base text-ink">
                      Security-first
                    </dt>
                    <dd className="text-sm text-muted mt-1 leading-relaxed">
                      Every automation and Notion workspace is locked down so
                      client data stays private.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-bold text-base text-ink">
                      Plain language
                    </dt>
                    <dd className="text-sm text-muted mt-1 leading-relaxed">
                      No confusing buzzwords. Your staff understand how
                      everything works in minutes.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-bold text-base text-ink">
                      Measurable results
                    </dt>
                    <dd className="text-sm text-muted mt-1 leading-relaxed">
                      Every build is tied to clear operational improvements and
                      closed security gaps.
                    </dd>
                  </div>
                </dl>

                {/* CV & Contact Actions */}
                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <a
                    href={CV_PATH}
                    download="Bamai-Shalom-Yakubu-CV.pdf"
                    className="kubo-key inline-flex items-center gap-2 min-h-[48px] px-5 rounded-sm bg-console-bg hover:bg-console-surface text-console-text font-semibold text-sm sm:text-base"
                  >
                    <Download className="w-4 h-4" aria-hidden="true" />
                    <span>Download CV (PDF)</span>
                  </a>
                  <Link
                    href="/contact"
                    className="kubo-key inline-flex items-center gap-2 min-h-[48px] px-5 rounded-sm bg-accent hover:bg-accent-hover text-white font-semibold text-sm sm:text-base"
                  >
                    <span>Book free check</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Credentials and Internships Section */}
        <section className="py-14 sm:py-20 bg-surface">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="rounded-lg bg-bg border border-line p-6 sm:p-8 space-y-5">
              <div>
                <h2 className="text-2xl font-bold text-ink">
                  Credentials and internships
                </h2>
                <p className="text-sm sm:text-base text-muted mt-1">
                  Formal cybersecurity training, security internship work, and
                  usability testing experience.
                </p>
              </div>
              <ul className="divide-y divide-line border-y border-line">
                {CREDENTIALS.map((item) => (
                  <li
                    key={item}
                    className="py-3.5 flex items-start gap-3 text-sm sm:text-base text-ink leading-snug"
                  >
                    <Check
                      className="w-4 h-4 text-success shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs text-muted">
                Full academic and work history is also included in the
                downloadable CV above.
              </p>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
