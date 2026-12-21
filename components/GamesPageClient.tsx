"use client";

import React, { useState, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Mail, MessageSquare } from "lucide-react";
import { GAMES_CATALOG } from "@/lib/site";

type GameId = "brainsweep" | "tilecraft" | "stackfour";

const PARTNER_ANCHOR_BY_GAME: Record<GameId, string> = {
  brainsweep: "/partners#embed",
  tilecraft: "/partners#sponsor",
  stackfour: "/partners#publish",
};

const LazyBrainSweepMini = dynamic(
  () => import("@/components/GameMiniTests").then((m) => m.BrainSweepMiniTest),
  {
    ssr: false,
    loading: () => (
      <div className="rounded-md bg-console-bg border border-console-line p-4 min-h-[208px] flex items-center justify-center font-mono text-xs text-console-muted">
        Loading 5-second BrainSweep test...
      </div>
    ),
  }
);

const LazyTileCraftMini = dynamic(
  () => import("@/components/GameMiniTests").then((m) => m.TileCraftMiniTest),
  {
    ssr: false,
    loading: () => (
      <div className="rounded-md bg-console-bg border border-console-line p-4 min-h-[208px] flex items-center justify-center font-mono text-xs text-console-muted">
        Loading 5-second TileCraft test...
      </div>
    ),
  }
);

const LazyStackFourMini = dynamic(
  () => import("@/components/GameMiniTests").then((m) => m.StackFourMiniTest),
  {
    ssr: false,
    loading: () => (
      <div className="rounded-md bg-console-bg border border-console-line p-4 min-h-[208px] flex items-center justify-center font-mono text-xs text-console-muted">
        Loading 5-second Stack Four test...
      </div>
    ),
  }
);

