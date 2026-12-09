"use client";

import { useRef, useState, useTransition } from "react";
import { flushSync } from "react-dom";
import { cancelBooking } from "./actions";

export function CancelBookingButton({ bookingId }: { bookingId: string }) {
  const [confirming, setConfirming] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const triggerRef = useRef<HTMLButtonElement>(null);

  function closeConfirm() {
    // Update the page immediately, so the "Cancel booking" button exists again to take focus.
    flushSync(() => setConfirming(false));
    triggerRef.current?.focus();
  }

  function handleConfirm() {
    setError(null);

    startTransition(async () => {
      try {
        const result = await cancelBooking(bookingId);
        if (!result.ok) {
          setConfirming(false);
          setError(
            "This booking couldn't be cancelled. It may have already started or been cancelled.",
          );
        }
      } catch {
        setError("Something went wrong. Please refresh the page and try again.");
      }
    });
  }

  return (
    <div className="mt-5 border-t border-line pt-4 text-sm">
      {confirming ? (
        <div
          role="group"
          aria-label="Confirm cancellation"
          className="rounded-md border border-danger/30 bg-danger/10 p-4"
        >
          <p className="text-ink">
            Cancel this booking? The client will be emailed, and you&apos;ll
            need to refund them in Stripe.
          </p>
          <div className="mt-3 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleConfirm}
              disabled={isPending}
              className="rounded-md border border-danger px-3 py-1.5 font-medium text-danger transition-colors hover:bg-danger/10 disabled:cursor-wait disabled:opacity-60"
            >
              {isPending ? "Cancelling…" : "Yes, cancel"}
            </button>
            <button
              type="button"
              onClick={closeConfirm}
              disabled={isPending}
              autoFocus
              className="rounded-md border border-line bg-surface px-3 py-1.5 font-medium text-ink transition-colors hover:border-field disabled:opacity-60"
            >
              Keep booking
            </button>
          </div>
        </div>
      ) : (
        <button
          ref={triggerRef}
          type="button"
          onClick={() => setConfirming(true)}
          className="font-medium text-danger underline-offset-4 hover:underline"
        >
          Cancel booking
        </button>
      )}

      {error && (
        <p role="alert" className="mt-2 text-danger">
          {error}
        </p>
      )}
    </div>
  );
}