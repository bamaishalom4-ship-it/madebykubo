"use client";

import React, { useState } from "react";
import { Mail, MessageSquare } from "lucide-react";

const ROLE_OPTIONS = [
  "Brand",
  "Website or app",
  "Photographer or creator",
  "Publisher or agency",
] as const;

const GAME_OPTIONS = [
  "TileCraft",
  "BrainSweep",
  "Stack Four",
  "Not sure",
] as const;

export const PARTNERS_EMAIL_URL =
  "mailto:hello@madebykubo.com?subject=Game%20partnership";
export const PARTNERS_WHATSAPP_URL =
  "https://wa.me/2348133710146?text=Hi%20Shalom%2C%20I%27m%20getting%20in%20touch%20about%20a%20game%20partnership.";

export function PartnerInquiryForm() {
  const [role, setRole] = useState<string>(ROLE_OPTIONS[0]);
  const [game, setGame] = useState<string>(GAME_OPTIONS[0]);
  const [goal, setGoal] = useState("");
  const [contact, setContact] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [result, setResult] = useState<{
    message: string;
    whatsappUrl: string;
    mailtoUrl: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    if (!role.trim() || !game.trim() || !goal.trim() || !contact.trim()) {
      setErrorMsg(
        "Please fill in what you want to achieve and your contact details."
      );
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "game-partnership",
          role,
          game,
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
    <div className="space-y-5">
      {!result ? (
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <fieldset className="space-y-2">
            <legend className="block text-sm font-semibold text-ink">
              I am a
            </legend>
            <div className="flex flex-wrap gap-2">
              {ROLE_OPTIONS.map((option) => {
                const checked = role === option;
                const id = `partner-role-${option
                  .toLowerCase()
                  .replace(/[^a-z0-9]+/g, "-")}`;
                return (
                  <label
                    key={option}
                    htmlFor={id}
                    className={`kubo-key inline-flex items-center min-h-[40px] px-3.5 py-1.5 rounded-full border text-sm font-medium cursor-pointer focus-within:outline focus-within:outline-2 focus-within:outline-accent focus-within:outline-offset-2 ${
                      checked
                        ? "bg-highlight-bg border-accent text-accent font-semibold"
                        : "bg-bg border-line text-muted hover:border-line-strong hover:text-ink"
                    }`}
                  >
                    <input
                      id={id}
                      type="radio"
                      name="role"
                      value={option}
                      checked={checked}
                      onChange={() => setRole(option)}
                      className="sr-only"
                    />
                    <span>{option}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          <fieldset className="space-y-2">
            <legend className="block text-sm font-semibold text-ink">
              Which game
            </legend>
            <div className="flex flex-wrap gap-2">
              {GAME_OPTIONS.map((option) => {
                const checked = game === option;
                const id = `partner-game-${option
                  .toLowerCase()
                  .replace(/[^a-z0-9]+/g, "-")}`;
                return (
                  <label
                    key={option}
                    htmlFor={id}
                    className={`kubo-key inline-flex items-center min-h-[40px] px-3.5 py-1.5 rounded-full border text-sm font-medium cursor-pointer focus-within:outline focus-within:outline-2 focus-within:outline-accent focus-within:outline-offset-2 ${
                      checked
                        ? "bg-highlight-bg border-accent text-accent font-semibold"
                        : "bg-bg border-line text-muted hover:border-line-strong hover:text-ink"
                    }`}
                  >
                    <input
                      id={id}
                      type="radio"
                      name="game"
                      value={option}
                      checked={checked}
                      onChange={() => setGame(option)}
                      className="sr-only"
                    />
                    <span>{option}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          <div>
            <label
              htmlFor="partner-goal"
              className="block text-sm font-semibold text-ink mb-1.5"
            >
              What you want to achieve
            </label>
            <textarea
              id="partner-goal"
              name="goal"
              rows={3}
              required
              placeholder="Campaign, audience and timing"
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-sm bg-bg border border-line text-ink placeholder:text-muted text-sm sm:text-base resize-y"
            />
          </div>

          <div>
            <label
              htmlFor="partner-contact"
              className="block text-sm font-semibold text-ink mb-1.5"
            >
              Contact (email or WhatsApp)
            </label>
            <input
              id="partner-contact"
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
            className="kubo-key inline-flex items-center justify-center min-h-[48px] px-6 rounded-sm bg-accent hover:bg-accent-hover disabled:opacity-60 text-white font-semibold text-base"
          >
            {submitting ? "Sending..." : "Send partnership request"}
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

      <div className="pt-2 space-y-1 text-sm text-muted">
        <p>
          Or email{" "}
          <a
            href={PARTNERS_EMAIL_URL}
            className="font-mono font-medium text-ink hover:text-accent underline underline-offset-2 whitespace-nowrap"
          >
            hello@madebykubo.com
          </a>
          .
        </p>
        <p>
          WhatsApp{" "}
          <a
            href={PARTNERS_WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono font-medium text-ink hover:text-accent underline underline-offset-2 whitespace-nowrap tabular-nums"
          >
            +234 813 371 0146
          </a>
          .
        </p>
      </div>
    </div>
  );
}
