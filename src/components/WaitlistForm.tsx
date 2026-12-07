"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, Loader2, Lock } from "lucide-react";
import type { LandingCopy, WaitlistRole } from "@/data/landing-content";
import { EASE } from "./motion/Reveal";

interface WaitlistFormProps {
  copy: LandingCopy["waitlist"];
}

export function WaitlistForm({ copy }: WaitlistFormProps) {
  const [role, setRole] = useState<WaitlistRole>("pitch_owner");
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [city, setCity] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (!name.trim() || !contact.trim() || !city.trim()) {
      setError(copy.validationError);
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          role,
          name: name.trim(),
          contact: contact.trim(),
          city: city.trim(),
          notes: notes.trim(),
        }),
      });

      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as {
          message?: string;
        } | null;
        throw new Error(data?.message || copy.validationError);
      }

      setSubmitted(true);
      setName("");
      setContact("");
      setCity("");
      setNotes("");
    } catch (err) {
      setError(err instanceof Error ? err.message : copy.validationError);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AnimatePresence mode="wait" initial={false}>
      {submitted ? (
        <motion.div
          key="success"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.35, ease: EASE }}
          className="rounded-2xl border border-(--card-border) bg-(--card-surface) p-8 text-center"
          style={{ boxShadow: "var(--card-shadow)" }}
        >
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-(--card-border-mint) bg-(--card-surface-mint) text-(--card-accent)">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <h3 className="text-xl font-bold text-(--card-ink)">{copy.successTitle}</h3>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-(--card-ink-secondary)">
            {copy.successBody}
          </p>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="cta-primary mt-6 rounded-xl bg-(--action-primary-bg) px-5 py-2.5 text-sm font-semibold text-(--action-primary-text) transition hover:opacity-90 cursor-pointer"
          >
            {copy.submitAnother}
          </button>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3, ease: EASE }}
          onSubmit={handleSubmit}
          className="rounded-2xl border border-(--card-border) bg-(--card-surface) p-6 sm:p-8"
          style={{ boxShadow: "var(--card-shadow)" }}
          noValidate
        >
          <div>
            <label className="block text-sm font-bold text-(--card-ink)">
              {copy.rolesLabel}
            </label>
            <div className="mt-3 flex flex-wrap gap-2">
              {copy.roles.map((item) => {
                const active = item.id === role;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setRole(item.id)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer sm:text-sm ${
                      active
                        ? "bg-(--action-primary-bg) text-(--action-primary-text)"
                        : "border border-(--card-border) bg-(--card-surface-subtle) text-(--card-ink-secondary) hover:border-(--card-accent) hover:text-(--card-ink)"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="waitlist-name"
                className="block text-xs font-bold text-(--card-ink-secondary)"
              >
                {copy.nameLabel} *
              </label>
              <input
                id="waitlist-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={copy.namePlaceholder}
                required
                className="mt-1.5 w-full rounded-xl border border-(--card-border) bg-(--card-surface-subtle) px-3.5 py-2.5 text-sm text-(--card-ink) placeholder:text-(--card-ink-muted) focus:border-(--card-accent) focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="waitlist-contact"
                className="block text-xs font-bold text-(--card-ink-secondary)"
              >
                {copy.contactLabel} *
              </label>
              <input
                id="waitlist-contact"
                type="text"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder={copy.contactPlaceholder}
                required
                className="mt-1.5 w-full rounded-xl border border-(--card-border) bg-(--card-surface-subtle) px-3.5 py-2.5 text-sm text-(--card-ink) placeholder:text-(--card-ink-muted) focus:border-(--card-accent) focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-4">
            <label
              htmlFor="waitlist-city"
              className="block text-xs font-bold text-(--card-ink-secondary)"
            >
              {copy.cityLabel} *
            </label>
            <input
              id="waitlist-city"
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder={copy.cityPlaceholder}
              required
              className="mt-1.5 w-full rounded-xl border border-(--card-border) bg-(--card-surface-subtle) px-3.5 py-2.5 text-sm text-(--card-ink) placeholder:text-(--card-ink-muted) focus:border-(--card-accent) focus:outline-none"
            />
          </div>

          <div className="mt-4">
            <label
              htmlFor="waitlist-notes"
              className="block text-xs font-bold text-(--card-ink-secondary)"
            >
              {copy.notesLabel}
            </label>
            <textarea
              id="waitlist-notes"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={copy.notesPlaceholder}
              className="mt-1.5 w-full rounded-xl border border-(--card-border) bg-(--card-surface-subtle) px-3.5 py-2.5 text-sm text-(--card-ink) placeholder:text-(--card-ink-muted) focus:border-(--card-accent) focus:outline-none"
            />
          </div>

          {error && (
            <p className="mt-4 rounded-lg border border-[#fca5a5] bg-[#fee2e2] px-3 py-2 text-xs font-semibold text-[#991b1b]">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="cta-primary mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-(--action-primary-bg) px-6 py-3 text-sm font-bold text-(--action-primary-text) transition hover:bg-(--action-primary-hover) disabled:opacity-60 cursor-pointer"
            style={{ boxShadow: "var(--shadow-brand)" }}
          >
            {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
            <span>{submitting ? copy.submitting : copy.submit}</span>
          </button>

          <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-xs text-(--card-ink-muted)">
            <Lock className="h-3.5 w-3.5 text-(--card-ink-muted)" />
            <span>{copy.privacyNote}</span>
          </p>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
