import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { SITE_URL } from "@/lib/site";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import {
  PartnerInquiryForm,
  PARTNERS_EMAIL_URL,
  PARTNERS_WHATSAPP_URL,
} from "@/components/PartnerInquiryForm";

const PAGE_PATH = "/partners";
const PAGE_TITLE = "Sponsor a Game in Nigeria: Partner with Made by Kubo";
const PAGE_DESCRIPTION =
  "Sponsor or partner with three free browser games built in Abuja, Nigeria. Branded puzzles, sponsored rooms, an embeddable game widget. Email or WhatsApp.";

export const metadata: Metadata = {
  title: {
    absolute: PAGE_TITLE,
  },
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: PAGE_PATH,
  },
  openGraph: {
    type: "website",
    url: `${SITE_URL}${PAGE_PATH}`,
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: PAGE_TITLE,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [`${SITE_URL}/opengraph-image`],
  },
};

const PARTNER_GAMES = [
  {
    label: "Sponsors and ads",
    name: "TileCraft",
    text: "Players slide tiles to put a picture back together, alone or racing a friend by room code.",
    buttonLabel: "Play TileCraft",
    href: "https://tilecraft.madebykubo.com",
    linkLabel: "See sponsor options",
    linkHref: "#sponsor",
  },
  {
    label: "Embeddable widget",
    name: "BrainSweep",
    text: "A 60-second number rush. Spot the target, flick it out and beat your best score.",
    buttonLabel: "Play BrainSweep",
    href: "https://brainsweep.madebykubo.com",
    linkLabel: "See embed options",
    linkHref: "#embed",
  },
  {
    label: "Casual and multiplayer",
    name: "Stack Four",
    text: "Four-in-a-row with daily puzzles, four AI levels and online rooms by code.",
    buttonLabel: "Play Stack Four",
    href: "https://stackfour.madebykubo.com",
    linkLabel: "See white-label options",
    linkHref: "#publish",
  },
] as const;

const SPONSOR_PLACEMENTS = [
  {
    title: "Sponsored photo pack.",
    detail: "Your campaign pictures become puzzles players solve.",
  },
  {
    title: "Featured community pick.",
    detail: "Your puzzle pinned first in Community Picks.",
  },
  {
    title: "Branded race room.",
    detail: "A room carrying your brand where players race each other.",
  },
  {
    title: "Daily share card.",
    detail:
      'A "Presented by" line on the card players share after the daily puzzle.',
  },
] as const;

const PILOT_STEPS = [
  {
    number: "1",
    title: "Tell me your goal",
    text: "Who you want to reach, which game interests you and your dates.",
  },
  {
    number: "2",
    title: "Get a one-page proposal",
    text: "The placement or embed, the dates and what will be measured.",
  },
  {
    number: "3",
    title: "Run a short pilot",
    text: "It runs in the live game, and you get a report at the end.",
  },
] as const;

