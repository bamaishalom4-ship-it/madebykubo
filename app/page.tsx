"use client";

import React, { useState, useEffect, useCallback } from "react";
import {
  motion,
  AnimatePresence,
  MotionConfig,
  useScroll,
  useSpring,
} from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Download,
  Mail,
  MessageSquare,
  Menu,
  X,
  Check,
  Gamepad2,
} from "lucide-react";
import {
  WorkflowDiagnosticBoard,
  WORKFLOW_LEAKS,
} from "@/components/WorkflowDiagnosticBoard";
import { ArcadeSection, type ArcadeGameId } from "@/components/ArcadeSection";
import { AzeezaShowcase } from "@/components/AzeezaShowcase";

// WhatsApp number in international format for wa.me links (08133710146 -> 2348133710146)
const WHATSAPP_NUMBER = "2348133710146";

const NAV_ITEMS = [
  { id: "work", label: "Work" },
  { id: "arcade", label: "Arcade" },
  { id: "systems", label: "Systems" },
  { id: "about", label: "About" },
] as const;

const SERVICES = [
  {
    name: "AI Automation",
    whatItIs: "Automate repetitive tasks like replies, follow-ups, and reports.",
    outcome:
      "Your team stops copying and pasting routine messages and spends time serving clients.",
    result: "10–15 hrs saved per employee weekly",
  },
  {
    name: "Notion Systems",
    whatItIs: "Custom workspaces for clients, projects, and hiring.",
    outcome:
      "Every client file, task, and hiring pipeline lives in one organized dashboard your staff actually use.",
    result: "One source of truth, set up in 2 days",
  },
  {
    name: "Workflow Automation",
    whatItIs: "Connect your tools so work moves without manual handoffs.",
    outcome:
      "Enquiries, invoices, and team updates flow cleanly between apps without anyone dropping the ball.",
    result: "40% fewer manual steps",
  },
  {
    name: "Cybersecurity Consultation",
    whatItIs: "Audit of your website, accounts, and client data.",
    outcome:
      "See exactly where customer records are exposed and lock them down before a breach happens.",
    result: "Gaps found and fixed in a one-page report within 48 hours",
  },
];

const PROCESS_STEPS = [
  {
    step: 1,
    timeframe: "20 minutes",
    title: "Free 20-min check",
    detail:
      "We hop on a focused call to walk through one workflow in your business, spot 3 daily time-wasters, and flag 1 immediate security risk.",
    deliverable: "Live screen review with zero jargon and zero obligation.",
  },
  {
    step: 2,
    timeframe: "Within 48 hours",
    title: "One-page findings in 48 hours",
    detail:
      "You receive a plain-language one-page report showing what to fix first, what to automate, and the weekly hours your team will get back.",
    deliverable: "A single-page action sheet you can hand straight to your team.",
  },
  {
    step: 3,
    timeframe: "Days, not months",
    title: "Build and automate",
    detail:
      "I set up your custom Notion system, connect your daily tools, and lock down client data permissions without slowing down operations.",
    deliverable: "Working automation plus a short team walkthrough.",
  },
  {
    step: 4,
    timeframe: "Ongoing proof",
    title: "Measure the hours saved",
    detail:
      "We compare before-and-after timings so you see the exact hours returned to each employee every week.",
    deliverable: "Tracked weekly hours reclaimed and verified access controls.",
  },
];

const CASE_STUDIES = [
  {
    id: "kaftan-brand",
    category: "Workflow Automation",
    clientType: "Kaftan fashion brand",
    problem:
      "Customer data was scattered, reference pictures were unorganized, and customers never knew what stage the tailor was at with their order.",
    whatIBuilt:
      "An AI-automated WhatsApp system that serves the customer from enquiry to order, reference pictures, progress updates, delivery, and complaints, all in one chat.",
    primaryResult: "~10 hours saved per week",
    secondaryResult: "Customers always know their order status",
    note: "Approximate metric",
  },
  {
    id: "carpilot",
    category: "Idea Validation & Email Follow-up",
    clientType: "Startup (Carpilot)",
    problem:
      "The founders needed to test whether people wanted the product before spending time and money building it.",
    whatIBuilt:
      "A launch site that captured interest through a waitlist, plus an automated email system that follows up with everyone who signed up.",
    primaryResult: "44 sign-ups, 100% followed up automatically",
    secondaryResult: "Idea tested before full build",
    note: "Verified launch count",
  },
  {
    id: "idea-incubator",
    category: "Notion Template",
    clientType: "Solo builders",
    problem:
      "Too many ideas, and no quick way to filter them, so time goes into things that do not matter.",
    whatIBuilt:
      "“The Idea Incubator & Validation Lab”, a Notion system that scores and filters ideas fast so only the ones that matter get built.",
    primaryResult: "~5 hours saved per week",
    secondaryResult: "Ideas validated in minutes, not weeks",
    note: "Approximate metric",
  },
];

