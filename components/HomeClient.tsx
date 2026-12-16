"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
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
  ShieldCheck,
} from "lucide-react";
import {
  PRIMARY_BOOKING_URL,
  WHATSAPP_URL,
  CONTACT_EMAIL,
  WHATSAPP_DISPLAY,
  CV_PATH,
  SOCIAL_PROFILES,
  PACKAGES,
  CASE_STUDIES,
  CREDENTIALS,
  PROCESS_STEPS,
  SERVICE_PAGE_LINKS,
  ARCADE_GAMES,
  buildWhatsAppUrl,
  buildEmailUrl,
} from "@/lib/site";
import {
  WorkflowDiagnosticBoard,
  WORKFLOW_LEAKS,
} from "@/components/WorkflowDiagnosticBoard";
import { AzeezaShowcase } from "@/components/AzeezaShowcase";
import { ArcadeSection } from "@/components/ArcadeSection";

const NAV_ITEMS = [
  { id: "work", label: "Work" },
  { id: "packages", label: "Packages" },
  { id: "process", label: "Process" },
  { id: "about", label: "About" },
  { id: "free-check", label: "Contact" },
  { id: "arcade", label: "Arcade" },
] as const;

export function HomeClient() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState<string>("work");
  const [activeStepIdx, setActiveStepIdx] = useState<number>(0);

  // Studio Pass state (reflects real interactive items on the page)
  const [clearedLeakIds, setClearedLeakIds] = useState<string[]>([]);
  const [exploredAzeeza, setExploredAzeeza] = useState<boolean>(false);
  const [exploredProcess, setExploredProcess] = useState<boolean>(false);

  const { scrollYProgress } = useScroll();
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const ids = ["work", "packages", "process", "about", "free-check", "arcade"];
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

  const hasDiagnosticStamp = clearedLeakIds.length >= 1;
  const totalStamps =
    (hasDiagnosticStamp ? 1 : 0) +
    (exploredAzeeza ? 1 : 0) +
    (exploredProcess ? 1 : 0);
  const maxStamps = 3;

  const flaggedLabels = WORKFLOW_LEAKS.filter((item) =>
    clearedLeakIds.includes(item.id)
  ).map((item) => item.label);

  const dynamicWhatsAppUrl = buildWhatsAppUrl(flaggedLabels);
  const dynamicEmailUrl = buildEmailUrl(flaggedLabels);

  const currentStep = PROCESS_STEPS[activeStepIdx];

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-bg text-ink">
        {/* =========================================================
            STICKY HEADER
           ========================================================= */}
        <header className="sticky top-0 z-40 bg-surface border-b border-line">
          <motion.div
            aria-hidden="true"
            style={{ scaleX: smoothScroll }}
            className="h-[2px] w-full bg-accent origin-left"
          />

          <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 sm:h-[72px] flex items-center justify-between gap-3">
            <a
              href="#"
              onClick={(e) => scrollToSection(e, "#")}
              className="kubo-key flex items-center gap-2.5 shrink-0 min-h-[44px]"
              aria-label="Made by Kubo home"
            >
              <Image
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

            <nav
              aria-label="Primary"
              className="hidden lg:flex items-center gap-1"
            >
              {NAV_ITEMS.map((item) => {
                const isCurrent = activeNav === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => scrollToSection(e, `#${item.id}`)}
                    aria-current={isCurrent ? "location" : undefined}
                    className={`kubo-key min-h-[44px] px-3 inline-flex items-center rounded-sm text-sm font-medium ${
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

            <div className="flex items-center gap-2">
              <a
                href="#free-check"
                onClick={(e) => scrollToSection(e, "#free-check")}
                title="Studio Pass progress"
                className="kubo-key hidden xl:inline-flex items-center gap-1.5 min-h-[44px] px-3 rounded-sm bg-bg border border-line hover:border-line-strong font-mono text-xs font-medium text-ink tabular-nums"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-muted" aria-hidden="true" />
                <span>
                  Pass {totalStamps}/{maxStamps}
                </span>
              </a>

              <a
                href={CV_PATH}
                download="Bamai-Shalom-Yakubu-CV.pdf"
                className="kubo-key hidden sm:inline-flex items-center gap-1.5 min-h-[44px] px-3 rounded-sm bg-surface border border-line hover:border-line-strong text-ink font-medium text-sm"
              >
                <Download className="w-4 h-4 text-muted" aria-hidden="true" />
                <span>CV</span>
              </a>

              <a
                href={PRIMARY_BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="kubo-key inline-flex items-center gap-1.5 min-h-[44px] px-3.5 sm:px-4 rounded-sm bg-accent hover:bg-accent-hover text-white font-semibold text-sm shrink-0"
              >
                <span>Book free check</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="kubo-key lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-sm bg-surface border border-line text-ink hover:border-line-strong"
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
                className="lg:hidden border-t border-line bg-surface overflow-hidden"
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
                      href={CV_PATH}
                      download="Bamai-Shalom-Yakubu-CV.pdf"
                      onClick={() => setMobileMenuOpen(false)}
                      className="min-h-[44px] px-4 rounded-sm bg-bg border border-line text-ink font-semibold text-sm inline-flex items-center justify-center gap-2"
                    >
                      <Download className="w-4 h-4" aria-hidden="true" />
                      <span>Download CV (PDF)</span>
                    </a>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </header>

        <main>
          {/* =========================================================
              1. HERO — PHOTO ABOVE ON MOBILE, BESIDE ON DESKTOP + BOTTLENECK CHECKER
             ========================================================= */}
          <section className="py-10 sm:py-16 lg:py-20 bg-bg">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                {/* Portrait: above headline on mobile (order-1), beside on desktop (lg:order-2) */}
                <div className="order-1 lg:order-2 lg:col-span-5">
                  <div className="max-w-[280px] sm:max-w-[340px] lg:max-w-none mx-auto rounded-lg overflow-hidden border border-line bg-recessed">
                    <Image
                      src="/shalom-bamai.png"
                      alt="Shalom Bamai, founder of Made by Kubo"
                      width={480}
                      height={560}
                      priority
                      sizes="(max-width: 640px) 280px, (max-width: 1024px) 340px, 440px"
                      className="w-full h-auto aspect-[4/5] object-cover object-top block"
                    />
                  </div>
                </div>

                {/* Copy & Actions: below photo on mobile (order-2), left on desktop (lg:order-1) */}
                <div className="order-2 lg:order-1 lg:col-span-7 space-y-6">
                  <h1 className="text-3xl sm:text-5xl lg:text-[3.1rem] font-extrabold tracking-[-0.03em] text-ink leading-[1.07]">
                    I automate{" "}
                    <span className="kubo-mark">
                      WhatsApp orders and follow-ups
                    </span>{" "}
                    for Abuja businesses, and keep your customer data secure.
                  </h1>

                  <p className="text-base sm:text-lg text-muted leading-relaxed max-w-[58ch]">
                    Made by Kubo is Shalom Bamai’s one-person studio. WhatsApp
                    automation, Notion systems and security checks for small
                    businesses.
                  </p>

                  {/* Single Grounded Proof Line */}
                  <div className="rounded-md bg-surface border border-line p-4 sm:p-5">
                    <p className="font-mono text-sm sm:text-base font-semibold text-ink leading-snug">
                      About 10 hrs saved per week for a kaftan brand’s WhatsApp
                      orders.
                    </p>
                  </div>

                  {/* Primary & Secondary CTAs */}
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                    <a
                      href={PRIMARY_BOOKING_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="kubo-key inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-sm bg-accent hover:bg-accent-hover text-white font-semibold text-base"
                    >
                      <span>Book your free check</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </a>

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
                </div>
              </div>

              {/* Interactive Bottleneck Calculator */}
              <WorkflowDiagnosticBoard
                clearedIds={clearedLeakIds}
                onToggleLeak={handleToggleLeak}
                onReset={() => setClearedLeakIds([])}
                whatsappHref={dynamicWhatsAppUrl}
              />
            </div>
          </section>

          {/* =========================================================
              2. CASE STUDIES (#work)
             ========================================================= */}
          <section id="work" className="py-16 sm:py-24 bg-surface">
            <div className="max-w-6xl mx-auto px-4 sm:px-6">
              <div className="max-w-2xl mb-10 sm:mb-12">
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink leading-tight">
                  Case studies and client work
                </h2>
                <p className="mt-3 text-base sm:text-lg text-muted max-w-[60ch] leading-relaxed">
                  WhatsApp order automation first, followed by custom Notion
                  systems, waitlist automation, and web portfolio design.
                </p>
              </div>

              {/* Case Studies Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {CASE_STUDIES.map((study, index) => {
                  const isLead = index === 0;
                  return (
                    <article
                      key={study.id}
                      className={`rounded-lg bg-bg border border-line p-6 sm:p-7 flex flex-col justify-between gap-6 ${
                        isLead ? "lg:col-span-12" : "lg:col-span-6"
                      }`}
                    >
                      <div
                        className={
                          isLead
                            ? "grid lg:grid-cols-12 gap-6 items-start"
                            : "space-y-4"
                        }
                      >
                        <div
                          className={
                            isLead ? "lg:col-span-7 space-y-4" : "space-y-4"
                          }
                        >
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

                        <div
                          className={`rounded-md bg-surface border border-line p-4 sm:p-5 ${
                            isLead ? "lg:col-span-5" : ""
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

              {/* Client Web Portfolio Work: Azeeza Muhammad Lawal */}
              <AzeezaShowcase onExplore={() => setExploredAzeeza(true)} />

              {/* Primary CTA directly after Case Studies */}
              <div className="mt-10 rounded-md bg-recessed border border-line p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="font-bold text-base sm:text-lg text-ink">
                    Want a system like this built for your business?
                  </p>
                  <p className="text-sm text-muted mt-0.5">
                    Start with a free 20-minute Workflow &amp; Security Check.
                  </p>
                </div>
                <a
                  href={PRIMARY_BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="kubo-key inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-sm bg-accent hover:bg-accent-hover text-white font-semibold text-sm sm:text-base shrink-0"
                >
                  <span>Book free check</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </section>

          {/* =========================================================
              3. PACKAGES AND PRICING (#packages)
             ========================================================= */}
          <section id="packages" className="py-16 sm:py-24 bg-bg">
            <div className="max-w-6xl mx-auto px-4 sm:px-6">
              <div className="max-w-2xl mb-10 sm:mb-12">
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink leading-tight">
                  Packages and pricing
                </h2>
                <p className="mt-3 text-base sm:text-lg text-muted max-w-[60ch] leading-relaxed">
                  WhatsApp order and follow-up automation is my lead service,
                  with Notion systems and small-business security checks
                  available as add-ons or standalone projects.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
                {PACKAGES.map((pkg) => {
                  const isPopular = Boolean(pkg.badge);
                  return (
                    <article
                      key={pkg.id}
                      className={`rounded-lg p-6 sm:p-7 flex flex-col justify-between gap-6 border ${
                        isPopular
                          ? "bg-surface border-console-bg ring-1 ring-console-bg"
                          : "bg-surface border-line"
                      }`}
                    >
                      <div className="space-y-4">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-xs text-muted">
                            {pkg.role}
                          </span>
                          {pkg.badge && (
                            <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded-sm bg-console-bg text-console-text">
                              {pkg.badge}
                            </span>
                          )}
                        </div>

                        <div>
                          <h3 className="text-2xl font-bold text-ink">
                            {pkg.name}
                          </h3>
                          <div className="mt-2 font-mono text-2xl sm:text-3xl font-extrabold text-ink tracking-tight tabular-nums">
                            {pkg.startingPrice}
                          </div>
                        </div>

                        <p className="text-sm sm:text-base text-muted leading-relaxed">
                          {pkg.summary}
                        </p>
                      </div>

                      <div className="space-y-3 pt-4 border-t border-line">
                        <a
                          href={PRIMARY_BOOKING_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`kubo-key w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-sm font-semibold text-sm sm:text-base ${
                            isPopular
                              ? "bg-accent hover:bg-accent-hover text-white"
                              : "bg-console-bg hover:bg-console-surface text-console-text"
                          }`}
                        >
                          <span>Book free check</span>
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </a>

                        <Link
                          href={pkg.servicePath}
                          className="kubo-key w-full inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-sm bg-bg hover:bg-recessed border border-line text-ink font-medium text-sm"
                        >
                          <span>{pkg.serviceLinkLabel}</span>
                          <ArrowUpRight className="w-4 h-4 text-muted" aria-hidden="true" />
                        </Link>
                      </div>
                    </article>
                  );
                })}
              </div>

              <p className="mt-8 text-center text-base font-medium text-ink">
                Not sure which one? Start with the free 20-minute check.
              </p>
            </div>
          </section>

          {/* =========================================================
              4. PROCESS (#process) — 4 STEPS + FREE 20-MINUTE CHECK
             ========================================================= */}
          <section id="process" className="py-16 sm:py-24 bg-surface">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
              <div className="max-w-2xl">
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink leading-tight">
                  How a project runs from free check to handover
                </h2>
                <p className="mt-3 text-base sm:text-lg text-muted max-w-[58ch] leading-relaxed">
                  Select any step to see what happens and what you receive.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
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
                        onClick={() => {
                          setActiveStepIdx(idx);
                          setExploredProcess(true);
                        }}
                        className={`kubo-key relative text-left min-h-[56px] px-4 py-3.5 rounded-md border flex items-center justify-between gap-3 ${
                          active
                            ? "border-console-bg text-white"
                            : "bg-bg border-line text-ink hover:border-line-strong"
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

                <div className="lg:col-span-7 rounded-lg bg-bg border border-line p-6 sm:p-8 min-h-[240px] flex flex-col justify-between">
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
                        <span className="font-mono text-xs font-medium px-2.5 py-1 rounded-sm bg-surface border border-line text-ink">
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
                          What you receive
                        </span>
                        <span className="text-sm font-semibold text-ink">
                          {currentStep.deliverable}
                        </span>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              {/* Free 20-Minute Check Breakdown */}
              <div className="rounded-lg bg-recessed border border-line p-6 sm:p-8">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                  <div className="md:col-span-5 space-y-2">
                    <h3 className="text-xl sm:text-2xl font-bold text-ink">
                      What you get in the free 20-minute check
                    </h3>
                    <p className="text-sm sm:text-base text-muted leading-relaxed">
                      Zero obligation. Walk away with a one-page findings sheet
                      within 48 hours.
                    </p>
                  </div>
                  <dl className="md:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="rounded-md bg-surface border border-line p-4">
                      <dt className="font-mono text-2xl font-bold text-ink tabular-nums">
                        3
                      </dt>
                      <dd className="text-sm font-semibold text-ink mt-1">
                        Time-wasters identified
                      </dd>
                    </div>
                    <div className="rounded-md bg-surface border border-line p-4">
                      <dt className="font-mono text-2xl font-bold text-ink tabular-nums">
                        1
                      </dt>
                      <dd className="text-sm font-semibold text-ink mt-1">
                        Security risk uncovered
                      </dd>
                    </div>
                    <div className="rounded-md bg-surface border border-line p-4">
                      <dt className="font-mono text-2xl font-bold text-ink tabular-nums">
                        1
                      </dt>
                      <dd className="text-sm font-semibold text-ink mt-1">
                        Quick fix to apply right away
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>
          </section>

          {/* =========================================================
              5. ABOUT WITH CREDENTIALS (#about) — NO TESTIMONIALS
             ========================================================= */}
          <section id="about" className="py-16 sm:py-24 bg-bg">
            <div className="max-w-6xl mx-auto px-4 sm:px-6">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                <div className="lg:col-span-6 space-y-5">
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
                      My security training is why I treat customer data as a
                      priority in every automation I build. Too many small
                      businesses glue tools together without checking who can
                      open client records, or pay for software nobody on the
                      team knows how to run.
                    </p>
                    <p>
                      I build straightforward WhatsApp automations, Notion
                      workspaces, and practical security checks that keep your
                      operations running cleanly.
                    </p>
                  </div>

                  <div className="pt-2 flex flex-wrap items-center gap-4">
                    <a
                      href={CV_PATH}
                      download="Bamai-Shalom-Yakubu-CV.pdf"
                      className="kubo-key inline-flex items-center gap-2 min-h-[48px] px-5 rounded-sm bg-console-bg hover:bg-console-surface text-console-text font-semibold text-sm sm:text-base"
                    >
                      <Download className="w-4 h-4" aria-hidden="true" />
                      <span>Download my CV (PDF)</span>
                    </a>
                  </div>
                </div>

                {/* Credentials Card */}
                <div className="lg:col-span-6 rounded-lg bg-surface border border-line p-6 sm:p-8 space-y-5">
                  <div>
                    <h3 className="text-xl font-bold text-ink">
                      Credentials and experience
                    </h3>
                    <p className="text-sm text-muted mt-1">
                      Formal training in cybersecurity, hands-on security work,
                      and usability testing.
                    </p>
                  </div>

                  <ul className="divide-y divide-line border-y border-line">
                    {CREDENTIALS.map((credential) => (
                      <li
                        key={credential}
                        className="py-3.5 flex items-start gap-3 text-sm sm:text-base text-ink leading-snug"
                      >
                        <Check
                          className="w-4 h-4 text-success shrink-0 mt-1"
                          aria-hidden="true"
                        />
                        <span>{credential}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* =========================================================
              6. CONTACT (#free-check)
             ========================================================= */}
          <section id="free-check" className="py-16 sm:py-24 bg-recessed">
            <div className="max-w-6xl mx-auto px-4 sm:px-6">
              <div className="rounded-lg bg-surface border border-line p-6 sm:p-10 lg:p-12">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                  <div className="lg:col-span-6 space-y-5">
                    <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-ink leading-tight">
                      Book your free 20-minute check
                    </h2>
                    <p className="text-base sm:text-lg text-muted leading-relaxed max-w-[54ch]">
                      Tell me your{" "}
                      <strong className="text-ink">business name</strong> and{" "}
                      <strong className="text-ink">
                        the biggest repetitive task
                      </strong>{" "}
                      slowing your team down. You can book a slot directly,
                      message me on WhatsApp, or send an email.
                    </p>

                    {/* Studio Pass Summary */}
                    <div className="rounded-md bg-bg border border-line p-4 space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-sm text-ink">
                          Your Studio Pass
                        </span>
                        <span className="font-mono text-xs font-semibold text-ink tabular-nums">
                          {totalStamps} / {maxStamps} explored
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs font-mono">
                        {[
                          { label: "Bottlenecks", done: hasDiagnosticStamp },
                          { label: "Client doors", done: exploredAzeeza },
                          { label: "4-step process", done: exploredProcess },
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
                          WhatsApp and email links below include your flagged
                          tasks: {flaggedLabels.join(", ")}.
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Direct Actions Column */}
                  <div className="lg:col-span-6 rounded-md bg-bg border border-line p-6 sm:p-8 space-y-5">
                    <a
                      href={PRIMARY_BOOKING_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="kubo-key w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-sm bg-accent hover:bg-accent-hover text-white font-semibold text-base"
                    >
                      <span>Book free check</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </a>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <a
                        href={dynamicWhatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="kubo-key inline-flex items-center justify-center gap-2 min-h-[48px] px-4 rounded-sm bg-surface hover:bg-recessed border border-line text-ink font-semibold text-sm sm:text-base"
                      >
                        <MessageSquare className="w-4 h-4 text-muted" aria-hidden="true" />
                        <span>Chat on WhatsApp</span>
                      </a>

                      <a
                        href={dynamicEmailUrl}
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
                            href={dynamicEmailUrl}
                            className="font-mono font-semibold text-ink hover:text-accent break-all"
                          >
                            {CONTACT_EMAIL}
                          </a>
                        </dd>
                      </div>
                    </dl>

                    <div className="pt-3 border-t border-line space-y-2.5">
                      <p className="text-xs text-muted">
                        Or reach out on any profile:
                      </p>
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
              </div>
            </div>
          </section>

          {/* =========================================================
              7. COMPACT KUBO ARCADE STRIP (#arcade) — LAST BEFORE FOOTER
             ========================================================= */}
          <ArcadeSection />
        </main>

        {/* =========================================================
            FOOTER (extra bottom padding on mobile for sticky bar)
           ========================================================= */}
        <footer className="console-zone bg-console-bg text-console-text pt-14 pb-28 md:pb-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-console-line">
              <div className="md:col-span-4 space-y-3">
                <div className="flex items-center gap-3">
                  <Image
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
                <p className="text-sm text-console-muted max-w-[38ch] leading-relaxed">
                  Shalom Bamai’s one-person studio in Abuja, Nigeria. WhatsApp
                  automation, Notion systems, and security checks for small
                  businesses.
                </p>
              </div>

              {/* Dedicated Service Pages */}
              <div className="md:col-span-3 space-y-2.5">
                <h2 className="font-mono text-xs font-semibold text-console-muted">
                  Services
                </h2>
                <ul className="space-y-2 text-sm">
                  {SERVICE_PAGE_LINKS.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="text-console-text hover:text-console-accent inline-flex items-center gap-1"
                      >
                        <span>{item.name}</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Shipped Work & Arcade */}
              <div className="md:col-span-2 space-y-2.5">
                <h2 className="font-mono text-xs font-semibold text-console-muted">
                  Also built
                </h2>
                <ul className="space-y-2 text-sm">
                  <li>
                    <a
                      href="https://azeezalawal.vercel.app/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-console-text hover:text-console-accent inline-flex items-center gap-1"
                    >
                      <span>Azeeza Lawal</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </li>
                  {ARCADE_GAMES.map((game) => (
                    <li key={game.name}>
                      <a
                        href={game.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-console-text hover:text-console-accent inline-flex items-center gap-1"
                      >
                        <span>{game.name}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Profiles & Email */}
              <div className="md:col-span-3 space-y-2.5">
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
                      className="kubo-key min-h-[44px] px-3 rounded-sm bg-console-surface border border-console-line hover:border-console-accent text-sm text-console-text inline-flex items-center gap-1"
                    >
                      <span>{profile.name}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  ))}
                  <a
                    href={dynamicEmailUrl}
                    className="kubo-key min-h-[44px] px-3 rounded-sm bg-console-surface border border-console-line hover:border-console-accent text-xs font-mono text-console-text inline-flex items-center gap-1.5"
                  >
                    <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{CONTACT_EMAIL}</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 text-xs text-console-muted">
              <div>
                © {new Date().getFullYear()} Made by Kubo, Abuja, Nigeria.
              </div>

              <div className="flex items-center gap-3 p-2.5 rounded-md bg-console-surface border border-console-line">
                <Image
                  src="/madebykubo-qr-print.png"
                  alt="QR code for Made by Kubo"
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
            MOBILE-ONLY STICKY BOTTOM BAR (UNDER 768PX)
           ========================================================= */}
        <div
          className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-surface border-t border-line px-4 py-3"
          style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
        >
          <a
            href={PRIMARY_BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="kubo-key w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-sm bg-accent hover:bg-accent-hover text-white font-semibold text-base"
          >
            <span>Book free check</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </MotionConfig>
  );
}
