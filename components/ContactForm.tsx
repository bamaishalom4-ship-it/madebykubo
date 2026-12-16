"use client";

import React, { useState } from "react";
import { Mail, MessageSquare } from "lucide-react";

export function ContactForm() {
  const [name, setName] = useState("");
  const [business, setBusiness] = useState("");
  const [task, setTask] = useState("");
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
    if (!name.trim() || !business.trim() || !task.trim()) {
      setErrorMsg(
        "Please fill in your name, business, and biggest repetitive task."
      );
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "contact",
          name,
          business,
          task,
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
      setErrorMsg("Network error. You can message me directly on WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  };

  if (result) {
    return (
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
            <span>Send on WhatsApp</span>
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
            Edit details
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div>
        <label
          htmlFor="contact-name"
          className="block text-sm font-semibold text-ink mb-1.5"
        >
          Your name
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          autoComplete="name"
          required
          placeholder="Amina Bello"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full min-h-[44px] px-3.5 py-2.5 rounded-sm bg-bg border border-line text-ink placeholder:text-muted text-sm sm:text-base"
        />
      </div>

      <div>
        <label
          htmlFor="contact-business"
          className="block text-sm font-semibold text-ink mb-1.5"
        >
          Business
        </label>
        <input
          id="contact-business"
          name="business"
          type="text"
          autoComplete="organization"
          required
          placeholder="Business name or role"
          value={business}
          onChange={(e) => setBusiness(e.target.value)}
          className="w-full min-h-[44px] px-3.5 py-2.5 rounded-sm bg-bg border border-line text-ink placeholder:text-muted text-sm sm:text-base"
        />
      </div>

      <div>
        <label
          htmlFor="contact-task"
          className="block text-sm font-semibold text-ink mb-1.5"
        >
          Biggest repetitive task
        </label>
        <textarea
          id="contact-task"
          name="task"
          rows={3}
          required
          placeholder="Replying to order enquiries on WhatsApp and copying details into sheets"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          className="w-full px-3.5 py-2.5 rounded-sm bg-bg border border-line text-ink placeholder:text-muted text-sm sm:text-base resize-y"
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
        className="kubo-key inline-flex items-center justify-center min-h-[48px] px-6 rounded-sm bg-accent hover:bg-accent-hover disabled:opacity-60 text-white font-semibold text-base min-w-[200px]"
      >
        {submitting ? "Sending..." : "Request free check"}
      </button>
    </form>
  );
}
