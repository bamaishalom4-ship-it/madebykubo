"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, RotateCcw, ArrowUpRight } from "lucide-react";

export interface LeakItem {
  id: string;
  label: string;
  pain: string;
  fix: string;
  hours: number;
}

export const WORKFLOW_LEAKS: LeakItem[] = [
  {
    id: "whatsapp-replies",
    label: "Manual follow-ups",
    pain: "Typing the same WhatsApp replies and reminders by hand all day.",
    fix: "AI replies and scheduled follow-ups send automatically the moment a client writes.",
    hours: 4,
  },
  {
    id: "spreadsheets",
    label: "Scattered spreadsheets",
    pain: "Client orders, tasks, and hiring spread across five tabs and chat threads.",
    fix: "One custom Notion workspace set up in 2 days as your single source of truth.",
    hours: 3,
  },
  {
    id: "client-data",
    label: "Unsecured client data",
    pain: "Shared passwords and open links exposing customer phone numbers and invoices.",
    fix: "Locked team permissions and a 48-hour security check closing every open gap.",
    hours: 2,
  },
  {
    id: "order-photos",
    label: "Lost reference files",
    pain: "Customer photos and briefs buried in chats while clients keep asking for updates.",
    fix: "One WhatsApp flow that saves photos, logs orders, and sends stage updates.",
    hours: 3,
  },
  {
    id: "handoffs",
    label: "Manual tool handoffs",
    pain: "Staff copying details from forms into sheets, then emailing someone else.",
    fix: "Connected workflows that cut 40% of manual steps with zero dropped balls.",
    hours: 2,
  },
  {
    id: "idea-noise",
    label: "Unfiltered project ideas",
    pain: "Time spent building things nobody tested before spending money.",
    fix: "A scoring sheet or waitlist launch that validates demand before full build.",
    hours: 2,
  },
];

interface Props {
  clearedIds: string[];
  onToggleLeak: (id: string) => void;
  onReset: () => void;
  whatsappHref: string;
}

export function WorkflowDiagnosticBoard({
  clearedIds,
  onToggleLeak,
  onReset,
  whatsappHref,
}: Props) {
  const hoursSaved = WORKFLOW_LEAKS.reduce(
    (sum, item) => (clearedIds.includes(item.id) ? sum + item.hours : sum),
    0
  );
  const progressPct = Math.round(
    (clearedIds.length / WORKFLOW_LEAKS.length) * 100
  );

  return (
    <div
      className="bg-workbench-dots rounded-lg border border-line p-4 sm:p-6"
      aria-label="Interactive workflow leak diagnostic"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h2 className="text-base font-bold text-ink leading-snug">
            Tap the bottlenecks happening in your business
          </h2>
          <p className="text-sm text-muted mt-0.5">
            Each tap reveals the Kubo fix and adds up weekly hours reclaimed.
          </p>
        </div>

        {clearedIds.length > 0 && (
          <button
            type="button"
            onClick={onReset}
            className="kubo-key inline-flex items-center gap-1.5 min-h-[44px] px-3 rounded-sm bg-surface border border-line text-sm font-medium text-ink hover:border-line-strong"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Reset</span>
          </button>
        )}
      </div>

      {/* Live readout bar */}
      <div className="rounded-md bg-surface border border-line p-3.5 mb-4">
        <div className="flex items-baseline justify-between gap-4">
          <span className="text-sm font-medium text-muted">
            Estimated time reclaimed
          </span>
          <div className="font-mono text-lg sm:text-xl font-semibold text-ink tabular-nums">
            {hoursSaved > 0 ? `${hoursSaved} hrs / week` : "0 hrs / week"}
          </div>
        </div>
        <div
          className="mt-2.5 h-2 w-full rounded-full bg-recessed overflow-hidden"
          role="progressbar"
          aria-valuenow={progressPct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Workflow bottlenecks flagged"
        >
          <motion.div
            className="h-full bg-accent origin-left"
            initial={false}
            animate={{ scaleX: clearedIds.length / WORKFLOW_LEAKS.length }}
            transition={{ duration: 0.24, ease: [0.2, 0.8, 0.2, 1] }}
          />
        </div>
      </div>

      {/* Tactile 2-column tile board */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {WORKFLOW_LEAKS.map((item) => {
          const isFixed = clearedIds.includes(item.id);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onToggleLeak(item.id)}
              aria-pressed={isFixed}
              className={`kubo-key text-left min-h-[112px] p-3.5 rounded-md border flex flex-col justify-between ${
                isFixed
                  ? "bg-success-bg border-success text-ink"
                  : "bg-surface border-line hover:border-line-strong text-ink"
              }`}
            >
              <div className="flex items-start justify-between gap-2 w-full">
                <span className="font-semibold text-sm leading-snug text-ink">
                  {item.label}
                </span>
                <span
                  className={`font-mono text-xs font-medium px-2 py-0.5 rounded-sm shrink-0 tabular-nums ${
                    isFixed
                      ? "bg-surface text-success border border-success"
                      : "bg-danger-bg text-danger"
                  }`}
                >
                  {isFixed ? (
                    <span className="inline-flex items-center gap-1">
                      <Check className="w-3 h-3" aria-hidden="true" />+{item.hours}h
                    </span>
                  ) : (
                    `-${item.hours}h/wk`
                  )}
                </span>
              </div>

              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={isFixed ? "fix" : "pain"}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18, ease: [0.2, 0.8, 0.2, 1] }}
                  className={`text-xs leading-relaxed mt-2 ${
                    isFixed ? "text-success font-medium" : "text-muted"
                  }`}
                >
                  {isFixed ? item.fix : item.pain}
                </motion.p>
              </AnimatePresence>
            </button>
          );
        })}
      </div>

      {/* Unlockable direct WhatsApp action once bottlenecks are flagged */}
      <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-line">
        <p className="text-xs text-muted tabular-nums">
          {clearedIds.length === 0
            ? "Tap any tile above to see how we fix it."
            : `${clearedIds.length} of ${WORKFLOW_LEAKS.length} flagged. Your selection is saved for your WhatsApp check.`}
        </p>
        {clearedIds.length >= 1 && (
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="kubo-key inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-sm bg-accent hover:bg-accent-hover text-white text-sm font-semibold shrink-0"
          >
            <span>Send this list on WhatsApp</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        )}
      </div>
    </div>
  );
}
