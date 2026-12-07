"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  CalendarCheck,
  Check,
  GraduationCap,
  Mail,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Swords,
  Trophy,
} from "lucide-react";
import {
  CONTACT_EMAIL,
  LANDING_COPY,
  type AudienceRoleId,
  type Locale,
  type PillarItem,
} from "@/data/landing-content";
import { Navbar } from "./Navbar";
import { SocialLinks } from "./SocialLinks";
import { WaitlistForm } from "./WaitlistForm";
import { scrollToSection } from "@/lib/smooth-scroll";
import { EASE, Reveal, RevealGroup, RevealItem } from "./motion/Reveal";

const heroContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.15,
    },
  },
};

const heroItem = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: EASE },
  },
};

const heroBg = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.7, ease: EASE },
  },
};

const heroCard = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: EASE, delay: 0.12 },
  },
};

function PillarIcon({ icon }: { icon: PillarItem["icon"] }) {
  const iconClass = "h-6 w-6 text-(--card-accent)";
  switch (icon) {
    case "calendar":
      return <CalendarCheck className={iconClass} />;
    case "trophy":
      return <Trophy className={iconClass} />;
    case "graduation":
      return <GraduationCap className={iconClass} />;
    case "swords":
      return <Swords className={iconClass} />;
    case "shopping-bag":
      return <ShoppingBag className={iconClass} />;
  }
}

function HeroParallaxBackground() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 40]);

  return (
    <motion.div
      ref={ref}
      className="pointer-events-none absolute inset-0 overflow-hidden"
      variants={heroBg}
    >
      {/* Dedicated parallax layer — keeps .hero-stadium-background scale intact */}
      <motion.div className="absolute inset-0" style={{ y }}>
        <Image
          src="/brand/the-90th-football-beyond-the-game-01.png"
          alt=""
          fill
          sizes="100vw"
          className="hero-stadium-background object-cover object-center opacity-45"
          priority
        />
      </motion.div>
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgb(7 25 20 / 78%) 0%, rgb(7 25 20 / 68%) 48%, #071914 100%)",
        }}
      />
      <div
        className="absolute inset-0"
        style={{ background: "var(--gradient-hero)" }}
      />
    </motion.div>
  );
}

