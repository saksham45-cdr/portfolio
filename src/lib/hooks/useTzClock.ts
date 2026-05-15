"use client";

import { useEffect, useState } from "react";

function fmt(tz: string): string {
  try {
    return new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
      timeZone: tz,
    }).format(new Date());
  } catch {
    return new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(new Date());
  }
}

/**
 * useTzClock — ticks HH:MM in the given IANA timezone (e.g. "Asia/Kolkata").
 * Refreshes every 15s; hydration-safe (returns "" on first render).
 */
export function useTzClock(tz: string): string {
  const [t, setT] = useState<string>("");
  useEffect(() => {
    setT(fmt(tz));
    const id = window.setInterval(() => setT(fmt(tz)), 15_000);
    return () => window.clearInterval(id);
  }, [tz]);
  return t;
}
