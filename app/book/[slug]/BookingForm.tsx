"use client";

import { useState } from "react";
import {
  BUDGET_RANGES,
  TIMELINES,
  bookingInputSchema,
} from "@/lib/validation";

type Props = {
  slug: string;
  startsAt: string;
  heading: string;
  time: string;
};

type FieldErrors = Partial<Record<string, string[]>>;

const INPUT =
  "w-full rounded-md border border-field bg-surface px-3 py-2.5 text-ink transition-colors aria-[invalid=true]:border-danger";

export function BookingForm({ slug, startsAt, heading, time }: Props) {
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(null);

    const form = new FormData(event.currentTarget);
    const candidate = {
      slug,
      startsAt,
      name: form.get("name"),
      email: form.get("email"),
      projectDescription: form.get("projectDescription"),
      budgetRange: form.get("budgetRange"),
      timeline: form.get("timeline"),
    };

    const parsed = bookingInputSchema.safeParse(candidate);

    if (!parsed.success) {
      setErrors(parsed.error.flatten().fieldErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);
    let isRedirecting = false;

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      if (response.status === 429) {
        setFormError("Too many attempts. Please wait a few minutes and try again.");
        return;
      }

      if (response.status === 409) {
        setFormError("That time was just booked. Please pick another slot.");
        return;
      }

      if (!response.ok) throw new Error("Request failed");

      const data = await response.json();
      if (typeof data.url !== "string") throw new Error("No checkout URL");

      isRedirecting = true;
      window.location.assign(data.url);
    } catch {
      setFormError("Something went wrong. Please try again.");
    } finally {
      // While the browser leaves for Stripe, keep the button disabled so it can't be clicked twice.
      if (!isRedirecting) setIsSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      aria-labelledby="booking-form-title"
      className="mt-12 border-t border-line pt-10"
    >
      <h2
        id="booking-form-title"
        className="text-xl font-semibold tracking-tight text-ink"
      >
        Your details
      </h2>
      <p className="mt-1 text-sm text-muted">
        The consultant reads this before the call.
      </p>

      <div className="mt-6 rounded-lg border border-accent/40 bg-accent/10 px-4 py-3">
        <p className="text-sm text-muted">Selected time</p>
        <p className="mt-0.5 font-medium text-ink">
          {heading} at {time}
        </p>
      </div>

      <div className="mt-6 space-y-5">
        <Field name="name" label="Your name" error={errors.name}>
          <input
            {...fieldProps("name", errors.name)}
            type="text"
            autoComplete="name"
            maxLength={100}
            required
            className={INPUT}
          />
        </Field>

        <Field name="email" label="Email" error={errors.email}>
          <input
            {...fieldProps("email", errors.email)}
            type="email"
            autoComplete="email"
            maxLength={254}
            required
            className={INPUT}
          />
        </Field>

        <Field
          name="projectDescription"
          label="What's the project?"
          error={errors.projectDescription}
        >
          <textarea
            {...fieldProps("projectDescription", errors.projectDescription)}
            rows={4}
            maxLength={2000}
            required
            className={`${INPUT} resize-y`}
          />
        </Field>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field name="budgetRange" label="Budget range" error={errors.budgetRange}>
            <select
              {...fieldProps("budgetRange", errors.budgetRange)}
              required
              defaultValue=""
              className={INPUT}
            >
              <option value="" disabled>
                Select…
              </option>
              {BUDGET_RANGES.map((value) => (
                <option key={value} value={value}>
                  {value}
                </option>
              ))}
            </select>
          </Field>

          <Field name="timeline" label="Timeline" error={errors.timeline}>
            <select
              {...fieldProps("timeline", errors.timeline)}
              required
              defaultValue=""
              className={INPUT}
            >
              <option value="" disabled>
                Select…
              </option>
              {TIMELINES.map((value) => (
                <option key={value} value={value}>
                  {value}
                </option>
              ))}
            </select>
          </Field>
        </div>
      </div>

      {formError && (
        <p
          role="alert"
          className="mt-6 rounded-md border border-danger/30 bg-danger/10 px-4 py-3 text-sm text-danger"
        >
          {formError}
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-6 w-full rounded-md bg-accent px-4 py-3 font-medium text-on-accent transition-colors hover:bg-accent/90 disabled:cursor-wait disabled:opacity-60"
      >
        {isSubmitting ? "Holding your time…" : "Continue to payment"}
      </button>
      <p className="mt-3 text-center text-xs text-muted">
        You&apos;ll pay on Stripe&apos;s secure page. Your time is held for 30
        minutes while you do.
      </p>
    </form>
  );
}

/** The id that links a field's label, input and error message. */
function fieldId(name: string) {
  return `booking-${name}`;
}

/** Connects an input to its label and error message, so screen readers announce both. */
function fieldProps(name: string, error?: string[]) {
  return {
    id: fieldId(name),
    name,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? `${fieldId(name)}-error` : undefined,
  };
}

function Field({
  name,
  label,
  error,
  children,
}: {
  name: string;
  label: string;
  error?: string[];
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={fieldId(name)}
        className="mb-1.5 block text-sm font-medium text-ink"
      >
        {label}
      </label>
      {children}
      {error && (
        <p id={`${fieldId(name)}-error`} className="mt-1.5 text-sm text-danger">
          {error[0]}
        </p>
      )}
    </div>
  );
}