export default function PartnersPage() {
  return (
    <div className="min-h-screen bg-bg text-ink flex flex-col">
      <SiteHeader />

      <main className="flex-1">
        {/* Section 1: Opening */}
        <section className="py-12 sm:py-20 bg-bg">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
            <div className="inline-flex items-center rounded-sm bg-surface border border-line px-3 py-1 font-mono text-xs font-medium text-muted">
              Partners and sponsors
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-ink leading-[1.07] max-w-[22ch]">
              Sponsor or partner with three free browser games built in Abuja
            </h1>

            <p className="text-base sm:text-lg text-muted leading-relaxed max-w-[62ch]">
              I&apos;m Shalom Bamai, the developer behind Made by Kubo in Abuja,
              Nigeria. TileCraft, BrainSweep and Stack Four are live and free to
              play. If you are planning a branded game, a sponsored daily puzzle
              or a gamified campaign in Nigeria, here is how we can work
              together.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <a
                href={PARTNERS_EMAIL_URL}
                className="kubo-key inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-sm bg-accent hover:bg-accent-hover text-white font-semibold text-base"
              >
                <span>Email about a partnership</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={PARTNERS_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="kubo-key inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-sm bg-surface hover:bg-recessed border border-line text-ink font-semibold text-base"
              >
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </section>

        {/* Section 2: The three games */}
        <section className="console-zone bg-console-bg text-console-text py-14 sm:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
            <div className="space-y-2">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-console-text">
                The three games
              </h2>
              <p className="text-base text-console-muted leading-relaxed">
                Play each one first. They open in your browser.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {PARTNER_GAMES.map((game) => (
                <article
                  key={game.name}
                  className="rounded-lg bg-console-surface border border-console-line p-5 sm:p-6 flex flex-col justify-between gap-6"
                >
                  <div className="space-y-4">
                    <span className="inline-block font-mono text-xs font-semibold px-2.5 py-1 rounded-sm bg-console-bg border border-console-line text-console-accent">
                      {game.label}
                    </span>

                    <div className="space-y-2">
                      <h3 className="text-2xl font-bold text-console-text">
                        {game.name}
                      </h3>
                      <p className="text-sm sm:text-base text-console-muted leading-relaxed">
                        {game.text}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3 pt-2">
                    <a
                      href={game.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="kubo-key w-full inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-sm bg-console-text text-console-bg hover:bg-highlight-bg font-semibold text-sm"
                    >
                      <span>{game.buttonLabel}</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>

                    <div className="text-center">
                      <a
                        href={game.linkHref}
                        className="inline-flex items-center justify-center gap-1 text-xs font-mono font-medium text-console-accent hover:underline min-h-[32px]"
                      >
                        <span>{game.linkLabel}</span>
                        <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Section 3: Four ways to work together */}
        <section className="py-14 sm:py-20 bg-bg">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
            <div className="space-y-2">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink">
                Four ways to work together
              </h2>
              <p className="text-base text-muted leading-relaxed">
                Pick the one closest to what you have in mind.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Card 01 */}
              <article
                id="sponsor"
                className="scroll-mt-24 rounded-lg bg-surface border border-line p-6 sm:p-8 flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <div className="font-mono text-xs font-semibold text-accent tabular-nums">
                    01
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-xl sm:text-2xl font-bold text-ink leading-snug">
                      Sponsor a game
                    </h3>
                    <p className="font-mono text-xs text-muted">
                      For brands and campaigns
                    </p>
                  </div>
                  <p className="text-sm sm:text-base text-muted leading-relaxed">
                    TileCraft has four sponsor placements already built into the
                    game.
                  </p>
                  <ul className="divide-y divide-line border-y border-line">
                    {SPONSOR_PLACEMENTS.map((item) => (
                      <li
                        key={item.title}
                        className="py-3 flex items-start gap-2.5 text-sm sm:text-base text-muted leading-relaxed"
                      >
                        <Check
                          className="w-4 h-4 text-accent shrink-0 mt-1"
                          aria-hidden="true"
                        />
                        <span>
                          <strong className="font-semibold text-ink">
                            {item.title}
                          </strong>{" "}
                          {item.detail}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <p className="text-sm sm:text-base text-muted leading-relaxed">
                    At the end you get a one-page sponsor report for your
                    placements.
                  </p>
                </div>

                <div>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-hover hover:underline"
                  >
                    <span>Ask about sponsoring</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </article>

              {/* Card 02 */}
              <article
                id="embed"
                className="scroll-mt-24 rounded-lg bg-surface border border-line p-6 sm:p-8 flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <div className="font-mono text-xs font-semibold text-accent tabular-nums">
                    02
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-xl sm:text-2xl font-bold text-ink leading-snug">
                      Embed BrainSweep on your site
                    </h3>
                    <p className="font-mono text-xs text-muted">
                      For websites, blogs, newsletters and apps
                    </p>
                  </div>
                  <p className="text-sm sm:text-base text-muted leading-relaxed">
                    Add a 60-second number game to your page with a script tag
                    or an iframe. The free embed generator lets you preview the
                    game and copy the code today.
                  </p>
                  <p className="text-sm sm:text-base text-muted leading-relaxed">
                    I&apos;m also looking for pilot partners. Send the page
                    where you&apos;d like the game to appear and what you want
                    to learn from the trial.
                  </p>
                </div>

                <div>
                  <a
                    href="https://brainsweep.madebykubo.com/developers/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-hover hover:underline"
                  >
                    <span>Open the embed generator</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </article>

              {/* Card 03 */}
              <article
                id="photo-packs"
                className="scroll-mt-24 rounded-lg bg-surface border border-line p-6 sm:p-8 flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <div className="font-mono text-xs font-semibold text-accent tabular-nums">
                    03
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-xl sm:text-2xl font-bold text-ink leading-snug">
                      Create a TileCraft photo pack
                    </h3>
                    <p className="font-mono text-xs text-muted">
                      For photographers and creators
                    </p>
                  </div>
                  <p className="text-sm sm:text-base text-muted leading-relaxed">
                    Propose a set of images that tell a story together, such as
                    street scenes from one neighbourhood or a series of textile
                    patterns.
                  </p>
                  <p className="text-sm sm:text-base text-muted leading-relaxed">
                    Send a portfolio link, a theme and a note about the rights
                    you control. We agree credit, permissions and terms before
                    any photo goes into the game.
                  </p>
                </div>

                <div>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-hover hover:underline"
                  >
                    <span>Propose a pack</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </article>

              {/* Card 04 */}
              <article
                id="publish"
                className="scroll-mt-24 rounded-lg bg-surface border border-line p-6 sm:p-8 flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <div className="font-mono text-xs font-semibold text-accent tabular-nums">
                    04
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-xl sm:text-2xl font-bold text-ink leading-snug">
                      Publish, distribute or white-label
                    </h3>
                    <p className="font-mono text-xs text-muted">
                      For portals, agencies, communities and events
                    </p>
                  </div>
                  <p className="text-sm sm:text-base text-muted leading-relaxed">
                    Publishers and portals: I prefer non-exclusive arrangements,
                    so the games can stay on their own addresses.
                  </p>
                  <p className="text-sm sm:text-base text-muted leading-relaxed">
                    Agencies, communities and events: ask about a co-branded or
                    white-label version, such as Stack Four with room codes for
                    your own players.
                  </p>
                </div>

                <div>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-hover hover:underline"
                  >
                    <span>Start a conversation</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* Section 4: How a pilot works */}
        <section className="py-14 sm:py-20 bg-surface border-y border-line">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
            <div className="space-y-2">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink">
                How a pilot works
              </h2>
              <p className="text-base text-muted leading-relaxed">
                Three steps, starting with a short message.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {PILOT_STEPS.map((step) => (
                <div
                  key={step.number}
                  className="rounded-lg bg-bg border border-line p-6 space-y-3"
                >
                  <div className="inline-flex items-center justify-center w-8 h-8 rounded-sm bg-highlight-bg font-mono text-xs font-bold text-accent tabular-nums">
                    {step.number}
                  </div>
                  <h3 className="text-lg font-bold text-ink leading-snug">
                    {step.title}
                  </h3>
                  <p className="text-sm sm:text-base text-muted leading-relaxed">
                    {step.text}
                  </p>
                </div>
              ))}
            </div>

            <p className="rounded-md bg-recessed border border-line px-5 py-4 text-sm text-ink leading-relaxed">
              No audience figures are published here yet. A pilot is how we
              measure real numbers together, and you see them in your report.
            </p>
          </div>
        </section>

        {/* Section 5: Who you work with, and the contact form */}
        <section className="py-14 sm:py-20 bg-bg">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left card */}
            <div className="lg:col-span-5 rounded-lg bg-surface border border-line p-6 sm:p-8 space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink">
                Who you work with
              </h2>
              <p className="text-sm sm:text-base text-muted leading-relaxed">
                Made by Kubo is a one-person studio. I design, build and run all
                three games, so you deal with the person who makes the changes.
              </p>
              <p className="text-sm sm:text-base text-muted leading-relaxed">
                My background is in cybersecurity, so player and campaign data
                is handled with care.
              </p>
              <div className="pt-1">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-hover hover:underline"
                >
                  <span>About Shalom</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Right card */}
            <div
              id="contact"
              className="scroll-mt-24 lg:col-span-7 rounded-lg bg-surface border border-line p-6 sm:p-8 space-y-6"
            >
              <div className="space-y-1">
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink">
                  Tell me what you have in mind
                </h2>
                <p className="text-sm text-muted">
                  Takes less than a minute. No obligation.
                </p>
              </div>

              <PartnerInquiryForm />
            </div>
          </div>
        </section>

        {/* Section 6: Common questions */}
        <section className="py-14 sm:py-20 bg-surface border-t border-line">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-6">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink">
              Common questions
            </h2>

            <div className="divide-y divide-line border-y border-line">
              <div className="py-5 space-y-2">
                <h3 className="text-lg sm:text-xl font-bold text-ink leading-snug">
                  Can I try the games first?
                </h3>
                <p className="text-base text-muted leading-relaxed max-w-[65ch]">
                  Yes. TileCraft, BrainSweep and Stack Four are free to play in
                  a browser.
                </p>
              </div>

              <div className="py-5 space-y-2">
                <h3 className="text-lg sm:text-xl font-bold text-ink leading-snug">
                  How much does sponsorship cost?
                </h3>
                <p className="text-base text-muted leading-relaxed max-w-[65ch]">
                  Tell me which placement you want and when you want it to run.
                  I&apos;ll quote for that campaign.
                </p>
              </div>

              <div className="py-5 space-y-2">
                <h3 className="text-lg sm:text-xl font-bold text-ink leading-snug">
                  Can I put BrainSweep on my site today?
                </h3>
                <p className="text-base text-muted leading-relaxed max-w-[65ch]">
                  Yes. Use the{" "}
                  <a
                    href="https://brainsweep.madebykubo.com/developers/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-accent hover:text-accent-hover underline underline-offset-2"
                  >
                    free embed generator
                  </a>
                  . A publisher key is optional for the basic setup.
                </p>
              </div>

              <div className="py-5 space-y-2">
                <h3 className="text-lg sm:text-xl font-bold text-ink leading-snug">
                  How is player data handled?
                </h3>
                <p className="text-base text-muted leading-relaxed max-w-[65ch]">
                  Each game has its own privacy page:{" "}
                  <a
                    href="https://tilecraft.madebykubo.com/privacy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-accent hover:text-accent-hover underline underline-offset-2"
                  >
                    TileCraft
                  </a>
                  ,{" "}
                  <a
                    href="https://brainsweep.madebykubo.com/privacy-policy/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-accent hover:text-accent-hover underline underline-offset-2"
                  >
                    BrainSweep
                  </a>{" "}
                  and{" "}
                  <a
                    href="https://stackfour.madebykubo.com/privacy.html"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-accent hover:text-accent-hover underline underline-offset-2"
                  >
                    Stack Four
                  </a>
                  .
                </p>
              </div>

              <div className="py-5 space-y-2">
                <h3 className="text-lg sm:text-xl font-bold text-ink leading-snug">
                  Do I need to send original photos or files to start?
                </h3>
                <p className="text-base text-muted leading-relaxed max-w-[65ch]">
                  No. A portfolio link or a short description of the project is
                  enough.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
