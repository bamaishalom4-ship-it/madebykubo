# Made by Kubo — Shalom Bamai Portfolio Website

A dark, modern, mobile-first single-page portfolio built with **Next.js 14**, **Tailwind CSS**, **Framer Motion**, and **Lucide Icons** for **Shalom Bamai**, founder of **Made by Kubo** (Abuja, Nigeria).

## Quick Start

```bash
# Start development server (on Windows PowerShell if script execution is restricted, use npm.cmd)
npm.cmd run dev
```

Then open `http://localhost:3000` in your browser.

## Key Sections (In Order)

1. **Hero**: 5-second clarity headline, plain-language subtext, `10-15 hrs saved per employee, per week` stat strip, primary & secondary CTAs, and an interactive Before/After operations preview.
2. **Problem / Promise**: 3 core pain points (manual follow-ups, scattered spreadsheets & WhatsApp chaos, unsecured client data) paired with one-line fixes.
3. **Services**: 4 structured cards (AI Automation, Notion Systems, Workflow Automation, Cybersecurity Consultation) with one-sentence definitions, client outcomes, and measurable results.
4. **How It Works**: 4-step visual timeline (`Free 20-min check` → `One-page findings in 48 hours` → `Build and automate` → `Measure the hours saved`).
5. **About Me**: First-person story highlighting Shalom's Cybersecurity B.Tech background, real portrait (`/public/shalom-bamai.png`), and the 3-pillar "Why work with me" list.
6. **Proof**: 3 case study cards (Solo Builders Notion System, Kaftan Fashion Brand WhatsApp AI System, Carpilot Startup Waitlist & Automated Follow-up with `44 sign-ups`) + interactive testimonials slider.
7. **Free Offer / CTA**: "Free Workflow & Security Check" breakdown (`3 time-wasters identified`, `1 security risk`, `1 quick fix`), mobile-friendly booking form, and floating WhatsApp button.
8. **Footer**: Direct links to LinkedIn, Notion, Instagram, YouTube, and Email (`madebykubo@gmail.com`).

## Customization Notes

- **WhatsApp Number**: Open `app/page.tsx` and set `WHATSAPP_NUMBER` at the top of the file (e.g., `"2348012345678"`) so the floating WhatsApp button and form WhatsApp sender route directly to your phone number.
- **Open Graph Image**: Automatically generated at `/opengraph-image` via `app/opengraph-image.tsx` (with static SVG fallback at `/public/og-image.svg`).
