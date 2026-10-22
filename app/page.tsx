"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldCheck,
  Clock,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  LayoutGrid,
  Workflow,
  Lock,
  MessageSquare,
  ChevronLeft,
  ChevronRight,
  Send,
  Menu,
  X,
  MapPin,
  Mail,
  ExternalLink,
  Check,
  FileSpreadsheet,
  Users,
  Zap,
  Download,
} from "lucide-react";

// WhatsApp number in international format for wa.me links (08133710146 -> 2348133710146)
const WHATSAPP_NUMBER = "2348133710146";

// Fade-up animation variant for subtle scroll animations
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1],
      delay,
    },
  }),
};

const problems = [
  {
    id: "follow-ups",
    icon: Clock,
    painTitle: "Manual follow-ups",
    painDetail:
      "Your team spends hours chasing leads, sending reminders, and typing the same replies every day.",
    fix: "Automated AI follow-ups that reply, remind, and update records the second a client acts.",
  },
  {
    id: "chaos",
    icon: FileSpreadsheet,
    painTitle: "Scattered spreadsheets & WhatsApp chaos",
    painDetail:
      "Customer details, order stages, and reference photos get buried across five different chats and tabs.",
    fix: "One clean Notion workspace connected to WhatsApp so everyone sees the exact same status.",
  },
  {
    id: "security",
    icon: AlertTriangle,
    painTitle: "Unsecured client data",
    painDetail:
      "Shared passwords, open spreadsheet links, and unverified tools leave customer records exposed.",
    fix: "Locked-down team permissions and a 48-hour security check that protects client data at every step.",
  },
];

const services = [
  {
    tag: "01",
    icon: Sparkles,
    title: "AI Automation",
    whatItIs: "Automate repetitive tasks like replies, follow-ups and reports.",
    outcome:
      "Your team stops copying and pasting routine messages and focuses on serving clients and closing work.",
    measurableResult: "10-15 hrs saved per employee weekly.",
  },
  {
    tag: "02",
    icon: LayoutGrid,
    title: "Notion Systems",
    whatItIs: "Custom workspaces for clients, projects and hiring.",
    outcome:
      "Every client file, task, and hiring pipeline lives in one organized dashboard your team actually enjoys using.",
    measurableResult: "One source of truth, set up in 2 days.",
  },
  {
    tag: "03",
    icon: Workflow,
    title: "Workflow Automation",
    whatItIs: "Connect your tools so work moves without manual handoffs.",
    outcome:
      "Enquiries, invoices, and team updates flow automatically between your apps without anyone dropping the ball.",
    measurableResult: "40% fewer manual steps.",
  },
  {
    tag: "04",
    icon: ShieldCheck,
    title: "Cybersecurity Consultation",
    whatItIs: "Audit of your website, accounts and client data.",
    outcome:
      "Know exactly where your business is exposed and lock down your customer records before issues happen.",
    measurableResult: "Gaps found and fixed in a one-page report within 48 hours.",
  },
];

const timelineSteps = [
  {
    step: "01",
    timeframe: "20 Minutes",
    title: "Free 20-min check",
    description:
      "We hop on a quick call to look at how your team works today, spot 3 daily time-wasters, and check for 1 immediate security risk.",
  },
  {
    step: "02",
    timeframe: "Within 48 Hours",
    title: "One-page findings in 48 hours",
    description:
      "You get a plain-language, one-page action plan showing what to fix first, what to automate, and the hours you will save.",
  },
  {
    step: "03",
    timeframe: "Days, Not Months",
    title: "Build and automate",
    description:
      "I set up your custom Notion system, connect your daily tools, and lock down client data access without disrupting your team.",
  },
  {
    step: "04",
    timeframe: "Ongoing Impact",
    title: "Measure the hours saved",
    description:
      "We compare before-and-after numbers so you can clearly see the hours returned to every employee each week.",
  },
];

const caseStudies = [
  {
    id: "case-1",
    category: "Notion Template",
    clientType: "Solo builders",
    problem:
      "Too many ideas, and no quick way to filter them, so time goes into things that don't matter.",
    whatIBuilt:
      "\"The Idea Incubator & Validation Lab\", a Notion system that scores and filters ideas fast so only the ones that matter get built.",
    primaryMetric: "~5 hours saved per week",
    secondaryMetric: "Ideas validated in minutes, not weeks",
    badgeNote: "Approximate — metric being confirmed",
  },
  {
    id: "case-2",
    category: "Workflow Automation",
    clientType: "Kaftan fashion brand",
    problem:
      "Customer data was scattered, reference pictures were unorganized, and customers never knew what stage the tailor was at with their order.",
    whatIBuilt:
      "An AI-automated WhatsApp system that serves the customer from enquiry to order, reference pictures, progress updates, delivery and complaints, all in one chat.",
    primaryMetric: "~10 hours saved per week",
    secondaryMetric: "Customers always know their order status",
    badgeNote: "Approximate — metric being confirmed",
  },
  {
    id: "case-3",
    category: "Idea Validation + Email Follow-up",
    clientType: "Startup (Carpilot)",
    problem:
      "The founders needed to test whether people wanted the product before spending time and money building it.",
    whatIBuilt:
      "A launch site that captured interest through a waitlist, plus an automated email system that follows up with everyone who signed up.",
    primaryMetric: "44 sign-ups • 100% followed up automatically",
    secondaryMetric: "Idea tested before full build",
    badgeNote: "Verified launch metric",
  },
];

const testimonials = [
  {
    id: 1,
    quote:
      "\"Before working with Shalom, our customer orders and reference photos were lost in endless WhatsApp threads. Now every client gets automatic stage updates and we save hours every week.\"",
    name: "Operations Lead",
    role: "Bespoke Fashion & Retail Brand, Abuja",
    highlight: "~10 hrs/week saved on client updates",
  },
  {
    id: 2,
    quote:
      "\"Shalom helped us test our startup idea with a clean waitlist and automated follow-up system before writing a single line of heavy backend code. Every single lead was nurtured automatically.\"",
    name: "Co-Founder",
    role: "Carpilot Startup Team",
    highlight: "44 sign-ups & 100% automated follow-up",
  },
  {
    id: 3,
    quote:
      "\"What stood out was how simple and security-conscious the entire setup was. No confusing tech talk—just a clean Notion workspace and a 48-hour report that locked down our client files.\"",
    name: "Managing Director",
    role: "Service Business Owner",
    highlight: "Set up in 2 days • Client data secured",
  },
];

