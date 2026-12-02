"use client";

import { useState } from "react";
import Image from "next/image";
import { Globe, Menu, X } from "lucide-react";
import type { LandingCopy, Locale } from "@/data/landing-content";

interface NavbarProps {
  locale: Locale;
  copy: LandingCopy["nav"];
  onToggleLocale: () => void;
}

export function Navbar({ locale, copy, onToggleLocale }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const links = [
    { href: "#about", label: copy.about },
    { href: "#pillars", label: copy.pillars },
    { href: "#roles", label: copy.roles },
    { href: "#trust", label: copy.trust },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-(--border-default) bg-(--nav-bg) backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a
          href="#"
          className="flex items-center gap-3 rounded-lg"
        >
          <div className="h-10 w-10 overflow-hidden rounded-xl border border-(--border-brand) bg-(--bg-surface)">
            <Image
              src="/brand/the-90th-badge-neon.png"
              alt="The 90th Emblem"
              width={40}
              height={40}
              className="h-full w-full scale-[1.09] object-cover"
              priority
            />
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-heading text-base font-extrabold tracking-wider text-(--text-primary)">
              THE <span className="text-(--brand-primary)">90TH</span>
            </span>
            <span className="text-[11px] font-medium text-(--text-muted)">
              {locale === "ar" ? "منصة كرة القدم" : "Football Ecosystem"}
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-(--text-secondary) transition-colors hover:text-(--text-link)"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <button
            type="button"
            onClick={onToggleLocale}
            aria-label="Toggle language"
            className="inline-flex items-center gap-1.5 rounded-lg border border-(--border-default) bg-(--action-secondary-bg) px-3 py-2 text-xs font-semibold text-(--text-primary) transition hover:bg-(--action-secondary-hover) hover:border-(--border-brand) cursor-pointer"
          >
            <Globe className="h-3.5 w-3.5 text-(--brand-primary)" />
            <span>{copy.switchLangLabel}</span>
          </button>

          <a
            href="#waitlist"
            className="rounded-xl bg-(--action-primary-bg) px-4 py-2 text-sm font-bold text-(--action-primary-text) transition hover:bg-(--action-primary-hover)"
            style={{ boxShadow: "var(--shadow-brand)" }}
          >
            {copy.cta}
          </a>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={onToggleLocale}
            aria-label="Toggle language"
            className="inline-flex items-center gap-1 rounded-lg border border-(--border-default) bg-(--action-secondary-bg) px-2.5 py-1.5 text-xs font-semibold text-(--text-primary) cursor-pointer"
          >
            <Globe className="h-3.5 w-3.5 text-(--brand-primary)" />
            <span>{copy.switchLangLabel}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className="rounded-lg border border-(--border-default) p-2 text-(--text-primary) hover:border-(--border-brand) hover:text-(--text-link) cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-(--border-default) bg-(--bg-surface) px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-3">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-2 py-1.5 text-sm font-medium text-(--text-secondary) hover:bg-(--bg-surface-subtle) hover:text-(--text-link)"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#waitlist"
              onClick={() => setMobileOpen(false)}
              className="mt-2 rounded-xl bg-(--action-primary-bg) px-4 py-2.5 text-center text-sm font-bold text-(--action-primary-text) transition hover:bg-(--action-primary-hover)"
            >
              {copy.cta}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
