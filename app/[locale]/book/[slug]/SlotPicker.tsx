"use client";

import { useState } from "react";
import {
  groupSlotsByDay,
  weekLabel,
  weekRangeUtc,
  type SlotDTO,
} from "@/lib/display";
import { BookingForm } from "./BookingForm";

const MAX_WEEKS_AHEAD = 8;

const WEEK_BUTTON =
  "rounded-md border border-line px-3 py-1.5 text-sm font-medium text-ink transition-colors hover:bg-surface disabled:pointer-events-none disabled:opacity-40";

type Props = {
  slug: string;
  timezone: string;
  initialSlots: SlotDTO[];
};

export function SlotPicker({ slug, timezone, initialSlots }: Props) {
  const [weekOffset, setWeekOffset] = useState(0);
  const [slots, setSlots] = useState<SlotDTO[]>(initialSlots);
  const [selected, setSelected] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function goToWeek(offset: number) {
    setIsLoading(true);
    setError(null);

    try {
      const { rangeStart, rangeEnd } = weekRangeUtc(timezone, offset);
      const query = new URLSearchParams({
        slug,
        from: rangeStart.toISOString(),
        to: rangeEnd.toISOString(),
      });

      const response = await fetch(`/api/availability?${query}`);
      if (!response.ok) throw new Error("Request failed");

      const data = await response.json();
      setSlots(data.slots);
      setWeekOffset(offset);
      setSelected(null);
    } catch {
      setError("Could not load availability. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  const days = groupSlotsByDay(slots, timezone);

  const selectedSlot = days
    .flatMap((day) => day.slots.map((slot) => ({ day, slot })))
    .find(({ slot }) => slot.startsAt === selected);

  return (
    <section aria-labelledby="slot-picker-title">
      <h2
        id="slot-picker-title"
        className="text-xl font-semibold tracking-tight text-ink"
      >
        Choose a time
      </h2>
      <p className="mt-1 text-sm text-muted">All times are in {timezone}.</p>

      <div className="mt-6 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => goToWeek(weekOffset - 1)}
          disabled={weekOffset === 0 || isLoading}
          className={WEEK_BUTTON}
        >
          ← Previous
        </button>

        <p aria-live="polite" className="text-center text-sm font-medium text-ink">
          {weekLabel(timezone, weekOffset)}
        </p>

        <button
          type="button"
          onClick={() => goToWeek(weekOffset + 1)}
          disabled={weekOffset >= MAX_WEEKS_AHEAD || isLoading}
          className={WEEK_BUTTON}
        >
          Next →
        </button>
      </div>

      {error && (
        <p
          role="alert"
          className="mt-6 rounded-md border border-danger/30 bg-danger/10 px-4 py-3 text-sm text-danger"
        >
          {error}
        </p>
      )}

      <div
        aria-busy={isLoading}
        inert={isLoading}
        className={`mt-8 space-y-8 transition-opacity ${isLoading ? "opacity-50" : ""}`}
      >
        {days.length === 0 ? (
          <p className="rounded-lg border border-dashed border-line px-6 py-10 text-center text-sm text-muted">
            No open times this week.
            {weekOffset < MAX_WEEKS_AHEAD && " Try the next week."}
          </p>
        ) : (
          days.map((day) => (
            <div key={day.key}>
              <h3 className="mb-3 text-sm font-medium text-ink">{day.heading}</h3>
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
                {day.slots.map((slot) => {
                  const isSelected = selected === slot.startsAt;

                  return (
                    <button
                      key={slot.startsAt}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setSelected(slot.startsAt)}
                      className={`rounded-md border px-3 py-2.5 text-sm font-medium tabular-nums transition-colors ${
                        isSelected
                          ? "border-accent bg-accent text-on-accent"
                          : "border-line bg-surface text-ink hover:border-accent"
                      }`}
                    >
                      {slot.label}
                    </button>
                  );
                })}
              </div>
            </div>
          ))
        )}
      </div>

      {selectedSlot && (
        <BookingForm
          slug={slug}
          startsAt={selectedSlot.slot.startsAt}
          heading={selectedSlot.day.heading}
          time={selectedSlot.slot.label}
        />
      )}
    </section>
  );
}