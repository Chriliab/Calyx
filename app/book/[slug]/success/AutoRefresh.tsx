"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

const INTERVAL_MS = 3000;
const MAX_CHECKS = 20; // One minute. The confirmation email covers anything slower.

/** While a booking is confirming, asks the server for its status again every few seconds. */
export function AutoRefresh() {
  const router = useRouter();

  useEffect(() => {
    let checks = 0;
    const timer = setInterval(() => {
      checks += 1;
      router.refresh();
      if (checks >= MAX_CHECKS) clearInterval(timer);
    }, INTERVAL_MS);

    return () => clearInterval(timer);
  }, [router]);

  return null;
}