export default function PortfolioPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [workflowMode, setWorkflowMode] = useState<"before" | "after">("after");
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  // Auto-advance testimonials subtly every 7 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  const handlePrevTestimonial = () => {
    setActiveTestimonial((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  const handleNextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
  };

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

  const quickWhatsAppUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Hi Shalom! I visited Made by Kubo and would like to book a Free 20-Minute Workflow & Security Check."
  )}`;

  const directEmailUrl = `mailto:madebykubo@gmail.com?subject=${encodeURIComponent(
    "Free 20-Min Workflow & Security Check"
  )}&body=${encodeURIComponent(
    "Hi Shalom,\n\nI'd like to book a Free 20-Minute Workflow & Security Check.\n\n• Name: \n• Business: \n• Biggest repetitive task we want to automate: \n\nLooking forward to speaking with you."
  )}`;

  return (
    <div className="min-h-screen bg-obsidian-950 text-slate-100 relative selection:bg-accent selection:text-obsidian-950">
      {/* Ambient Background Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden z-0"
      >
        <div className="absolute -top-40 right-1/4 w-[500px] h-[500px] rounded-full bg-accent/10 blur-[140px]" />
        <div className="absolute top-[45%] -left-32 w-[420px] h-[420px] rounded-full bg-accent/5 blur-[130px]" />
        <div className="absolute bottom-0 right-10 w-[460px] h-[460px] rounded-full bg-accent/10 blur-[150px]" />
      </div>

      {/* Sticky Navigation */}
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-obsidian-950/85 border-b border-white/[0.08]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-3">
          <a
            href="#"
            onClick={(e) => scrollToSection(e, "#")}
            className="flex items-center gap-2.5 sm:gap-3 group focus:outline-none shrink-0"
            aria-label="Made by Kubo — Shalom Bamai Home"
          >
            <img
              src="/made-by-kubo-logo.jpg"
              alt="Made by Kubo Logo"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full object-cover border border-white/15 group-hover:border-accent transition-colors"
            />
            <div className="flex flex-col">
              <span className="font-display font-bold text-sm sm:text-base tracking-tight text-white leading-none">
                Made by Kubo
              </span>
              <span className="text-[10px] sm:text-[11px] text-slate-400 mt-0.5">
                Shalom Bamai • Abuja, NG
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-7 text-sm text-slate-300"
          >
            <a
              href="#problems"
              onClick={(e) => scrollToSection(e, "#problems")}
              className="hover:text-accent transition-colors py-1"
            >
              Problems Fixed
            </a>
            <a
              href="#services"
              onClick={(e) => scrollToSection(e, "#services")}
              className="hover:text-accent transition-colors py-1"
            >
              Services
            </a>
            <a
              href="#how-it-works"
              onClick={(e) => scrollToSection(e, "#how-it-works")}
              className="hover:text-accent transition-colors py-1"
            >
              How It Works
            </a>
            <a
              href="#about"
              onClick={(e) => scrollToSection(e, "#about")}
              className="hover:text-accent transition-colors py-1"
            >
              About
            </a>
            <a
              href="#proof"
              onClick={(e) => scrollToSection(e, "#proof")}
              className="hover:text-accent transition-colors py-1"
            >
              Case Studies
            </a>
          </nav>

          {/* Sticky Header CTA ("Book a Check") + CV Download + Mobile Menu Button */}
          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href="/Bamai-Shalom-Yakubu-CV.pdf"
              download="Bamai-Shalom-Yakubu-CV.pdf"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 sm:py-2.5 rounded-xl bg-obsidian-800 hover:bg-obsidian-700 border border-white/10 hover:border-accent/40 text-slate-200 hover:text-accent font-display font-semibold text-xs sm:text-sm transition-all"
            >
              <Download className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-accent" />
              <span>Download CV</span>
            </a>

            <a
              href="#free-check"
              onClick={(e) => scrollToSection(e, "#free-check")}
              className="inline-flex items-center gap-1.5 sm:gap-2 px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-xl bg-accent text-obsidian-950 font-display font-bold text-xs sm:text-sm hover:bg-accent-light transition-all shadow-accent-glow"
            >
              <span>Book a Check</span>
              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </a>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-xl bg-obsidian-800 border border-white/10 text-slate-200 hover:border-accent/50"
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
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
              className="md:hidden border-b border-white/10 bg-obsidian-900/95 backdrop-blur-xl overflow-hidden"
            >
              <div className="px-4 py-5 flex flex-col gap-3">
                {[
                  { label: "Problems Fixed", href: "#problems" },
                  { label: "Services", href: "#services" },
                  { label: "How It Works", href: "#how-it-works" },
                  { label: "About Shalom", href: "#about" },
                  { label: "Proof & Case Studies", href: "#proof" },
                ].map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => scrollToSection(e, item.href)}
                    className="px-3 py-2.5 rounded-lg text-base font-medium text-slate-200 hover:bg-white/5 hover:text-accent transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
                <a
                  href="/Bamai-Shalom-Yakubu-CV.pdf"
                  download="Bamai-Shalom-Yakubu-CV.pdf"
                  onClick={() => setMobileMenuOpen(false)}
                  className="mt-1 w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-obsidian-800 border border-white/15 text-slate-100 font-semibold text-sm hover:border-accent/50"
                >
                  <Download className="w-4 h-4 text-accent" />
                  <span>Download CV (PDF)</span>
                </a>
                <a
                  href="#free-check"
                  onClick={(e) => scrollToSection(e, "#free-check")}
                  className="mt-1 w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-accent text-obsidian-950 font-bold text-base shadow-accent-glow"
                >
                  <span>Book a Check</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="relative z-10">
        {/* =========================================================
            1. HERO SECTION
           ========================================================= */}
        <section className="relative pt-10 pb-20 sm:pt-16 sm:pb-28 md:pt-24 md:pb-32 bg-grid-pattern border-b border-white/[0.06]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Column: 5-Second Pitch */}
              <div className="lg:col-span-7 space-y-6 sm:space-y-8">
                <motion.div
                  initial="hidden"
                  animate="visible"
                  custom={0}
                  variants={fadeUp}
                  className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-accent/10 border border-accent/30 text-accent-light text-xs sm:text-sm font-medium"
                >
                  <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                  <span>Shalom Bamai • Creative Technologist • Abuja, Nigeria</span>
                </motion.div>

                <motion.h1
                  initial="hidden"
                  animate="visible"
                  custom={0.08}
                  variants={fadeUp}
                  className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.08]"
                >
                  I help businesses{" "}
                  <span className="text-accent">
                    streamline their operations.
                  </span>
                </motion.h1>

                <motion.p
                  initial="hidden"
                  animate="visible"
                  custom={0.16}
                  variants={fadeUp}
                  className="text-lg sm:text-xl text-slate-300 leading-relaxed max-w-2xl"
                >
                  I look at the boring, repetitive tasks your team does every
                  day and automate them using AI and custom Notion systems,
                  while keeping your client data secure.
                </motion.p>

                {/* Stat Strip */}
                <motion.div
                  initial="hidden"
                  animate="visible"
                  custom={0.24}
                  variants={fadeUp}
                  className="inline-flex flex-wrap items-center gap-3 p-3 sm:px-5 sm:py-3.5 rounded-2xl bg-obsidian-800/90 border border-accent/30 shadow-accent-glow"
                >
                  <div className="w-9 h-9 rounded-xl bg-accent/20 flex items-center justify-center text-accent shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-wider text-slate-400 font-semibold">
                      Typical Client Outcome
                    </div>
                    <div className="text-base sm:text-lg font-display font-bold text-white">
                      10-15 hrs saved per employee, per week
                    </div>
                  </div>
                </motion.div>

                {/* Two CTA Buttons */}
                <motion.div
                  initial="hidden"
                  animate="visible"
                  custom={0.32}
                  variants={fadeUp}
                  className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2"
                >
                  <a
                    href="#free-check"
                    onClick={(e) => scrollToSection(e, "#free-check")}
                    className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-accent text-obsidian-950 font-display font-bold text-base sm:text-lg hover:bg-accent-light transition-all shadow-accent-glow group"
                  >
                    <span>Book a Free 20-min Check</span>
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </a>
                  <a
                    href="#how-it-works"
                    onClick={(e) => scrollToSection(e, "#how-it-works")}
                    className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-obsidian-800 hover:bg-obsidian-700 text-slate-100 font-display font-semibold text-base sm:text-lg border border-white/10 hover:border-accent/40 transition-all"
                  >
                    <span>See How It Works</span>
                  </a>
                </motion.div>

                {/* Quick Trust Bullets for Mobile Visitors */}
                <motion.div
                  initial="hidden"
                  animate="visible"
                  custom={0.4}
                  variants={fadeUp}
                  className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-400"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-accent" />
                    Plain language, zero jargon
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-accent" />
                    Security-first architecture
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-accent" />
                    Findings in 48 hours
                  </span>
                </motion.div>
              </div>

              {/* Right Column: Interactive Operations Diagnostic Preview (No Stock Clutter) */}
              <motion.div
                initial={{ opacity: 0, scale: 0.96, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.25 }}
                className="lg:col-span-5"
              >
                <div className="rounded-3xl bg-obsidian-900/90 border border-white/10 p-5 sm:p-6 shadow-card-hover relative overflow-hidden">
                  <div className="flex items-center justify-between gap-2 pb-4 mb-5 border-b border-white/10">
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-wider text-accent">
                        Interactive Preview
                      </span>
                      <h2 className="text-base sm:text-lg font-display font-bold text-white">
                        How Your Daily Work Changes
                      </h2>
                    </div>
                    <div
                      role="group"
                      aria-label="Toggle workflow state"
                      className="inline-flex rounded-xl bg-obsidian-950 p-1 border border-white/10 text-xs font-semibold"
                    >
                      <button
                        type="button"
                        onClick={() => setWorkflowMode("before")}
                        className={`px-3 py-1.5 rounded-lg transition-all ${
                          workflowMode === "before"
                            ? "bg-red-500/20 text-red-300 border border-red-500/40"
                            : "text-slate-400 hover:text-white"
                        }`}
                      >
                        Before
                      </button>
                      <button
                        type="button"
                        onClick={() => setWorkflowMode("after")}
                        className={`px-3 py-1.5 rounded-lg transition-all ${
                          workflowMode === "after"
                            ? "bg-accent text-obsidian-950"
                            : "text-slate-400 hover:text-white"
                        }`}
                      >
                        With Kubo
                      </button>
                    </div>
                  </div>

                  <AnimatePresence mode="wait">
                    {workflowMode === "before" ? (
                      <motion.div
                        key="before"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.25 }}
                        className="space-y-3.5"
                      >
                        <div className="p-3.5 rounded-2xl bg-red-950/25 border border-red-500/25 flex items-start gap-3">
                          <AlertTriangle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                          <div>
                            <div className="text-sm font-semibold text-red-200">
                              3+ Hours Lost Daily to Manual Replies
                            </div>
                            <p className="text-xs text-slate-400 mt-0.5">
                              Staff copy-pasting WhatsApp messages, chasing
                              approvals, and forgetting follow-ups.
                            </p>
                          </div>
                        </div>
                        <div className="p-3.5 rounded-2xl bg-red-950/25 border border-red-500/25 flex items-start gap-3">
                          <AlertTriangle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                          <div>
                            <div className="text-sm font-semibold text-red-200">
                              Scattered Files Across 6 Spreadsheets
                            </div>
                            <p className="text-xs text-slate-400 mt-0.5">
                              Nobody knows the real status of an order, project,
                              or candidate without calling three people.
                            </p>
                          </div>
                        </div>
                        <div className="p-3.5 rounded-2xl bg-red-950/25 border border-red-500/25 flex items-start gap-3">
                          <AlertTriangle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                          <div>
                            <div className="text-sm font-semibold text-red-200">
                              Shared Passwords & Open Client Links
                            </div>
                            <p className="text-xs text-slate-400 mt-0.5">
                              Sensitive customer phone numbers and invoices
                              accessible to anyone with the link.
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="after"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.25 }}
                        className="space-y-3.5"
                      >
                        <div className="p-3.5 rounded-2xl bg-accent/10 border border-accent/30 flex items-start gap-3">
                          <Zap className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                          <div>
                            <div className="text-sm font-semibold text-white">
                              Instant AI Follow-Ups & Status Updates
                            </div>
                            <p className="text-xs text-slate-300 mt-0.5">
                              Enquiries, reminders, and progress updates happen
                              automatically on WhatsApp & email.
                            </p>
                          </div>
                        </div>
                        <div className="p-3.5 rounded-2xl bg-accent/10 border border-accent/30 flex items-start gap-3">
                          <LayoutGrid className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                          <div>
                            <div className="text-sm font-semibold text-white">
                              One Custom Notion Command Center
                            </div>
                            <p className="text-xs text-slate-300 mt-0.5">
                              Clients, orders, projects, and hiring organized in
                              one source of truth—set up in 2 days.
                            </p>
                          </div>
                        </div>
                        <div className="p-3.5 rounded-2xl bg-accent/10 border border-accent/30 flex items-start gap-3">
                          <ShieldCheck className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                          <div>
                            <div className="text-sm font-semibold text-white">
                              Locked-Down Client Data & Permissions
                            </div>
                            <p className="text-xs text-slate-300 mt-0.5">
                              Audited by a Cybersecurity B.Tech grad—every tool
                              connected safely with role-based access.
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between text-xs">
                    <span className="text-slate-400">
                      Net impact per team member:
                    </span>
                    <span className="font-display font-bold text-accent text-sm">
                      +10 to 15 hrs saved / week
                    </span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* =========================================================
            2. PROBLEM / PROMISE SECTION
           ========================================================= */}
        <section
          id="problems"
          className="py-20 sm:py-28 border-b border-white/[0.06]"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              variants={fadeUp}
              className="max-w-2xl mb-12 sm:mb-16"
            >
              <span className="text-xs font-bold uppercase tracking-widest text-accent">
                01 • Problem & Promise
              </span>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
                Three daily bottlenecks slowing your team down—and how we fix
                them.
              </h2>
              <p className="mt-3 text-slate-400 text-base sm:text-lg">
                You don&apos;t have a people problem. You have manual tools that
                force good staff to do robot work.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-6">
              {problems.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.id}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-60px" }}
                    custom={idx * 0.1}
                    variants={fadeUp}
                    className="rounded-3xl bg-obsidian-900 border border-white/10 hover:border-accent/40 transition-all p-6 sm:p-7 flex flex-col justify-between group"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-5">
                        <span className="px-3 py-1 rounded-full bg-red-500/10 border border-red-500/25 text-red-300 text-xs font-semibold">
                          The Pain Point
                        </span>
                        <div className="w-10 h-10 rounded-xl bg-obsidian-800 border border-white/10 flex items-center justify-center text-slate-300 group-hover:text-accent group-hover:border-accent/40 transition-colors">
                          <Icon className="w-5 h-5" />
                        </div>
                      </div>

                      <h3 className="font-display text-xl font-bold text-white mb-2.5">
                        {item.painTitle}
                      </h3>
                      <p className="text-sm text-slate-400 leading-relaxed">
                        {item.painDetail}
                      </p>
                    </div>

                    <div className="mt-6 pt-5 border-t border-white/10">
                      <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-accent mb-2">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>The One-Line Fix</span>
                      </div>
                      <p className="text-sm sm:text-base font-medium text-slate-100 leading-snug">
                        {item.fix}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* =========================================================
            3. SERVICES SECTION
           ========================================================= */}
        <section
          id="services"
          className="py-20 sm:py-28 bg-obsidian-900/40 border-b border-white/[0.06]"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              variants={fadeUp}
              className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6"
            >
              <div className="max-w-2xl">
                <span className="text-xs font-bold uppercase tracking-widest text-accent">
                  02 • Services
                </span>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
                  Simple systems built for measurable speed and security.
                </h2>
              </div>
              <p className="text-slate-400 text-sm sm:text-base max-w-md">
                Every service has one clear job, a clear outcome for your team,
                and a number you can measure.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-6">
              {services.map((service, idx) => {
                const Icon = service.icon;
                return (
                  <motion.div
                    key={service.title}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-60px" }}
                    custom={idx * 0.08}
                    variants={fadeUp}
                    className="rounded-3xl bg-obsidian-900 border border-white/10 hover:border-accent/50 p-6 sm:p-8 flex flex-col justify-between transition-all hover:-translate-y-1 hover:shadow-card-hover group"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-6">
                        <div className="w-12 h-12 rounded-2xl bg-accent/15 border border-accent/30 flex items-center justify-center text-accent">
                          <Icon className="w-6 h-6" />
                        </div>
                        <span className="font-mono text-xs text-slate-500 font-semibold">
                          SERVICE / {service.tag}
                        </span>
                      </div>

                      <h3 className="font-display text-2xl font-bold text-white mb-2">
                        {service.title}
                      </h3>

                      {/* What it is (one sentence) */}
                      <p className="text-base font-medium text-slate-200 mb-4">
                        {service.whatItIs}
                      </p>

                      {/* The outcome the client gets */}
                      <p className="text-sm text-slate-400 leading-relaxed">
                        <strong className="text-slate-300 font-semibold">
                          What you get:{" "}
                        </strong>
                        {service.outcome}
                      </p>
                    </div>

                    {/* Measurable Result */}
                    <div className="mt-7 pt-5 border-t border-white/10 flex items-center justify-between gap-4">
                      <div>
                        <span className="block text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
                          Measurable Result
                        </span>
                        <span className="font-display text-base sm:text-lg font-bold text-accent">
                          {service.measurableResult}
                        </span>
                      </div>
                      <a
                        href="#free-check"
                        onClick={(e) => scrollToSection(e, "#free-check")}
                        aria-label={`Book check for ${service.title}`}
                        className="w-10 h-10 rounded-xl bg-obsidian-800 border border-white/10 flex items-center justify-center text-slate-300 group-hover:bg-accent group-hover:text-obsidian-950 group-hover:border-accent transition-all shrink-0"
                      >
                        <ArrowRight className="w-4 h-4" />
                      </a>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* =========================================================
            4. HOW IT WORKS (VISUAL TIMELINE)
           ========================================================= */}
        <section
          id="how-it-works"
          className="py-20 sm:py-28 border-b border-white/[0.06]"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              variants={fadeUp}
              className="text-center max-w-2xl mx-auto mb-14 sm:mb-20"
            >
              <span className="text-xs font-bold uppercase tracking-widest text-accent">
                03 • How It Works
              </span>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
                From scattered tasks to automated peace of mind in four steps.
              </h2>
              <p className="mt-3 text-slate-400 text-base sm:text-lg">
                No drawn-out consulting retainers. We find the leaks, build the
                fix, and measure the hours saved.
              </p>
            </motion.div>

            <div className="relative">
              {/* Connecting line on desktop */}
              <div
                aria-hidden="true"
                className="hidden lg:block absolute top-12 left-10 right-10 h-0.5 bg-gradient-to-r from-accent/20 via-accent/60 to-accent/20"
              />

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 relative">
                {timelineSteps.map((step, idx) => (
                  <motion.div
                    key={step.step}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-60px" }}
                    custom={idx * 0.1}
                    variants={fadeUp}
                    className="relative rounded-3xl bg-obsidian-900 border border-white/10 p-6 sm:p-7 flex flex-col justify-between hover:border-accent/40 transition-all"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-6">
                        <div className="w-12 h-12 rounded-2xl bg-obsidian-950 border-2 border-accent text-accent font-display font-extrabold text-lg flex items-center justify-center shadow-accent-glow">
                          {step.step}
                        </div>
                        <span className="px-3 py-1 rounded-full bg-accent/10 border border-accent/25 text-accent-light text-xs font-semibold">
                          {step.timeframe}
                        </span>
                      </div>

                      <h3 className="font-display text-xl font-bold text-white mb-2.5">
                        {step.title}
                      </h3>
                      <p className="text-sm text-slate-400 leading-relaxed">
                        {step.description}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-xs text-slate-500">
                      <span>Step {idx + 1} of 4</span>
                      <span className="text-accent font-medium">● Active</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            5. ABOUT ME SECTION
           ========================================================= */}
        <section
          id="about"
          className="py-20 sm:py-28 bg-obsidian-900/40 border-b border-white/[0.06]"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              {/* Headshot Column */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
                variants={fadeUp}
                className="lg:col-span-5"
              >
                <div className="relative mx-auto max-w-sm lg:max-w-none">
                  <div
                    aria-hidden="true"
                    className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-accent/30 via-accent/5 to-transparent blur-xl"
                  />
                  <div className="relative rounded-3xl bg-obsidian-900 border border-white/15 overflow-hidden shadow-card-hover">
                    <div className="aspect-[4/5] w-full relative bg-obsidian-800">
                      <img
                        src="/shalom-bamai.png"
                        alt="Shalom Bamai — Founder of Made by Kubo, Creative Technologist in Abuja, Nigeria"
                        className="w-full h-full object-cover object-top"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950 via-obsidian-950/20 to-transparent" />
                      <div className="absolute bottom-4 left-4 right-4 p-4 rounded-2xl bg-obsidian-950/85 backdrop-blur-md border border-white/10">
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="font-display font-bold text-white text-base">
                              Shalom Bamai
                            </div>
                            <div className="text-xs text-slate-300">
                              Founder, Made by Kubo • B.Tech Cybersecurity
                            </div>
                          </div>
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-accent/15 border border-accent/30 text-accent text-xs font-semibold">
                            <MapPin className="w-3 h-3" />
                            Abuja, NG
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Story & "Why Work With Me" Column */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
                custom={0.12}
                variants={fadeUp}
                className="lg:col-span-7 space-y-6"
              >
                <span className="text-xs font-bold uppercase tracking-widest text-accent">
                  04 • About Me
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight leading-tight">
                  I&apos;m a Cybersecurity B.Tech graduate who became a builder.
                </h2>

                <div className="space-y-4 text-slate-300 text-base sm:text-lg leading-relaxed">
                  <p>
                    Hi, I&apos;m <strong className="text-white">Shalom Bamai</strong>,
                    founder of <strong className="text-white">Made by Kubo</strong>{" "}
                    here in Abuja, Nigeria.
                  </p>
                  <p>
                    My security training is why I treat client data as a
                    priority in every automation I build, and I bring the same
                    discipline to design and development. Too many businesses
                    glue tools together without checking who can see their
                    customer records—or they buy complex software nobody on the
                    team knows how to use.
                  </p>
                  <p>
                    I build calm, reliable systems that take repetitive work off
                    your team&apos;s plate while keeping your business safe.
                  </p>
                </div>

                {/* Why work with me list */}
                <div className="pt-4">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">
                    Why Work With Me
                  </h3>
                  <div className="grid sm:grid-cols-3 gap-4">
                    <div className="p-4 rounded-2xl bg-obsidian-900 border border-white/10">
                      <div className="w-8 h-8 rounded-lg bg-accent/15 text-accent flex items-center justify-center mb-3">
                        <Lock className="w-4 h-4" />
                      </div>
                      <div className="font-display font-bold text-white text-sm mb-1">
                        Security-first
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        Every automation and Notion workspace is locked down so
                        client data stays private.
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-obsidian-900 border border-white/10">
                      <div className="w-8 h-8 rounded-lg bg-accent/15 text-accent flex items-center justify-center mb-3">
                        <MessageSquare className="w-4 h-4" />
                      </div>
                      <div className="font-display font-bold text-white text-sm mb-1">
                        Plain language
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        No confusing tech buzzwords. Your team will understand
                        how everything works in minutes.
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-obsidian-900 border border-white/10">
                      <div className="w-8 h-8 rounded-lg bg-accent/15 text-accent flex items-center justify-center mb-3">
                        <Clock className="w-4 h-4" />
                      </div>
                      <div className="font-display font-bold text-white text-sm mb-1">
                        Measurable results
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        Every project is tied to hours saved, steps removed, or
                        security gaps closed.
                      </p>
                    </div>
                  </div>

                  {/* Download CV Button */}
                  <div className="pt-6 flex flex-wrap items-center gap-4">
                    <a
                      href="/Bamai-Shalom-Yakubu-CV.pdf"
                      download="Bamai-Shalom-Yakubu-CV.pdf"
                      className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-accent text-obsidian-950 font-display font-bold text-sm sm:text-base hover:bg-accent-light transition-all shadow-accent-glow"
                    >
                      <Download className="w-4 h-4 sm:w-5 sm:h-5" />
                      <span>Download My CV</span>
                    </a>
                    <span className="text-xs sm:text-sm text-slate-400">
                      B.Tech Cybersecurity (FUT Minna) • Full Experience &amp; Certifications
                    </span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* =========================================================
            6. PROOF (THREE CASE STUDY CARDS + TESTIMONIALS SLIDER)
           ========================================================= */}
        <section
          id="proof"
          className="py-20 sm:py-28 border-b border-white/[0.06]"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              variants={fadeUp}
              className="max-w-2xl mb-12 sm:mb-16"
            >
              <span className="text-xs font-bold uppercase tracking-widest text-accent">
                05 • Proof & Case Studies
              </span>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
                Real problems solved with clean systems.
              </h2>
              <p className="mt-3 text-slate-400 text-base sm:text-lg">
                Here is how Notion workspaces, WhatsApp automation, and validation
                systems perform in the real world.
              </p>
            </motion.div>

            {/* Three Case Study Cards */}
            <div className="grid lg:grid-cols-3 gap-6 sm:gap-7">
              {caseStudies.map((study, idx) => (
                <motion.article
                  key={study.id}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-60px" }}
                  custom={idx * 0.1}
                  variants={fadeUp}
                  className="rounded-3xl bg-obsidian-900 border border-white/10 hover:border-accent/45 p-6 sm:p-7 flex flex-col justify-between transition-all hover:shadow-card-hover"
                >
                  <div>
                    {/* Top Category & Client Type */}
                    <div className="flex items-center justify-between gap-2 pb-4 mb-5 border-b border-white/10">
                      <span className="px-3 py-1 rounded-full bg-accent/10 border border-accent/30 text-accent-light text-xs font-semibold">
                        {study.category}
                      </span>
                      <span className="text-xs text-slate-400 font-medium">
                        Client:{" "}
                        <strong className="text-slate-200">
                          {study.clientType}
                        </strong>
                      </span>
                    </div>

                    {/* Structured Layout: Client type, Problem, What I built */}
                    <div className="space-y-4">
                      <div>
                        <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                          Client Type
                        </div>
                        <div className="text-base font-display font-bold text-white mt-0.5">
                          {study.clientType}
                        </div>
                      </div>

                      <div>
                        <div className="text-[11px] font-bold uppercase tracking-wider text-red-300/90">
                          Problem
                        </div>
                        <p className="text-sm text-slate-300 mt-1 leading-relaxed">
                          {study.problem}
                        </p>
                      </div>

                      <div>
                        <div className="text-[11px] font-bold uppercase tracking-wider text-accent">
                          What I Built
                        </div>
                        <p className="text-sm text-slate-200 mt-1 leading-relaxed">
                          {study.whatIBuilt}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Large Bold Metric Result Box */}
                  <div className="mt-6 pt-5 border-t border-white/10">
                    <div className="p-4 rounded-2xl bg-obsidian-950 border border-accent/30">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-accent">
                          Result
                        </span>
                        <span className="text-[10px] text-slate-400">
                          {study.badgeNote}
                        </span>
                      </div>
                      <div className="font-display text-xl sm:text-2xl font-extrabold text-white leading-tight">
                        {study.primaryMetric}
                      </div>
                      <div className="text-xs sm:text-sm font-semibold text-accent-light mt-1">
                        {study.secondaryMetric}
                      </div>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>

            {/* Testimonials Slider */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              variants={fadeUp}
              className="mt-14 sm:mt-16 rounded-3xl bg-obsidian-900/90 border border-white/10 p-6 sm:p-10 relative overflow-hidden"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-6 border-b border-white/10">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-accent">
                    Client Feedback
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white mt-1">
                    What business owners & founders say
                  </h3>
                </div>

                <div className="flex items-center gap-2 self-start sm:self-auto">
                  <button
                    type="button"
                    onClick={handlePrevTestimonial}
                    aria-label="Previous testimonial"
                    className="w-10 h-10 rounded-xl bg-obsidian-800 border border-white/10 hover:border-accent/50 flex items-center justify-center text-slate-200 transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextTestimonial}
                    aria-label="Next testimonial"
                    className="w-10 h-10 rounded-xl bg-obsidian-800 border border-white/10 hover:border-accent/50 flex items-center justify-center text-slate-200 transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={testimonials[activeTestimonial].id}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.3 }}
                  className="grid md:grid-cols-12 gap-6 items-center"
                >
                  <div className="md:col-span-8">
                    <p className="text-lg sm:text-xl text-slate-200 leading-relaxed italic">
                      {testimonials[activeTestimonial].quote}
                    </p>
                  </div>
                  <div className="md:col-span-4 md:border-l md:border-white/10 md:pl-6 flex flex-col justify-between">
                    <div>
                      <div className="font-display font-bold text-white text-base">
                        {testimonials[activeTestimonial].name}
                      </div>
                      <div className="text-xs text-slate-400 mt-0.5">
                        {testimonials[activeTestimonial].role}
                      </div>
                    </div>
                    <div className="mt-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-accent/10 border border-accent/30 text-accent-light text-xs font-semibold self-start">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{testimonials[activeTestimonial].highlight}</span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Slider Dots */}
              <div className="mt-6 flex items-center gap-2">
                {testimonials.map((t, index) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setActiveTestimonial(index)}
                    aria-label={`View testimonial ${index + 1}`}
                    className={`h-2 rounded-full transition-all ${
                      activeTestimonial === index
                        ? "w-8 bg-accent"
                        : "w-2 bg-white/20 hover:bg-white/40"
                    }`}
                  />
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* =========================================================
            7. FREE OFFER / CTA SECTION
           ========================================================= */}
        <section
          id="free-check"
          className="py-20 sm:py-28 bg-gradient-to-b from-obsidian-950 via-obsidian-900 to-obsidian-950 relative"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="rounded-3xl bg-obsidian-900 border border-accent/35 p-6 sm:p-10 lg:p-12 shadow-card-hover relative overflow-hidden">
              <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                {/* Left Column: Offer Breakdown */}
                <div className="lg:col-span-6 space-y-6">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/15 border border-accent/40 text-accent-light text-xs font-bold uppercase tracking-wider">
                    <span>Free 20-Minute Session • No Obligation</span>
                  </div>

                  <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.1]">
                    Free Workflow &amp; Security Check
                  </h2>

                  <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
                    In 20 minutes on a call, we look at one workflow in your
                    business and give you a clear one-page summary within 48
                    hours. No sales pressure—just practical fixes you can use
                    immediately.
                  </p>

                  {/* What You Get */}
                  <div className="space-y-3.5 pt-2">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      What You Walk Away With:
                    </div>

                    <div className="p-4 rounded-2xl bg-obsidian-950/90 border border-white/10 flex items-start gap-3.5">
                      <div className="w-8 h-8 rounded-xl bg-accent text-obsidian-950 font-display font-extrabold text-sm flex items-center justify-center shrink-0 mt-0.5">
                        3
                      </div>
                      <div>
                        <div className="font-display font-bold text-white text-base">
                          3 time-wasters identified
                        </div>
                        <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
                          We spot the exact repetitive tasks draining your
                          team&apos;s hours every week.
                        </p>
                      </div>
                    </div>

                    <div className="p-4 rounded-2xl bg-obsidian-950/90 border border-white/10 flex items-start gap-3.5">
                      <div className="w-8 h-8 rounded-xl bg-accent text-obsidian-950 font-display font-extrabold text-sm flex items-center justify-center shrink-0 mt-0.5">
                        1
                      </div>
                      <div>
                        <div className="font-display font-bold text-white text-base">
                          1 security risk uncovered
                        </div>
                        <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
                          We check where your client data, shared links, or
                          accounts are exposed.
                        </p>
                      </div>
                    </div>

                    <div className="p-4 rounded-2xl bg-obsidian-950/90 border border-white/10 flex items-start gap-3.5">
                      <div className="w-8 h-8 rounded-xl bg-accent text-obsidian-950 font-display font-extrabold text-sm flex items-center justify-center shrink-0 mt-0.5">
                        1
                      </div>
                      <div>
                        <div className="font-display font-bold text-white text-base">
                          1 quick fix you can apply right away
                        </div>
                        <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
                          A simple, plain-language action step to save time and
                          tighten security this week.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Column: Direct Booking Process (Email, WhatsApp & Socials) */}
                <div className="lg:col-span-6">
                  <div className="rounded-2xl bg-obsidian-950 border border-white/10 p-6 sm:p-8 space-y-6">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-widest text-accent">
                        Simple 1-Step Process
                      </span>
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-white mt-1">
                        How to Book Your Free Check
                      </h3>
                      <p className="text-sm sm:text-base text-slate-300 mt-2 leading-relaxed">
                        No long forms to fill out. Simply{" "}
                        <strong className="text-white">
                          chat me on WhatsApp
                        </strong>{" "}
                        or{" "}
                        <strong className="text-white">send an email</strong>{" "}
                        with your business name and the biggest repetitive task
                        you want to automate, and we&apos;ll lock in a
                        20-minute time slot.
                      </p>
                    </div>

                    {/* Primary Direct Action Buttons */}
                    <div className="grid sm:grid-cols-2 gap-3.5">
                      <a
                        href={quickWhatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2.5 px-5 py-4 rounded-xl bg-accent text-obsidian-950 font-display font-bold text-base hover:bg-accent-light transition-all shadow-accent-glow"
                      >
                        <MessageSquare className="w-5 h-5 fill-obsidian-950" />
                        <span>Chat on WhatsApp</span>
                      </a>

                      <a
                        href={directEmailUrl}
                        className="inline-flex items-center justify-center gap-2.5 px-5 py-4 rounded-xl bg-obsidian-800 hover:bg-obsidian-700 border border-accent/40 text-white font-display font-bold text-base transition-all"
                      >
                        <Mail className="w-5 h-5 text-accent" />
                        <span>Send an Email</span>
                      </a>
                    </div>

                    <div className="p-4 rounded-xl bg-obsidian-900/90 border border-white/10 space-y-2.5 text-xs sm:text-sm">
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-slate-400">WhatsApp:</span>
                        <a
                          href={quickWhatsAppUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-mono font-semibold text-accent-light hover:underline"
                        >
                          0813 371 0146
                        </a>
                      </div>
                      <div className="flex items-center justify-between gap-3 pt-2 border-t border-white/5">
                        <span className="text-slate-400">Direct email:</span>
                        <a
                          href="mailto:madebykubo@gmail.com"
                          className="font-mono font-semibold text-accent-light hover:underline"
                        >
                          madebykubo@gmail.com
                        </a>
                      </div>
                    </div>

                    {/* Social Media Profiles Option */}
                    <div className="pt-5 border-t border-white/10 space-y-3.5">
                      <p className="text-xs sm:text-sm text-slate-400">
                        Prefer social media? You can also reach out directly
                        through any of my profiles:
                      </p>

                      <div className="grid grid-cols-2 gap-2.5">
                        <a
                          href="https://www.linkedin.com/in/bamai-shalom-b13604132"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-between px-4 py-3 rounded-xl bg-obsidian-900 border border-white/10 hover:border-accent/50 text-sm font-medium text-slate-200 hover:text-accent transition-all"
                        >
                          <span>LinkedIn</span>
                          <ExternalLink className="w-4 h-4 text-slate-400" />
                        </a>

                        <a
                          href="https://www.instagram.com/madebykubo"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-between px-4 py-3 rounded-xl bg-obsidian-900 border border-white/10 hover:border-accent/50 text-sm font-medium text-slate-200 hover:text-accent transition-all"
                        >
                          <span>Instagram</span>
                          <ExternalLink className="w-4 h-4 text-slate-400" />
                        </a>

                        <a
                          href="https://www.notion.com/@madebykubo"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-between px-4 py-3 rounded-xl bg-obsidian-900 border border-white/10 hover:border-accent/50 text-sm font-medium text-slate-200 hover:text-accent transition-all"
                        >
                          <span>Notion</span>
                          <ExternalLink className="w-4 h-4 text-slate-400" />
                        </a>

                        <a
                          href="https://youtube.com/@madebykubo"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-between px-4 py-3 rounded-xl bg-obsidian-900 border border-white/10 hover:border-accent/50 text-sm font-medium text-slate-200 hover:text-accent transition-all"
                        >
                          <span>YouTube</span>
                          <ExternalLink className="w-4 h-4 text-slate-400" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* =========================================================
          8. FOOTER SECTION
         ========================================================= */}
      <footer className="border-t border-white/10 bg-obsidian-950 py-14 sm:py-16 relative z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-10 border-b border-white/10">
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <img
                  src="/made-by-kubo-logo.jpg"
                  alt="Made by Kubo Logo"
                  className="w-10 h-10 rounded-full object-cover border border-white/15"
                />
                <span className="font-display font-bold text-xl text-white">
                  Made by Kubo
                </span>
              </div>
              <p className="text-sm text-slate-400">
                Shalom Bamai • Creative Technologist • Made by Kubo, Abuja,
                Nigeria
              </p>
            </div>

            {/* Social & Contact Links */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <a
                href="https://www.linkedin.com/in/bamai-shalom-b13604132"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-obsidian-900 border border-white/10 hover:border-accent/50 text-sm text-slate-200 hover:text-accent transition-all"
              >
                <span>LinkedIn</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://www.notion.com/@madebykubo"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-obsidian-900 border border-white/10 hover:border-accent/50 text-sm text-slate-200 hover:text-accent transition-all"
              >
                <span>Notion</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://www.instagram.com/madebykubo"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-obsidian-900 border border-white/10 hover:border-accent/50 text-sm text-slate-200 hover:text-accent transition-all"
              >
                <span>Instagram</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://youtube.com/@madebykubo"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-obsidian-900 border border-white/10 hover:border-accent/50 text-sm text-slate-200 hover:text-accent transition-all"
              >
                <span>YouTube</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                href="mailto:madebykubo@gmail.com"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-accent/10 border border-accent/30 hover:bg-accent hover:text-obsidian-950 text-sm font-medium text-accent-light transition-all"
              >
                <Mail className="w-4 h-4" />
                <span>madebykubo@gmail.com</span>
              </a>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-6 text-xs text-slate-500">
            <div className="space-y-1 text-center sm:text-left">
              <div>
                © {new Date().getFullYear()} Made by Kubo, Abuja, Nigeria. All
                rights reserved.
              </div>
              <div>
                Designed &amp; built by Shalom Bamai — Security-first AI &amp;
                Notion Systems.
              </div>
            </div>

            {/* Business Card QR Code Quick Access */}
            <div className="flex items-center gap-3 p-2.5 rounded-2xl bg-obsidian-900 border border-white/10">
              <img
                src="/madebykubo-qr-dark.png"
                alt="QR Code for https://madebykubo.vercel.app/"
                className="w-12 h-12 rounded-lg border border-accent/30"
              />
              <div className="text-left pr-2">
                <div className="text-slate-200 font-semibold text-xs">
                  Business Card QR
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <a
                    href="/madebykubo-qr-dark.png"
                    download="madebykubo-qr-dark.png"
                    className="text-[11px] text-accent hover:underline font-medium"
                  >
                    Dark PNG
                  </a>
                  <span className="text-slate-600">•</span>
                  <a
                    href="/madebykubo-qr-print.png"
                    download="madebykubo-qr-print.png"
                    className="text-[11px] text-accent hover:underline font-medium"
                  >
                    Print PNG
                  </a>
                  <span className="text-slate-600">•</span>
                  <a
                    href="/madebykubo-qr.svg"
                    download="madebykubo-qr.svg"
                    className="text-[11px] text-accent hover:underline font-medium"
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
          FLOATING WHATSAPP CTA BUTTON (MOBILE-FIRST QR VISITORS)
         ========================================================= */}
      <a
        href={quickWhatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp for a Free 20-Min Check"
        className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 px-4 py-3.5 rounded-full bg-accent text-obsidian-950 font-display font-bold text-sm shadow-accent-glow hover:bg-accent-light hover:scale-105 transition-all"
      >
        <MessageSquare className="w-5 h-5 fill-obsidian-950" />
        <span className="pr-1">Chat on WhatsApp</span>
      </a>
    </div>
  );
}
