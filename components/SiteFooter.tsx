import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import {
  CONTACT_EMAIL,
  NAV_LINKS,
  SOCIAL_PROFILES,
  GAMES_CATALOG,
  buildEmailUrl,
} from "@/lib/site";

export function SiteFooter() {
  const emailHref = buildEmailUrl();

  return (
    <footer className="console-zone bg-console-bg text-console-text pt-14 pb-24 md:pb-16">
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
              Shalom Bamai, Abuja, Nigeria. WhatsApp and workflow automation,
              Notion systems, small business security checks, and engagement
              games.
            </p>
          </div>

          <div className="md:col-span-2 space-y-2.5">
            <h2 className="font-mono text-xs font-semibold text-console-muted">
              Pages
            </h2>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/"
                  className="text-console-text hover:text-console-accent inline-flex items-center gap-1"
                >
                  <span>Home</span>
                </Link>
              </li>
              {NAV_LINKS.map((item) => (
                <React.Fragment key={item.href}>
                  <li>
                    <Link
                      href={item.href}
                      className="text-console-text hover:text-console-accent inline-flex items-center gap-1"
                    >
                      <span>{item.label}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </li>
                  {item.href === "/games" && (
                    <li>
                      <Link
                        href="/partners"
                        className="text-console-text hover:text-console-accent inline-flex items-center gap-1"
                      >
                        <span>Partners</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    </li>
                  )}
                </React.Fragment>
              ))}
              <li>
                <Link
                  href="/guides"
                  className="text-console-text hover:text-console-accent inline-flex items-center gap-1"
                >
                  <span>Guides</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </li>
              <li>
                <Link
                  href="/whatsapp-automation-nigeria"
                  className="text-console-text hover:text-console-accent inline-flex items-center gap-1"
                >
                  <span>WhatsApp Automation</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </li>
              <li>
                <Link
                  href="/notion-setup"
                  className="text-console-text hover:text-console-accent inline-flex items-center gap-1"
                >
                  <span>Notion Setup</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </li>
              <li>
                <Link
                  href="/cybersecurity-check-abuja"
                  className="text-console-text hover:text-console-accent inline-flex items-center gap-1"
                >
                  <span>Security Check</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-2.5">
            <h2 className="font-mono text-xs font-semibold text-console-muted">
              Live work and games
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
              {GAMES_CATALOG.map((game) => (
                <li key={game.id}>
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

          <div className="md:col-span-3 space-y-2.5">
            <h2 className="font-mono text-xs font-semibold text-console-muted">
              Socials and email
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
                href={emailHref}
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
              alt="QR code for www.madebykubo.com"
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
  );
}