const CLIENT_NOTES = [
  {
    id: "note-fashion",
    quote:
      "Before working with Shalom, our customer orders and reference photos were lost in endless WhatsApp threads. Now every client gets automatic stage updates and we save hours every week.",
    author: "Operations Lead",
    context: "Bespoke fashion and retail brand, Abuja",
    metric: "~10 hrs/week saved on client updates",
  },
  {
    id: "note-carpilot",
    quote:
      "Shalom helped us test our startup idea with a clean waitlist and automated follow-up system before writing heavy backend code. Every single lead was followed up automatically.",
    author: "Co-Founder",
    context: "Carpilot startup team",
    metric: "44 sign-ups, 100% automated follow-up",
  },
  {
    id: "note-service",
    quote:
      "What stood out was how simple and security-conscious the entire setup was. No confusing tech talk, just a clean Notion workspace and a 48-hour report that locked down our client files.",
    author: "Managing Director",
    context: "Service business owner",
    metric: "Set up in 2 days, client data secured",
  },
];

const SOCIAL_PROFILES = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/bamai-shalom-b13604132",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/madebykubo",
  },
  {
    name: "Notion",
    href: "https://www.notion.com/@madebykubo",
  },
  {
    name: "YouTube",
    href: "https://youtube.com/@madebykubo",
  },
];

