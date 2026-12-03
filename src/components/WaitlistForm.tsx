"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Loader2, Lock } from "lucide-react";
import type { LandingCopy, WaitlistRole } from "@/data/landing-content";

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
        const data = (await response.json().catch(() => null)) as { message?: string } | null;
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

  if (submitted) {
    return (
      <div
        className="rounded-2xl border border-(--border-brand) bg-(--bg-surface) p-8 text-center"
        style={{ boxShadow: "var(--shadow-md)" }}
      >
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-(--status-success-border) bg-(--status-success-bg) text-(--status-success)">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <h3 className="text-xl font-bold text-(--text-primary)">{copy.successTitle}</h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-(--text-secondary)">
          {copy.successBody}
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-6 rounded-xl border border-(--border-brand) bg-(--bg-surface-subtle) px-5 py-2.5 text-sm font-semibold text-(--text-link) transition hover:bg-(--action-primary-bg) hover:text-(--action-primary-text) cursor-pointer"
        >
          {copy.submitAnother}
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-(--border-default) bg-(--bg-surface) p-6 sm:p-8"
      style={{ boxShadow: "var(--shadow-md)" }}
      noValidate
    >
      <div>
        <label className="block text-sm font-semibold text-(--text-primary)">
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
                    ? "border border-(--border-brand) bg-(--bg-surface-elevated) text-(--text-primary)"
                    : "border border-(--border-default) bg-(--action-secondary-bg) text-(--text-secondary) hover:bg-(--action-secondary-hover) hover:text-(--text-primary)"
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
          <label htmlFor="waitlist-name" className="block text-xs font-semibold text-(--text-secondary)">
            {copy.nameLabel} *
          </label>
          <input
            id="waitlist-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={copy.namePlaceholder}
            required
            className="mt-1.5 w-full rounded-xl border border-(--border-default) bg-(--bg-surface-subtle) px-3.5 py-2.5 text-sm text-(--text-primary) placeholder:text-(--text-muted) focus:border-(--border-focus) focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="waitlist-contact" className="block text-xs font-semibold text-(--text-secondary)">
            {copy.contactLabel} *
          </label>
          <input
            id="waitlist-contact"
            type="text"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            placeholder={copy.contactPlaceholder}
            required
            className="mt-1.5 w-full rounded-xl border border-(--border-default) bg-(--bg-surface-subtle) px-3.5 py-2.5 text-sm text-(--text-primary) placeholder:text-(--text-muted) focus:border-(--border-focus) focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="waitlist-city" className="block text-xs font-semibold text-(--text-secondary)">
          {copy.cityLabel} *
        </label>
        <input
          id="waitlist-city"
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder={copy.cityPlaceholder}
          required
          className="mt-1.5 w-full rounded-xl border border-(--border-default) bg-(--bg-surface-subtle) px-3.5 py-2.5 text-sm text-(--text-primary) placeholder:text-(--text-muted) focus:border-(--border-focus) focus:outline-none"
        />
      </div>

      <div className="mt-4">
        <label htmlFor="waitlist-notes" className="block text-xs font-semibold text-(--text-secondary)">
          {copy.notesLabel}
        </label>
        <textarea
          id="waitlist-notes"
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder={copy.notesPlaceholder}
          className="mt-1.5 w-full rounded-xl border border-(--border-default) bg-(--bg-surface-subtle) px-3.5 py-2.5 text-sm text-(--text-primary) placeholder:text-(--text-muted) focus:border-(--border-focus) focus:outline-none"
        />
      </div>

      {error && (
        <p className="mt-4 rounded-lg border border-(--status-danger-border) bg-(--status-danger-bg) px-3 py-2 text-xs font-medium text-(--status-danger)">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-(--action-primary-bg) px-6 py-3 text-sm font-bold text-(--action-primary-text) transition hover:bg-(--action-primary-hover) disabled:opacity-60 cursor-pointer"
        style={{ boxShadow: "var(--shadow-brand)" }}
      >
        {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
        <span>{submitting ? copy.submitting : copy.submit}</span>
      </button>

      <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-xs text-(--text-muted)">
        <Lock className="h-3.5 w-3.5 text-(--text-muted)" />
        <span>{copy.privacyNote}</span>
      </p>
    </form>
  );
}