export function GamesPageClient() {
  const [completedGames, setCompletedGames] = useState<GameId[]>([]);
  const [gamesVisible, setGamesVisible] = useState(false);
  const arcadeRef = useRef<HTMLDivElement | null>(null);

  // Request a demo form state (posts to /api/contact)
  const [siteType, setSiteType] = useState("");
  const [goal, setGoal] = useState("");
  const [contact, setContact] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [result, setResult] = useState<{
    message: string;
    whatsappUrl: string;
    mailtoUrl: string;
  } | null>(null);

  // Lazy-load the interactive game mini-tests once the arcade band nears viewport
  useEffect(() => {
    const el = arcadeRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setGamesVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setGamesVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "120px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const markComplete = (id: GameId) => {
    setCompletedGames((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const handleDemoSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    if (!siteType.trim() || !goal.trim() || !contact.trim()) {
      setErrorMsg("Please fill in your site type, goal, and contact.");
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "game-demo",
          siteType,
          goal,
          contact,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setErrorMsg(data.error || "Something went wrong. Please try again.");
      } else {
        setResult({
          message: data.message,
          whatsappUrl: data.whatsappUrl,
          mailtoUrl: data.mailtoUrl,
        });
      }
    } catch {
      setErrorMsg("Network error. Please try again or reach out on WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {/* Studio Pass + Three Playable Game Cards */}
      <section
        ref={arcadeRef}
        className="console-zone bg-console-bg text-console-text py-14 sm:py-20"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
          {/* Studio Pass moved here */}
          <div className="rounded-md bg-console-surface border border-console-line p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h2 className="text-base sm:text-lg font-bold text-console-text">
                Studio Pass
              </h2>
              <p className="text-xs sm:text-sm text-console-muted mt-0.5">
                Clear the 5-second playable mini-test inside each game card to
                stamp your pass.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
              {GAMES_CATALOG.map((game) => {
                const done = completedGames.includes(game.id);
                return (
                  <span
                    key={game.id}
                    className={`px-2.5 py-1.5 rounded-sm border inline-flex items-center gap-1.5 ${
                      done
                        ? "bg-success-bg border-success text-success font-semibold"
                        : "bg-console-bg border-console-line text-console-muted"
                    }`}
                  >
                    {done && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
                    <span>{game.name}</span>
                  </span>
                );
              })}
              <span className="px-2.5 py-1.5 rounded-sm bg-console-bg border border-console-line text-console-text font-semibold tabular-nums">
                {completedGames.length} / 3
              </span>
            </div>
          </div>

          {/* Three Game Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {GAMES_CATALOG.map((game) => {
              const done = completedGames.includes(game.id);
              return (
                <article
                  key={game.id}
                  className="rounded-lg bg-console-surface border border-console-line p-5 sm:p-6 flex flex-col justify-between gap-6"
                >
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded-sm bg-console-bg border border-console-line text-console-accent">
                        {game.tag}
                      </span>
                      {done && (
                        <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold px-2 py-1 rounded-sm bg-success-bg text-success">
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          Cleared
                        </span>
                      )}
                    </div>

                    <div>
                      <h3 className="text-2xl font-bold text-console-text">
                        {game.name}
                      </h3>
                      <p className="text-sm text-console-muted mt-1">
                        {game.audience}
                      </p>
                    </div>

                    <ul className="space-y-2 text-sm text-console-text">
                      {game.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2">
                          <Check
                            className="w-4 h-4 text-console-accent shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Lazy-loaded 5-second mini-test */}
                    <div className="pt-1">
                      {gamesVisible ? (
                        game.id === "brainsweep" ? (
                          <LazyBrainSweepMini
                            onComplete={() => markComplete("brainsweep")}
                          />
                        ) : game.id === "tilecraft" ? (
                          <LazyTileCraftMini
                            onComplete={() => markComplete("tilecraft")}
                          />
                        ) : (
                          <LazyStackFourMini
                            onComplete={() => markComplete("stackfour")}
                          />
                        )
                      ) : (
                        <div className="rounded-md bg-console-bg border border-console-line p-4 min-h-[208px] flex items-center justify-center font-mono text-xs text-console-muted">
                          Scroll to load 5-second test
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-console-line space-y-3">
                    <div className="flex items-center justify-between gap-2 text-xs font-mono">
                      <span className="text-console-muted">Offer</span>
                      <Link
                        href={PARTNER_ANCHOR_BY_GAME[game.id]}
                        className="text-console-accent hover:underline font-semibold"
                      >
                        {game.offerLine}
                      </Link>
                    </div>

                    <a
                      href={game.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="kubo-key w-full inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-sm bg-console-text text-console-bg hover:bg-highlight-bg font-semibold text-sm"
                    >
                      <span>Play {game.name} live</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Free Pilot Block + Request a Demo Form */}
      <section className="py-16 sm:py-24 bg-bg">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Free Pilot Block */}
          <div className="lg:col-span-5 rounded-lg bg-surface border border-line p-6 sm:p-8 space-y-4">
            <span className="font-mono text-xs font-semibold text-muted">
              Free pilot
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-ink leading-tight">
              One free pilot with a blog or app
            </h2>
            <p className="text-base text-muted leading-relaxed">
              One free pilot with a blog or app; the results become a public
              case study.
            </p>
            <p className="text-sm text-muted leading-relaxed">
              No retention or engagement figures are claimed here yet because
              none are published from a live partner rollout. Your pilot is how
              we measure real numbers together.
            </p>
            <div className="pt-1">
              <Link
                href="/partners"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-hover underline underline-offset-4"
              >
                <span>Sponsor or partner</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Request a Demo Form */}
          <div className="lg:col-span-7 rounded-lg bg-surface border border-line p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-ink">Request a demo</h2>
            <p className="text-sm text-muted mt-1 mb-6">
              Tell me about your blog, newsletter, community, or app and what
              you want visitors to do.
            </p>

            {!result ? (
              <form onSubmit={handleDemoSubmit} noValidate className="space-y-4">
                <div>
                  <label
                    htmlFor="demo-site-type"
                    className="block text-sm font-semibold text-ink mb-1.5"
                  >
                    Site type
                  </label>
                  <input
                    id="demo-site-type"
                    name="siteType"
                    type="text"
                    required
                    placeholder="Blog, newsletter, brand app, or online community"
                    value={siteType}
                    onChange={(e) => setSiteType(e.target.value)}
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-sm bg-bg border border-line text-ink placeholder:text-muted text-sm sm:text-base"
                  />
                </div>

                <div>
                  <label
                    htmlFor="demo-goal"
                    className="block text-sm font-semibold text-ink mb-1.5"
                  >
                    Goal
                  </label>
                  <textarea
                    id="demo-goal"
                    name="goal"
                    rows={3}
                    required
                    placeholder="Daily returning readers, sponsor placements, or community tournament"
                    value={goal}
                    onChange={(e) => setGoal(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-sm bg-bg border border-line text-ink placeholder:text-muted text-sm sm:text-base resize-y"
                  />
                </div>

                <div>
                  <label
                    htmlFor="demo-contact"
                    className="block text-sm font-semibold text-ink mb-1.5"
                  >
                    Contact (email or WhatsApp)
                  </label>
                  <input
                    id="demo-contact"
                    name="contact"
                    type="text"
                    required
                    placeholder="you@domain.com or +234..."
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-sm bg-bg border border-line text-ink placeholder:text-muted text-sm sm:text-base"
                  />
                </div>

                {errorMsg && (
                  <p
                    role="alert"
                    className="text-sm font-medium text-danger bg-danger-bg border border-danger rounded-sm px-3.5 py-2.5"
                  >
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="kubo-key inline-flex items-center justify-center min-h-[48px] px-6 rounded-sm bg-accent hover:bg-accent-hover disabled:opacity-60 text-white font-semibold text-base min-w-[180px]"
                >
                  {submitting ? "Sending..." : "Request a demo"}
                </button>
              </form>
            ) : (
              <div className="space-y-4 rounded-md bg-success-bg border border-success p-5">
                <p className="text-sm sm:text-base font-semibold text-success">
                  {result.message}
                </p>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={result.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="kubo-key inline-flex items-center gap-2 min-h-[44px] px-4 rounded-sm bg-accent hover:bg-accent-hover text-white font-semibold text-sm"
                  >
                    <MessageSquare className="w-4 h-4" aria-hidden="true" />
                    <span>Open on WhatsApp</span>
                  </a>
                  <a
                    href={result.mailtoUrl}
                    className="kubo-key inline-flex items-center gap-2 min-h-[44px] px-4 rounded-sm bg-surface border border-line text-ink font-semibold text-sm"
                  >
                    <Mail className="w-4 h-4 text-muted" aria-hidden="true" />
                    <span>Open in email</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setResult(null)}
                    className="kubo-key min-h-[44px] px-3 text-sm font-medium text-ink underline"
                  >
                    Send another note
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