export default function PortfolioPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState<string>("work");
  const [activeStepIdx, setActiveStepIdx] = useState<number>(0);

  // Gamified Studio Pass state
  const [clearedLeakIds, setClearedLeakIds] = useState<string[]>([]);
  const [completedGames, setCompletedGames] = useState<ArcadeGameId[]>([]);
  const [exploredAzeeza, setExploredAzeeza] = useState<boolean>(false);

  // Subtle GPU-only top scroll progress bar
  const { scrollYProgress } = useScroll();
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  // Wayfinding: track visible section for aria-current
  useEffect(() => {
    const ids = ["work", "arcade", "systems", "about", "free-check"];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveNav(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.35] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleToggleLeak = useCallback((id: string) => {
    setClearedLeakIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }, []);

  const handleGameComplete = useCallback((game: ArcadeGameId) => {
    setCompletedGames((prev) =>
      prev.includes(game) ? prev : [...prev, game]
    );
  }, []);

  const scrollToSection = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetId: string
  ) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    if (targetId === "#") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const element = document.querySelector(targetId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // Studio Pass computation (5 interactive stamps across the page)
  const hasDiagnosticStamp = clearedLeakIds.length >= 1;
  const totalStamps =
    (hasDiagnosticStamp ? 1 : 0) +
    completedGames.length +
    (exploredAzeeza ? 1 : 0);
  const maxStamps = 5;

  const flaggedHours = WORKFLOW_LEAKS.reduce(
    (sum, item) => (clearedLeakIds.includes(item.id) ? sum + item.hours : sum),
    0
  );
  const flaggedLabels = WORKFLOW_LEAKS.filter((item) =>
    clearedLeakIds.includes(item.id)
  ).map((item) => item.label);

  // Dynamic WhatsApp & Email links carrying the visitor's real diagnostic selections
  const whatsappMessage =
    flaggedLabels.length > 0
      ? `Hi Shalom, I visited Made by Kubo and would like to book a Free 20-Minute Workflow & Security Check. Bottlenecks I flagged: ${flaggedLabels.join(
          ", "
        )} (est. ${flaggedHours} hrs/week).`
      : "Hi Shalom, I visited Made by Kubo and would like to book a Free 20-Minute Workflow & Security Check.";

  const quickWhatsAppUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  const directEmailBody =
    flaggedLabels.length > 0
      ? `Hi Shalom,\n\nI would like to book a Free 20-Minute Workflow & Security Check.\n\nName:\nBusiness:\nBottlenecks flagged on your site: ${flaggedLabels.join(
          ", "
        )} (approx. ${flaggedHours} hrs/week)\n\nLooking forward to speaking with you.`
      : "Hi Shalom,\n\nI would like to book a Free 20-Minute Workflow & Security Check.\n\nName:\nBusiness:\nBiggest repetitive task we want to automate:\n\nLooking forward to speaking with you.";

  const directEmailUrl = `mailto:madebykubo@gmail.com?subject=${encodeURIComponent(
    "Free 20-Min Workflow & Security Check"
  )}&body=${encodeURIComponent(directEmailBody)}`;

  const currentStep = PROCESS_STEPS[activeStepIdx];

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-bg text-ink">
        {/* =========================================================
            STICKY HEADER WITH LIVE SCROLL HAIRLINE & STUDIO PASS
           ========================================================= */}
        <header className="sticky top-0 z-40 bg-surface border-b border-line">
          {/* Smooth scroll indicator (GPU scaleX only) */}
          <motion.div
            aria-hidden="true"
            style={{ scaleX: smoothScroll }}
            className="h-[2px] w-full bg-accent origin-left"
          />

          <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 sm:h-[72px] flex items-center justify-between gap-3">
            {/* Brand Lockup */}
            <a
              href="#"
              onClick={(e) => scrollToSection(e, "#")}
              className="kubo-key flex items-center gap-2.5 shrink-0 min-h-[44px]"
              aria-label="Made by Kubo home"
            >
              <img
                src="/made-by-kubo-logo.jpg"
                alt="Made by Kubo logo"
                width={38}
                height={38}
                className="w-9 h-9 rounded-full object-cover border border-line"
              />
              <div className="flex flex-col">
                <span className="font-bold text-sm sm:text-base tracking-tight text-ink leading-none">
                  Made by Kubo
                </span>
                <span className="text-xs text-muted mt-0.5">
                  Shalom Bamai, Abuja
                </span>
              </div>
            </a>

            {/* Primary Navigation */}
            <nav
              aria-label="Primary"
              className="hidden md:flex items-center gap-1"
            >
              {NAV_ITEMS.map((item) => {
                const isCurrent = activeNav === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => scrollToSection(e, `#${item.id}`)}
                    aria-current={isCurrent ? "location" : undefined}
                    className={`kubo-key min-h-[44px] px-3.5 inline-flex items-center rounded-sm text-sm font-medium ${
                      isCurrent
                        ? "bg-recessed text-ink font-semibold"
                        : "text-muted hover:text-ink hover:bg-bg"
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>

            {/* Right Controls: Studio Pass + Download CV + Primary "Book a Check" */}
            <div className="flex items-center gap-2">
              <a
                href="#free-check"
                onClick={(e) => scrollToSection(e, "#free-check")}
                title="Interactive Studio Pass progress"
                className="kubo-key hidden lg:inline-flex items-center gap-1.5 min-h-[44px] px-3 rounded-sm bg-bg border border-line hover:border-line-strong font-mono text-xs font-medium text-ink tabular-nums"
              >
                <Gamepad2 className="w-3.5 h-3.5 text-muted" aria-hidden="true" />
                <span>
                  Pass {totalStamps}/{maxStamps}
                </span>
              </a>

              <a
                href="/Bamai-Shalom-Yakubu-CV.pdf"
                download="Bamai-Shalom-Yakubu-CV.pdf"
                className="kubo-key hidden sm:inline-flex items-center gap-1.5 min-h-[44px] px-3.5 rounded-sm bg-surface border border-line hover:border-line-strong text-ink font-medium text-sm"
              >
                <Download className="w-4 h-4 text-muted" aria-hidden="true" />
                <span>Download CV</span>
              </a>

              <a
                href="#free-check"
                onClick={(e) => scrollToSection(e, "#free-check")}
                className="kubo-key inline-flex items-center gap-1.5 min-h-[44px] px-3.5 sm:px-4 rounded-sm bg-accent hover:bg-accent-hover text-white font-semibold text-sm shrink-0"
              >
                <span>Book a Check</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              {/* Mobile Menu Button (44x44 min) */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="kubo-key md:hidden inline-flex items-center justify-center w-11 h-11 rounded-sm bg-surface border border-line text-ink hover:border-line-strong"
                aria-expanded={mobileMenuOpen}
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? (
                  <X className="w-5 h-5" aria-hidden="true" />
                ) : (
                  <Menu className="w-5 h-5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Drawer */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2, ease: [0.2, 0.8, 0.2, 1] }}
                className="md:hidden border-t border-line bg-surface overflow-hidden"
              >
                <div className="px-4 py-4 flex flex-col gap-1.5">
                  {NAV_ITEMS.map((item) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={(e) => scrollToSection(e, `#${item.id}`)}
                      aria-current={activeNav === item.id ? "location" : undefined}
                      className="min-h-[44px] px-3 flex items-center justify-between rounded-sm text-base font-medium text-ink hover:bg-bg"
                    >
                      <span>{item.label}</span>
                      <ArrowRight className="w-4 h-4 text-muted" aria-hidden="true" />
                    </a>
                  ))}
                  <div className="pt-2 flex flex-col gap-2">
                    <a
                      href="/Bamai-Shalom-Yakubu-CV.pdf"
                      download="Bamai-Shalom-Yakubu-CV.pdf"
                      onClick={() => setMobileMenuOpen(false)}
                      className="min-h-[44px] px-4 rounded-sm bg-bg border border-line text-ink font-semibold text-sm inline-flex items-center justify-center gap-2"
                    >
                      <Download className="w-4 h-4" aria-hidden="true" />
                      <span>Download CV (PDF)</span>
                    </a>
                    <div className="font-mono text-xs text-muted text-center py-1 tabular-nums">
                      Studio Pass: {totalStamps} of {maxStamps} interactive checks cleared
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </header>

        <main>
          {/* =========================================================
              1. HERO & LIVE WORKFLOW DIAGNOSTIC BOARD
             ========================================================= */}
          <section className="py-12 sm:py-20 lg:py-24 bg-bg">
            <div className="max-w-6xl mx-auto px-4 sm:px-6">
              <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                {/* Left Column: Clear 5-Second Pitch */}
                <div className="lg:col-span-6 space-y-6 lg:pt-2">
                  <h1 className="text-4xl sm:text-5xl lg:text-[3.35rem] font-extrabold tracking-[-0.03em] text-ink leading-[1.04]">
                    I help businesses{" "}
                    <span className="kubo-mark">streamline their operations.</span>
                  </h1>

                  <p className="text-lg sm:text-[1.15rem] text-muted leading-relaxed max-w-[56ch]">
                    I look at the boring, repetitive tasks your team does every
                    day and automate them using AI and custom Notion systems,
                    while keeping your client data secure.
                  </p>

                  {/* Grounded Outcome Figure — clean ledger strip, no neon glow */}
                  <div className="rounded-md bg-surface border border-line p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <div className="font-mono text-2xl sm:text-3xl font-bold text-ink tracking-tight tabular-nums">
                        10–15 hrs saved
                      </div>
                      <p className="text-sm text-muted mt-0.5">
                        Per employee, per week across automated operations
                      </p>
                    </div>
                    <div className="font-mono text-xs text-muted sm:text-right">
                      Abuja, Nigeria
                      <br />
                      B.Tech Cybersecurity
                    </div>
                  </div>

                  {/* Primary & Secondary Actions */}
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                    <a
                      href="#free-check"
                      onClick={(e) => scrollToSection(e, "#free-check")}
                      className="kubo-key inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-sm bg-accent hover:bg-accent-hover text-white font-semibold text-base"
                    >
                      <span>Book a Free 20-min Check</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </a>

                    <a
                      href="#arcade"
                      onClick={(e) => scrollToSection(e, "#arcade")}
                      className="kubo-key inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-sm bg-surface hover:bg-recessed border border-line text-ink font-semibold text-base"
                    >
                      <Gamepad2 className="w-4 h-4 text-muted" aria-hidden="true" />
                      <span>Try the 3 Kubo games</span>
                    </a>
                  </div>

                  <p className="text-sm text-muted max-w-[54ch]">
                    Plain language, security-first builds, and a one-page
                    findings sheet delivered within 48 hours of our call.
                  </p>
                </div>

                {/* Right Column: Gamified Workflow Leak Diagnostic Board */}
                <div className="lg:col-span-6">
                  <WorkflowDiagnosticBoard
                    clearedIds={clearedLeakIds}
                    onToggleLeak={handleToggleLeak}
                    onReset={() => setClearedLeakIds([])}
                    whatsappHref={quickWhatsAppUrl}
                  />
                </div>
              </div>
            </div>
          </section>

          {/* =========================================================
              2. SELECTED WORK — AZEEZA LAWAL PORTFOLIO + CLIENT SYSTEMS
             ========================================================= */}
          <section id="work" className="py-20 sm:py-28 bg-surface">
            <div className="max-w-6xl mx-auto px-4 sm:px-6">
              <div className="max-w-2xl mb-12">
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink leading-tight">
                  Selected work: client websites and operational systems.
                </h2>
                <p className="mt-3 text-base sm:text-lg text-muted max-w-[60ch] leading-relaxed">
                  From custom web portfolios to WhatsApp order automation and
                  Notion validation tools, every project solves one concrete
                  problem with measurable results.
                </p>
              </div>

              {/* Featured Web Design Work: Azeeza Muhammad Lawal */}
              <AzeezaShowcase onExplore={() => setExploredAzeeza(true)} />

              {/* Operations Case Studies — Asymmetric Rhythm (2-up + full-width bottom card) */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {CASE_STUDIES.map((study, index) => {
                  const isWide = index === 2;
                  return (
                    <article
                      key={study.id}
                      className={`rounded-lg bg-bg border border-line p-6 sm:p-7 flex flex-col justify-between gap-6 ${
                        isWide ? "lg:col-span-12" : "lg:col-span-6"
                      }`}
                    >
                      <div
                        className={
                          isWide
                            ? "grid lg:grid-cols-12 gap-6 items-start"
                            : "space-y-4"
                        }
                      >
                        <div className={isWide ? "lg:col-span-7 space-y-4" : "space-y-4"}>
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <h3 className="text-xl sm:text-2xl font-bold text-ink">
                              {study.clientType}
                            </h3>
                            <span className="font-mono text-xs text-muted">
                              {study.category}
                            </span>
                          </div>

                          <dl className="space-y-3 text-sm sm:text-base">
                            <div>
                              <dt className="font-mono text-xs font-semibold text-muted">
                                Problem
                              </dt>
                              <dd className="text-ink mt-1 leading-relaxed">
                                {study.problem}
                              </dd>
                            </div>
                            <div>
                              <dt className="font-mono text-xs font-semibold text-muted">
                                What I built
                              </dt>
                              <dd className="text-muted mt-1 leading-relaxed">
                                {study.whatIBuilt}
                              </dd>
                            </div>
                          </dl>
                        </div>

                        {/* Bold Result Block */}
                        <div
                          className={`rounded-md bg-surface border border-line p-4 sm:p-5 ${
                            isWide ? "lg:col-span-5" : ""
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 mb-1.5">
                            <span className="font-mono text-xs font-semibold text-muted">
                              Result
                            </span>
                            <span className="font-mono text-xs text-muted">
                              {study.note}
                            </span>
                          </div>
                          <div className="text-xl sm:text-2xl font-extrabold text-ink tracking-tight leading-snug tabular-nums">
                            {study.primaryResult}
                          </div>
                          <p className="text-sm font-medium text-muted mt-1">
                            {study.secondaryResult}
                          </p>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </section>

          {/* =========================================================
              3. THE KUBO ARCADE — BRAINSWEEP, TILECRAFT, STACK FOUR
             ========================================================= */}
          <ArcadeSection
            completedGames={completedGames}
            onGameComplete={handleGameComplete}
          />

          {/* =========================================================
              4. SERVICES LEDGER & INTERACTIVE 4-STEP PROCESS
             ========================================================= */}
          <section id="systems" className="py-20 sm:py-28 bg-bg">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-20">
              {/* Services Ledger (table-like structure where hairlines do a real job) */}
              <div>
                <div className="max-w-2xl mb-10">
                  <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink leading-tight">
                    Four ways I save your team time and protect client data.
                  </h2>
                  <p className="mt-3 text-base sm:text-lg text-muted max-w-[58ch] leading-relaxed">
                    Every service has one clear scope, a plain outcome for your
                    staff, and a timeframe or number you can check.
                  </p>
                </div>

                <div className="rounded-lg bg-surface border border-line overflow-hidden">
                  <div className="divide-y divide-line">
                    {SERVICES.map((service) => (
                      <div
                        key={service.name}
                        className="p-5 sm:p-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start"
                      >
                        <div className="lg:col-span-3">
                          <h3 className="text-lg font-bold text-ink">
                            {service.name}
                          </h3>
                        </div>

                        <div className="lg:col-span-5 space-y-1.5">
                          <p className="text-base font-medium text-ink leading-snug">
                            {service.whatItIs}
                          </p>
                          <p className="text-sm text-muted leading-relaxed">
                            {service.outcome}
                          </p>
                        </div>

                        <div className="lg:col-span-4 lg:text-right flex flex-col lg:items-end justify-between gap-2">
                          <span className="font-mono text-sm font-semibold text-ink tabular-nums">
                            {service.result}
                          </span>
                          <a
                            href="#free-check"
                            onClick={(e) => scrollToSection(e, "#free-check")}
                            className="kubo-key inline-flex items-center gap-1 min-h-[44px] text-sm font-semibold text-accent hover:text-accent-hover"
                          >
                            <span>Ask about this</span>
                            <ArrowRight className="w-4 h-4" aria-hidden="true" />
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* How It Works — Real 4-step sequence with interactive selector */}
              <div id="how-it-works">
                <div className="max-w-2xl mb-10">
                  <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink leading-tight">
                    How a project runs from first call to measured results.
                  </h2>
                  <p className="mt-3 text-base sm:text-lg text-muted max-w-[58ch] leading-relaxed">
                    Select any step to see what happens and what you receive.
                  </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  {/* Step Selector List */}
                  <div
                    role="tablist"
                    aria-label="Four project steps"
                    className="lg:col-span-5 flex flex-col gap-2"
                  >
                    {PROCESS_STEPS.map((item, idx) => {
                      const active = activeStepIdx === idx;
                      return (
                        <button
                          key={item.step}
                          role="tab"
                          type="button"
                          aria-selected={active}
                          onClick={() => setActiveStepIdx(idx)}
                          className={`kubo-key relative text-left min-h-[56px] px-4 py-3.5 rounded-md border flex items-center justify-between gap-3 ${
                            active
                              ? "border-console-bg text-white"
                              : "bg-surface border-line text-ink hover:border-line-strong"
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="process-step-bg"
                              transition={{
                                duration: 0.22,
                                ease: [0.2, 0.8, 0.2, 1],
                              }}
                              className="absolute inset-0 rounded-md bg-console-bg"
                            />
                          )}
                          <span className="relative z-10 flex items-center gap-3">
                            <span
                              className={`font-mono text-sm font-semibold w-6 tabular-nums ${
                                active ? "text-console-accent" : "text-muted"
                              }`}
                            >
                              {item.step}.
                            </span>
                            <span className="font-semibold text-base">
                              {item.title}
                            </span>
                          </span>
                          <span
                            className={`relative z-10 font-mono text-xs shrink-0 ${
                              active ? "text-console-muted" : "text-muted"
                            }`}
                          >
                            {item.timeframe}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Step Detail Panel */}
                  <div className="lg:col-span-7 rounded-lg bg-surface border border-line p-6 sm:p-8 min-h-[250px] flex flex-col justify-between">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={currentStep.step}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.2, ease: [0.2, 0.8, 0.2, 1] }}
                        className="space-y-4"
                      >
                        <div className="flex items-center justify-between gap-4">
                          <span className="font-mono text-sm font-semibold text-muted tabular-nums">
                            Step {currentStep.step} of 4
                          </span>
                          <span className="font-mono text-xs font-medium px-2.5 py-1 rounded-sm bg-recessed text-ink">
                            {currentStep.timeframe}
                          </span>
                        </div>

                        <h3 className="text-2xl sm:text-3xl font-bold text-ink">
                          {currentStep.title}
                        </h3>

                        <p className="text-base sm:text-lg text-muted leading-relaxed max-w-[58ch]">
                          {currentStep.detail}
                        </p>

                        <div className="pt-4 border-t border-line flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                          <span className="font-mono text-xs text-muted">
                            What you get at this stage
                          </span>
                          <span className="text-sm font-semibold text-ink">
                            {currentStep.deliverable}
                          </span>
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* =========================================================
              5. ABOUT SHALOM & TYPOGRAPHIC CLIENT NOTES
             ========================================================= */}
          <section id="about" className="py-20 sm:py-28 bg-surface">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-20">
              <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                {/* Portrait with explicit width & height and flat treatment */}
                <figure className="lg:col-span-5 max-w-sm lg:max-w-none">
                  <div className="rounded-lg overflow-hidden border border-line bg-recessed">
                    <img
                      src="/shalom-bamai.png"
                      alt="Shalom Bamai, founder of Made by Kubo in Abuja, Nigeria"
                      width={480}
                      height={580}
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

                {/* First-Person Story & Principles */}
                <div className="lg:col-span-7 space-y-6">
                  <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink leading-tight">
                    I’m a Cybersecurity B.Tech graduate who became a builder.
                  </h2>

                  <div className="space-y-4 text-base sm:text-lg text-muted leading-relaxed max-w-[60ch]">
                    <p>
                      Hi, I’m <strong className="text-ink">Shalom Bamai</strong>,
                      founder of <strong className="text-ink">Made by Kubo</strong>{" "}
                      in Abuja, Nigeria.
                    </p>
                    <p>
                      My security training is why I treat client data as a
                      priority in every automation I build, and I bring the same
                      discipline to web design, software engineering, and
                      browser games. Too many teams glue tools together without
                      checking who can open customer files, or pay for software
                      nobody knows how to run.
                    </p>
                    <p>
                      I build calm, reliable systems that take repetitive work
                      off your team’s plate while keeping your records locked
                      down.
                    </p>
                  </div>

                  {/* Three Principles — clean type grid, no icon card boilerplate */}
                  <dl className="grid sm:grid-cols-3 gap-6 pt-4 border-t border-line">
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
                        Every project is tied to hours saved, steps removed, or
                        security gaps closed.
                      </dd>
                    </div>
                  </dl>

                  {/* CV Download Action */}
                  <div className="pt-2 flex flex-wrap items-center gap-4">
                    <a
                      href="/Bamai-Shalom-Yakubu-CV.pdf"
                      download="Bamai-Shalom-Yakubu-CV.pdf"
                      className="kubo-key inline-flex items-center gap-2 min-h-[48px] px-5 rounded-sm bg-console-bg hover:bg-console-surface text-console-text font-semibold text-sm sm:text-base"
                    >
                      <Download className="w-4 h-4" aria-hidden="true" />
                      <span>Download my CV (PDF)</span>
                    </a>
                    <span className="text-sm text-muted">
                      Full background, security internships, and certifications.
                    </span>
                  </div>
                </div>
              </div>

              {/* Typographic Client Notes (NO carousel, NO thick side borders) */}
              <div className="pt-12 border-t border-line">
                <h3 className="text-2xl font-bold text-ink mb-8">
                  Notes from teams and founders
                </h3>
                <div className="grid md:grid-cols-3 gap-8">
                  {CLIENT_NOTES.map((note) => (
                    <figure
                      key={note.id}
                      className="flex flex-col justify-between gap-5"
                    >
                      <blockquote className="text-base text-ink leading-relaxed">
                        <span
                          aria-hidden="true"
                          className="font-mono text-2xl leading-none text-muted block mb-1"
                        >
                          “
                        </span>
                        {note.quote}”
                      </blockquote>
                      <figcaption className="pt-4 border-t border-line space-y-1">
                        <div className="font-semibold text-sm text-ink">
                          {note.author}
                        </div>
                        <div className="text-xs text-muted">{note.context}</div>
                        <div className="font-mono text-xs text-ink pt-1 tabular-nums">
                          {note.metric}
                        </div>
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* =========================================================
              6. FREE WORKFLOW & SECURITY CHECK + STUDIO PASS SUMMARY
             ========================================================= */}
          <section id="free-check" className="py-20 sm:py-28 bg-recessed">
            <div className="max-w-6xl mx-auto px-4 sm:px-6">
              <div className="rounded-lg bg-surface border border-line p-6 sm:p-10 lg:p-12">
                <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                  {/* Left: Offer Breakdown & Studio Pass Readout */}
                  <div className="lg:col-span-6 space-y-6">
                    <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-ink leading-tight">
                      Free Workflow &amp; Security Check
                    </h2>
                    <p className="text-base sm:text-lg text-muted leading-relaxed max-w-[54ch]">
                      Spend 20 minutes walking me through one workflow. Within
                      48 hours I send a plain-language one-page sheet you can
                      act on right away.
                    </p>

                    {/* 3 Concrete Takeaways */}
                    <dl className="divide-y divide-line border-y border-line">
                      <div className="py-4 flex items-baseline gap-4">
                        <dt className="font-mono text-2xl font-bold text-ink w-8 shrink-0 tabular-nums">
                          3
                        </dt>
                        <dd>
                          <div className="font-bold text-base text-ink">
                            Time-wasters identified
                          </div>
                          <p className="text-sm text-muted mt-0.5">
                            The exact repetitive tasks draining your team’s
                            hours every week.
                          </p>
                        </dd>
                      </div>
                      <div className="py-4 flex items-baseline gap-4">
                        <dt className="font-mono text-2xl font-bold text-ink w-8 shrink-0 tabular-nums">
                          1
                        </dt>
                        <dd>
                          <div className="font-bold text-base text-ink">
                            Security risk uncovered
                          </div>
                          <p className="text-sm text-muted mt-0.5">
                            Where client data, shared links, or accounts are
                            currently exposed.
                          </p>
                        </dd>
                      </div>
                      <div className="py-4 flex items-baseline gap-4">
                        <dt className="font-mono text-2xl font-bold text-ink w-8 shrink-0 tabular-nums">
                          1
                        </dt>
                        <dd>
                          <div className="font-bold text-base text-ink">
                            Quick fix you can apply this week
                          </div>
                          <p className="text-sm text-muted mt-0.5">
                            A direct action step to save time and tighten
                            security immediately.
                          </p>
                        </dd>
                      </div>
                    </dl>

                    {/* Live Studio Pass Stamp Summary */}
                    <div className="rounded-md bg-bg border border-line p-4 space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-sm text-ink">
                          Your Studio Pass
                        </span>
                        <span className="font-mono text-xs font-semibold text-ink tabular-nums">
                          {totalStamps} / {maxStamps} cleared
                        </span>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs font-mono">
                        {[
                          {
                            label: "Workflow check",
                            done: hasDiagnosticStamp,
                          },
                          {
                            label: "Azeeza doors",
                            done: exploredAzeeza,
                          },
                          {
                            label: "BrainSweep",
                            done: completedGames.includes("brainsweep"),
                          },
                          {
                            label: "TileCraft",
                            done: completedGames.includes("tilecraft"),
                          },
                          {
                            label: "Stack Four",
                            done: completedGames.includes("stackfour"),
                          },
                        ].map((stamp) => (
                          <div
                            key={stamp.label}
                            className={`px-2.5 py-1.5 rounded-sm border flex items-center gap-1.5 ${
                              stamp.done
                                ? "bg-success-bg border-success text-success font-semibold"
                                : "bg-surface border-line text-muted"
                            }`}
                          >
                            {stamp.done ? (
                              <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            ) : (
                              <span
                                aria-hidden="true"
                                className="w-2.5 h-2.5 rounded-full border border-line-strong shrink-0"
                              />
                            )}
                            <span className="truncate">{stamp.label}</span>
                          </div>
                        ))}
                      </div>

                      {flaggedLabels.length > 0 && (
                        <p className="text-xs text-muted">
                          Your WhatsApp and email buttons are pre-filled with
                          the {flaggedLabels.length} workflow{" "}
                          {flaggedLabels.length === 1
                            ? "bottleneck"
                            : "bottlenecks"}{" "}
                          you flagged (~{flaggedHours} hrs/wk).
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Right: Direct 1-Step Booking (WhatsApp, Email & Socials) */}
                  <div className="lg:col-span-6 rounded-md bg-bg border border-line p-6 sm:p-8 space-y-6">
                    <div>
                      <h3 className="text-2xl font-bold text-ink">
                        How to book your free check
                      </h3>
                      <p className="text-base text-muted mt-2 leading-relaxed">
                        No long forms. Send me a message on{" "}
                        <strong className="text-ink">WhatsApp</strong> or{" "}
                        <strong className="text-ink">email</strong> with your
                        business name and the biggest repetitive task you want
                        fixed, and we will pick a 20-minute slot.
                      </p>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-3">
                      <a
                        href={quickWhatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="kubo-key inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-sm bg-accent hover:bg-accent-hover text-white font-semibold text-base"
                      >
                        <MessageSquare className="w-4 h-4" aria-hidden="true" />
                        <span>Chat on WhatsApp</span>
                      </a>

                      <a
                        href={directEmailUrl}
                        className="kubo-key inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-sm bg-surface hover:bg-recessed border border-line text-ink font-semibold text-base"
                      >
                        <Mail className="w-4 h-4 text-muted" aria-hidden="true" />
                        <span>Send an email</span>
                      </a>
                    </div>

                    {/* Direct Contact Ledger */}
                    <dl className="rounded-sm bg-surface border border-line divide-y divide-line text-sm">
                      <div className="px-4 py-3 flex items-center justify-between gap-3">
                        <dt className="text-muted">WhatsApp</dt>
                        <dd>
                          <a
                            href={quickWhatsAppUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-mono font-semibold text-ink hover:text-accent tabular-nums"
                          >
                            0813 371 0146
                          </a>
                        </dd>
                      </div>
                      <div className="px-4 py-3 flex items-center justify-between gap-3">
                        <dt className="text-muted">Email</dt>
                        <dd>
                          <a
                            href="mailto:madebykubo@gmail.com"
                            className="font-mono font-semibold text-ink hover:text-accent"
                          >
                            madebykubo@gmail.com
                          </a>
                        </dd>
                      </div>
                    </dl>

                    {/* Social Profiles */}
                    <div className="pt-4 border-t border-line space-y-3">
                      <p className="text-sm text-muted">
                        Prefer social media? Reach out directly on any of my
                        profiles:
                      </p>
                      <div className="grid grid-cols-2 gap-2.5">
                        {SOCIAL_PROFILES.map((profile) => (
                          <a
                            key={profile.name}
                            href={profile.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="kubo-key min-h-[44px] px-4 rounded-sm bg-surface border border-line hover:border-line-strong text-sm font-medium text-ink inline-flex items-center justify-between"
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
              </div>
            </div>
          </section>
        </main>

        {/* =========================================================
            7. FOOTER — CRAFTED TO MATCH THE CONSOLE HARDWARE TONE
           ========================================================= */}
        <footer className="console-zone bg-console-bg text-console-text py-14 sm:py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-console-line">
              <div className="md:col-span-5 space-y-3">
                <div className="flex items-center gap-3">
                  <img
                    src="/made-by-kubo-logo.jpg"
                    alt="Made by Kubo logo"
                    width={40}
                    height={40}
                    className="w-10 h-10 rounded-full object-cover border border-console-line"
                  />
                  <span className="font-bold text-xl text-console-text">
                    Made by Kubo
                  </span>
                </div>
                <p className="text-sm text-console-muted max-w-[42ch] leading-relaxed">
                  Shalom Bamai, creative technologist in Abuja, Nigeria.
                  Workflow automation, Notion systems, cybersecurity checks,
                  client websites, and browser games.
                </p>
              </div>

              {/* Games & Work Quick Links */}
              <div className="md:col-span-3 space-y-2.5">
                <h2 className="font-mono text-xs font-semibold text-console-muted">
                  Shipped work
                </h2>
                <ul className="space-y-2 text-sm">
                  <li>
                    <a
                      href="https://azeezalawal.vercel.app/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-console-text hover:text-console-accent inline-flex items-center gap-1"
                    >
                      <span>Azeeza Lawal Portfolio</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://brainsweep.madebykubo.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-console-text hover:text-console-accent inline-flex items-center gap-1"
                    >
                      <span>BrainSweep</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://tilecraft.madebykubo.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-console-text hover:text-console-accent inline-flex items-center gap-1"
                    >
                      <span>TileCraft</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://stackfour.madebykubo.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-console-text hover:text-console-accent inline-flex items-center gap-1"
                    >
                      <span>Stack Four</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </li>
                </ul>
              </div>

              {/* Profiles & Contact */}
              <div className="md:col-span-4 space-y-2.5">
                <h2 className="font-mono text-xs font-semibold text-console-muted">
                  Connect
                </h2>
                <div className="flex flex-wrap gap-2">
                  {SOCIAL_PROFILES.map((profile) => (
                    <a
                      key={profile.name}
                      href={profile.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="kubo-key min-h-[44px] px-3.5 rounded-sm bg-console-surface border border-console-line hover:border-console-accent text-sm text-console-text inline-flex items-center gap-1.5"
                    >
                      <span>{profile.name}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  ))}
                  <a
                    href="mailto:madebykubo@gmail.com"
                    className="kubo-key min-h-[44px] px-3.5 rounded-sm bg-console-surface border border-console-line hover:border-console-accent text-sm font-mono text-console-text inline-flex items-center gap-1.5"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    <span>madebykubo@gmail.com</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Bottom Row + Business Card QR Quick Downloads */}
            <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 text-xs text-console-muted">
              <div>
                © {new Date().getFullYear()} Made by Kubo, Abuja, Nigeria.
              </div>

              <div className="flex items-center gap-3 p-2.5 rounded-md bg-console-surface border border-console-line">
                <img
                  src="/madebykubo-qr-print.png"
                  alt="QR code for madebykubo.vercel.app"
                  width={48}
                  height={48}
                  className="w-12 h-12 rounded-sm block bg-white"
                />
                <div className="pr-1">
                  <div className="text-console-text font-semibold text-xs">
                    Business Card QR
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5 mt-1">
                    <a
                      href="/madebykubo-qr-dark.png"
                      download="madebykubo-qr-dark.png"
                      className="text-console-accent hover:underline"
                    >
                      Dark PNG
                    </a>
                    <a
                      href="/madebykubo-qr-print.png"
                      download="madebykubo-qr-print.png"
                      className="text-console-accent hover:underline"
                    >
                      Print PNG
                    </a>
                    <a
                      href="/madebykubo-qr.svg"
                      download="madebykubo-qr.svg"
                      className="text-console-accent hover:underline"
                    >
                      Vector SVG
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </footer>

        {/* =========================================================
            FLOATING WHATSAPP BUTTON (FLAT, CRISP, 48PX TAP TARGET)
           ========================================================= */}
        <a
          href={quickWhatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Shalom on WhatsApp"
          className="kubo-key fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 min-h-[48px] px-4 rounded-full bg-accent hover:bg-accent-hover text-white font-semibold text-sm border border-surface"
        >
          <MessageSquare className="w-4 h-4" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      </div>
    </MotionConfig>
  );
}
