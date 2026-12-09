"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { Globe, Menu, UserPlus, X } from "lucide-react";
import type { LandingCopy, Locale } from "@/data/landing-content";
import { scrollToSection } from "@/lib/smooth-scroll";
import { EASE } from "./motion/Reveal";

interface NavbarProps {
  locale: Locale;
  copy: LandingCopy["nav"];
  onToggleLocale: () => void;
}

const SCROLL_THRESHOLD = 10;
const TOP_RESTORE = 24;

export function Navbar({ locale, copy, onToggleLocale }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);
  const mobileNavRef = useRef<HTMLDivElement>(null);

  const handleNavClick = (
    event: MouseEvent<HTMLAnchorElement>,
    href: string,
    closeMobile = false,
  ) => {
    const collapseOffsetPx = closeMobile
      ? (mobileNavRef.current?.offsetHeight ?? 0)
      : 0;
    if (closeMobile) {
      setMobileOpen(false);
    }
    if (scrollToSection(href, { collapseOffsetPx })) {
      event.preventDefault();
    }
  };

  useEffect(() => {
    lastScrollY.current = window.scrollY;

    const onScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollY.current;

      if (currentY <= TOP_RESTORE) {
        setHidden(false);
        lastScrollY.current = currentY;
        return;
      }

      if (Math.abs(delta) < SCROLL_THRESHOLD) {
        return;
      }

      setHidden(delta > 0);
      lastScrollY.current = currentY;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Never hide while the mobile menu is open
  const shouldHide = hidden && !mobileOpen;

  const links = [
    { href: "#about", label: copy.about },
    { href: "#pillars", label: copy.pillars },
    { href: "#roles", label: copy.roles },
    { href: "#trust", label: copy.trust },
  ];

  return (
    <motion.header
      data-nav-hidden={shouldHide ? "true" : "false"}
      className="sticky top-0 z-40 border-b border-(--border-default) bg-(--nav-bg) backdrop-blur-md"
      initial={false}
      animate={{ y: shouldHide ? "-100%" : "0%" }}
      transition={{ duration: 0.28, ease: EASE }}
    >
      <div
        data-navbar-bar
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8"
      >
        <a
          href="#"
          onClick={(e) => handleNavClick(e, "#", mobileOpen)}
          className="flex items-center gap-3 rounded-lg"
        >
          <div className="h-10 w-10 overflow-hidden rounded-xl">
            <Image
              src="/brand/the-90th-neon-football-emblem.png"
              alt="The 90th Emblem"
              width={40}
              height={40}
              className="h-full w-full object-contain"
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
              onClick={(e) => handleNavClick(e, link.href)}
              className="nav-link text-sm font-medium text-(--text-secondary) transition-colors hover:text-(--text-link)"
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
            className="inline-flex items-center gap-1.5 rounded-lg border border-(--border-default) bg-(--action-secondary-bg) px-3 py-2 text-xs font-semibold text-(--text-primary) transition hover:bg-(--action-secondary-hover) cursor-pointer"
          >
            <Globe className="h-3.5 w-3.5 text-(--text-secondary)" />
            <span>{copy.switchLangLabel}</span>
          </button>
          <a
            href="https://forms.gle/HUYueseDbNX4oQtu6"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={copy.cta}
            className="inline-flex items-center gap-1.5 rounded-lg bg-(--action-primary-bg) px-4 py-2 text-sm font-semibold text-(--action-primary-text) transition hover:brightness-110"
          >
            {copy.cta}
            <UserPlus aria-hidden="true" className="h-4 w-4 shrink-0" />
          </a>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={onToggleLocale}
            aria-label="Toggle language"
            className="inline-flex items-center gap-1 rounded-lg border border-(--border-default) bg-(--action-secondary-bg) px-2.5 py-1.5 text-xs font-semibold text-(--text-primary) cursor-pointer"
          >
            <Globe className="h-3.5 w-3.5 text-(--text-secondary)" />
            <span>{copy.switchLangLabel}</span>
          </button>

          <a
            href="https://forms.gle/HUYueseDbNX4oQtu6"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={copy.cta}
            className="inline-flex items-center gap-1 rounded-lg bg-(--action-primary-bg) px-2.5 py-1.5 text-xs font-semibold text-(--action-primary-text) transition hover:brightness-110"
          >
            {copy.ctaShort}
            <UserPlus aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            className="rounded-lg border border-(--border-default) p-2 text-(--text-primary) hover:border-(--border-brand) hover:text-(--text-link) cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {mobileOpen && (
          <motion.div
            ref={mobileNavRef}
            key="mobile-nav"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: EASE }}
            className="overflow-hidden border-t border-(--border-default) bg-(--bg-surface) md:hidden"
          >
            <nav className="flex flex-col gap-3 px-4 py-4">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href, true)}
                  className="rounded-lg px-2 py-1.5 text-sm font-medium text-(--text-secondary) hover:bg-(--bg-surface-subtle) hover:text-(--text-link)"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