export function LandingPage() {
  const [locale, setLocale] = useState<Locale>("ar");
  const [activeTab, setActiveTab] = useState<AudienceRoleId>("players");

  const copy = LANDING_COPY[locale];
  const isRtl = locale === "ar";
  const DirectionalArrow = isRtl ? ArrowLeft : ArrowRight;

  const handleAnchorClick = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (scrollToSection(href)) {
      event.preventDefault();
    }
  };

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = isRtl ? "rtl" : "ltr";
  }, [locale, isRtl]);

  const currentTab =
    copy.audience.tabs.find((tab) => tab.id === activeTab) ?? copy.audience.tabs[0];

  return (
    <div className="min-h-screen flex flex-col bg-(--bg-page) text-(--text-primary)">
      <Navbar
        locale={locale}
        copy={copy.nav}
        onToggleLocale={() => setLocale((prev) => (prev === "ar" ? "en" : "ar"))}
      />

      <main className="flex-1">
        {/* HERO */}
        <section className="relative overflow-hidden border-b border-(--border-default)">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={heroContainer}
          >
            <HeroParallaxBackground />

            <motion.div
              className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-12 lg:px-8"
              variants={heroContainer}
            >
              <motion.div className="lg:col-span-7" variants={heroContainer}>
                <motion.div
                  variants={heroItem}
                  className="inline-flex items-center gap-2 rounded-full border border-(--border-default) bg-(--bg-surface)/90 px-3.5 py-1.5 text-xs font-semibold text-(--text-secondary) backdrop-blur-sm"
                >
                  <Sparkles className="h-3.5 w-3.5 text-(--brand-primary)" />
                  <span>{copy.hero.eyebrow}</span>
                </motion.div>

                <motion.h1
                  variants={heroItem}
                  className="mt-6 text-3xl font-extrabold leading-tight tracking-tight text-(--text-primary) sm:text-5xl"
                >
                  {copy.hero.titleStart}
                  <span className="text-(--brand-primary)">
                    {copy.hero.titleHighlight}
                  </span>
                </motion.h1>

                <motion.p
                  variants={heroItem}
                  className="mt-5 max-w-xl text-base leading-relaxed text-(--text-secondary) sm:text-lg"
                >
                  {copy.hero.subtitle}
                </motion.p>

                <motion.div
                  variants={heroItem}
                  className="mt-8 flex flex-wrap items-center gap-4"
                >
                  <a
                    href="#waitlist"
                    onClick={(e) => handleAnchorClick(e, "#waitlist")}
                    className="cta-primary group inline-flex items-center gap-2 rounded-xl bg-(--action-primary-bg) px-6 py-3.5 text-sm font-bold text-(--action-primary-text) transition hover:bg-(--action-primary-hover)"
                    style={{ boxShadow: "var(--shadow-brand)" }}
                  >
                    <span>{copy.hero.primaryCta}</span>
                    <DirectionalArrow className="cta-arrow h-4 w-4 transition-transform duration-200" />
                  </a>
                  <a
                    href="#pillars"
                    onClick={(e) => handleAnchorClick(e, "#pillars")}
                    className="inline-flex items-center gap-2 rounded-xl border border-(--border-default) bg-(--bg-surface)/85 px-6 py-3.5 text-sm font-semibold text-(--text-primary) backdrop-blur-sm transition hover:bg-(--action-secondary-hover) hover:border-(--border-brand)"
                  >
                    <span>{copy.hero.secondaryCta}</span>
                  </a>
                </motion.div>

                <motion.div
                  variants={heroItem}
                  className="mt-10 grid grid-cols-3 gap-4 border-t border-(--border-default) pt-8"
                >
                  {copy.hero.stats.map((stat) => (
                    <div key={stat.label}>
                      <div className="tabular-nums font-heading text-2xl font-extrabold text-(--text-primary) sm:text-3xl">
                        {stat.value}
                      </div>
                      <div className="mt-1 text-xs leading-snug text-(--text-secondary) sm:text-sm">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </motion.div>
              </motion.div>

              <motion.div className="lg:col-span-5" variants={heroCard}>
                <div
                  className="premium-card relative rounded-2xl border border-(--border-default) bg-(--bg-surface)/90 p-6 backdrop-blur-md"
                  style={{ boxShadow: "var(--shadow-md)" }}
                >
                  <div className="flex flex-col items-center text-center">
                    <div className="h-36 w-36 overflow-hidden rounded-3xl shadow-lg">
                      <Image
                        src="/brand/the-90th-neon-football-emblem.png"
                        alt="The 90th Football Emblem"
                        width={160}
                        height={160}
                        className="h-full w-full object-contain"
                        priority
                      />
                    </div>
                    <p className="mt-4 font-heading text-lg font-extrabold tracking-wider text-(--text-primary)">
                      THE <span className="text-(--brand-primary)">90TH</span>
                    </p>
                    <p className="mt-1 text-xs text-(--text-muted)">
                      {isRtl
                        ? "حجز ملاعب • بطولات • أكاديميات • وديات • متجر رياضي"
                        : "Bookings • Tournaments • Academies • Friendlies • Marketplace"}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-(--border-subtle) bg-(--bg-surface-subtle) px-4 py-3">
                    <div>
                      <p className="text-xs font-medium text-(--text-muted)">
                        {copy.hero.previewSlotLabel}
                      </p>
                      <p className="tabular-nums mt-0.5 text-sm font-bold text-(--text-primary)">
                        {copy.hero.previewSlotTime}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-(--status-success-border) bg-(--status-success-bg) px-3 py-1 text-xs font-semibold text-(--status-success)">
                      <span className="status-pulse h-2 w-2 rounded-full bg-(--status-success)" />
                      {copy.hero.previewStatus}
                    </span>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </section>

        {/* ABOUT / WHO WE ARE */}
        <section
          id="about"
          className="border-b border-(--border-default) bg-(--bg-page-alt) py-16 sm:py-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal className="max-w-3xl">
              <span className="text-xs font-bold uppercase tracking-wider text-(--text-muted)">
                {copy.about.eyebrow}
              </span>
              <h2 className="mt-2 text-2xl font-bold text-(--text-primary) sm:text-4xl">
                {copy.about.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-(--text-secondary)">
                {copy.about.body}
              </p>
            </Reveal>

            <RevealGroup className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {copy.about.cards.map((card) => (
                <RevealItem key={card.title}>
                  <div
                    className="premium-card flex h-full flex-col justify-between rounded-2xl border border-(--card-border) bg-(--card-surface) p-6"
                    style={{ boxShadow: "var(--card-shadow)" }}
                  >
                    <div>
                      <h3 className="text-lg font-bold text-(--card-ink)">
                        {card.title}
                      </h3>
                      <div className="mt-4 rounded-xl border border-(--card-border) bg-(--card-surface-subtle) p-3.5">
                        <span className="inline-block rounded-full bg-[#fee2e2] px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-[#991b1b]">
                          {isRtl ? "الوضع التقليدي" : "Before"}
                        </span>
                        <p className="mt-2 text-sm leading-relaxed text-(--card-ink-secondary)">
                          {card.before}
                        </p>
                      </div>
                    </div>

                    <div className="mt-3 rounded-xl border border-(--card-border-mint) bg-(--card-surface-mint) p-4">
                      <span className="inline-flex items-center gap-1 rounded-full bg-(--card-accent) px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-white">
                        <Check className="h-3 w-3" />
                        <span>{isRtl ? "مع The 90th" : "With The 90th"}</span>
                      </span>
                      <p className="mt-2 text-sm font-semibold leading-relaxed text-(--card-ink)">
                        {card.with90th}
                      </p>
                    </div>
                  </div>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </section>

        {/* 5 CORE PILLARS */}
        <section
          id="pillars"
          className="border-b border-(--border-default) bg-(--bg-page) py-16 sm:py-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal className="mx-auto max-w-3xl text-center">
              <span className="text-xs font-bold uppercase tracking-wider text-(--text-muted)">
                {copy.pillars.eyebrow}
              </span>
              <h2 className="mt-2 text-2xl font-bold text-(--text-primary) sm:text-4xl">
                {copy.pillars.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-(--text-secondary)">
                {copy.pillars.subtitle}
              </p>
            </Reveal>

            <RevealGroup className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-6">
              {copy.pillars.items.map((item, index) => (
                <RevealItem
                  key={item.id}
                  as="article"
                  className={
                    index < 2
                      ? "lg:col-span-3"
                      : "lg:col-span-2"
                  }
                >
                  <div
                    className="premium-card h-full rounded-2xl border border-(--card-border) bg-(--card-surface) p-6 sm:p-8"
                    style={{ boxShadow: "var(--card-shadow)" }}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-(--card-border) bg-(--card-surface-subtle)">
                        <PillarIcon icon={item.icon} />
                      </div>
                      <span className="rounded-full border border-(--card-border) bg-(--card-surface-subtle) px-3 py-1 font-heading text-xs font-bold text-(--card-ink-secondary)">
                        {item.tag}
                      </span>
                    </div>

                    <h3 className="mt-5 text-xl font-bold text-(--card-ink)">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-(--card-ink-secondary)">
                      {item.description}
                    </p>

                    <ul className="mt-5 space-y-2.5 border-t border-(--card-border) pt-5">
                      {item.highlights.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 text-sm font-medium text-(--card-ink)"
                        >
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-(--card-accent)" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </section>

        {/* BUILT FOR EVERY ROLE */}
        <section
          id="roles"
          className="border-b border-(--border-default) bg-(--bg-page-alt) py-16 sm:py-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal className="mx-auto max-w-3xl text-center">
              <span className="text-xs font-bold uppercase tracking-wider text-(--text-muted)">
                {copy.audience.eyebrow}
              </span>
              <h2 className="mt-2 text-2xl font-bold text-(--text-primary) sm:text-4xl">
                {copy.audience.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-(--text-secondary)">
                {copy.audience.subtitle}
              </p>
            </Reveal>

            <Reveal className="mt-10 flex flex-wrap justify-center gap-2.5" delay={0.1}>
              {copy.audience.tabs.map((tab) => {
                const selected = tab.id === activeTab;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition cursor-pointer ${
                      selected
                        ? "bg-(--action-primary-bg) text-(--action-primary-text)"
                        : "border border-(--border-default) bg-(--bg-surface) text-(--text-secondary) hover:border-(--border-brand) hover:text-(--text-primary)"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </Reveal>

            <Reveal className="mt-8" delay={0.15}>
              <div
                className="grid items-center gap-8 rounded-2xl border border-(--card-border) bg-(--card-surface) p-6 sm:p-10 lg:grid-cols-12"
                style={{ boxShadow: "var(--card-shadow)" }}
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={currentTab.id}
                    className="lg:col-span-7"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, ease: EASE }}
                  >
                    <span className="inline-block rounded-full border border-(--card-border-mint) bg-(--card-surface-mint) px-3 py-1 text-xs font-bold text-(--card-accent)">
                      {currentTab.badge}
                    </span>
                    <h3 className="mt-4 text-2xl font-bold text-(--card-ink)">
                      {currentTab.headline}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-(--card-ink-secondary) sm:text-base">
                      {currentTab.summary}
                    </p>

                    <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                      {currentTab.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 rounded-xl border border-(--card-border) bg-(--card-surface-subtle) p-3.5 text-sm font-medium text-(--card-ink)"
                        >
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-(--card-accent)" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </AnimatePresence>

                <div className="lg:col-span-5">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={currentTab.image}
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.28, ease: EASE }}
                      className="relative aspect-video w-full overflow-hidden rounded-2xl border border-(--border-brand)/40 bg-(--bg-page) shadow-lg"
                    >
                      <Image
                        src={currentTab.image}
                        alt={currentTab.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 42vw"
                        className="object-cover object-center"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent"
                      />
                      <div className="pointer-events-none absolute inset-x-4 bottom-3 flex items-center justify-between gap-2">
                        <span className="rounded-full border border-(--card-border-mint) bg-black/70 px-3 py-1 text-xs font-bold text-(--brand-primary) backdrop-blur-sm">
                          {currentTab.label}
                        </span>
                        <span className="font-heading text-[11px] font-bold tracking-wider text-white/80">
                          THE 90TH
                        </span>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* TRUST & ARCHITECTURE */}
        <section
          id="trust"
          className="border-b border-(--border-default) bg-(--bg-page) py-16 sm:py-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal className="max-w-3xl">
              <span className="text-xs font-bold uppercase tracking-wider text-(--text-muted)">
                {copy.trust.eyebrow}
              </span>
              <h2 className="mt-2 text-2xl font-bold text-(--text-primary) sm:text-4xl">
                {copy.trust.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-(--text-secondary)">
                {copy.trust.subtitle}
              </p>
            </Reveal>

            <RevealGroup className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {copy.trust.items.map((item) => (
                <RevealItem key={item.title}>
                  <div
                    className="premium-card h-full rounded-2xl border border-(--card-border) bg-(--card-surface) p-6"
                    style={{ boxShadow: "var(--card-shadow)" }}
                  >
                    <ShieldCheck className="h-7 w-7 text-(--card-accent)" />
                    <h3 className="mt-4 text-base font-bold text-(--card-ink)">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-(--card-ink-secondary)">
                      {item.description}
                    </p>
                  </div>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </section>

        {/* WAITLIST / EARLY ACCESS */}
        <section
          id="waitlist"
          className="relative isolate overflow-hidden bg-(--bg-page) py-16 sm:py-24"
        >
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <Image
              src="/brand/the-90th-stadium-hero.png"
              alt=""
              fill
              sizes="100vw"
              className="object-cover object-center opacity-60"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgb(7 25 20 / 68%) 0%, rgb(7 25 20 / 60%) 52%, rgb(7 25 20 / 80%) 100%)",
              }}
            />
            <div className="pitch-grid-bg absolute inset-0 opacity-30" />
          </div>

          <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <Reveal className="lg:col-span-5">
              <span className="text-xs font-bold uppercase tracking-wider text-(--text-muted)">
                {copy.waitlist.eyebrow}
              </span>
              <h2 className="mt-2 text-2xl font-bold text-(--text-primary) sm:text-4xl">
                {copy.waitlist.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-(--text-secondary)">
                {copy.waitlist.subtitle}
              </p>

              <div className="mt-8 flex items-center gap-4 rounded-2xl border border-(--border-default) bg-(--bg-surface) p-4">
                <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl">
                  <Image
                    src="/brand/the-90th-neon-football-emblem.png"
                    alt="The 90th Football Emblem"
                    width={56}
                    height={56}
                    className="h-full w-full object-contain"
                  />
                </div>
                <div>
                  <p className="font-heading text-sm font-bold text-(--text-primary)">
                    THE 90TH
                  </p>
                  <p className="mt-0.5 text-xs text-(--text-secondary)">
                    {isRtl
                      ? "الويب • الموبايل • لوحة إدارة الملاعب والأكاديميات والمتاجر"
                      : "Web • Mobile • Venue, Academy & Store Operations"}
                  </p>
                </div>
              </div>

              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="mt-4 inline-flex items-center gap-2 rounded-xl border border-(--border-default) bg-(--bg-surface) px-4 py-2.5 text-xs font-semibold text-(--text-secondary) transition hover:border-(--border-brand) hover:text-(--text-link)"
              >
                <Mail className="h-4 w-4 text-(--text-secondary)" />
                <span dir="ltr">{CONTACT_EMAIL}</span>
              </a>
            </Reveal>

            <Reveal className="lg:col-span-7" delay={0.1}>
              <WaitlistForm copy={copy.waitlist} />
            </Reveal>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-(--border-default) bg-(--bg-surface) py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-12">
            <div className="md:col-span-6">
              <div className="flex items-center gap-3">
                <div className="h-11 w-11 overflow-hidden rounded-xl">
                  <Image
                    src="/brand/the-90th-neon-football-emblem.png"
                    alt="The 90th Emblem"
                    width={44}
                    height={44}
                    className="h-full w-full object-contain"
                  />
                </div>
                <span className="font-heading text-lg font-extrabold tracking-wider text-(--text-primary)">
                  THE <span className="text-(--brand-primary)">90TH</span>
                </span>
              </div>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-(--text-secondary)">
                {copy.footer.tagline}
              </p>
              <p className="mt-2 text-xs text-(--text-muted)">
                {copy.footer.ecosystemNote}
              </p>

              <div className="mt-5">
                <p className="mb-2.5 text-xs font-semibold text-(--text-muted)">
                  {copy.footer.followTitle}
                </p>
                <SocialLinks />
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="mt-3 inline-flex items-center gap-2 text-xs font-medium text-(--text-secondary) transition hover:text-(--text-link)"
                >
                  <Mail className="h-3.5 w-3.5 text-(--text-muted)" />
                  <span dir="ltr">{CONTACT_EMAIL}</span>
                </a>
              </div>
            </div>

            <div className="md:col-span-3">
              <h4 className="text-sm font-bold text-(--text-primary)">
                {copy.footer.linksTitle}
              </h4>
              <ul className="mt-3 space-y-2 text-sm text-(--text-secondary)">
                <li>
                  <a
                    href="#about"
                    onClick={(e) => handleAnchorClick(e, "#about")}
                    className="hover:text-(--text-link)"
                  >
                    {copy.nav.about}
                  </a>
                </li>
                <li>
                  <a
                    href="#pillars"
                    onClick={(e) => handleAnchorClick(e, "#pillars")}
                    className="hover:text-(--text-link)"
                  >
                    {copy.nav.pillars}
                  </a>
                </li>
                <li>
                  <a
                    href="#roles"
                    onClick={(e) => handleAnchorClick(e, "#roles")}
                    className="hover:text-(--text-link)"
                  >
                    {copy.nav.roles}
                  </a>
                </li>
                <li>
                  <a
                    href="#waitlist"
                    onClick={(e) => handleAnchorClick(e, "#waitlist")}
                    className="hover:text-(--text-link)"
                  >
                    {copy.nav.cta}
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3">
              <h4 className="text-sm font-bold text-(--text-primary)">
                {copy.footer.pillarsTitle}
              </h4>
              <ul className="mt-3 space-y-2 text-sm text-(--text-secondary)">
                {copy.pillars.items.map((item) => (
                  <li key={item.id}>{item.title}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-10 border-t border-(--border-subtle) pt-6 text-center text-xs text-(--text-muted)">
            © 2026 The 90th. {copy.footer.rights}
          </div>
        </div>
      </footer>
    </div>
  );
}
