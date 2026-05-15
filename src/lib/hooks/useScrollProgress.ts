"use client";

import { useEffect, useRef, useState } from "react";

/**
 * useScrollProgress — returns
 *  - `progress`: 0..1 normalized scroll position,
 *  - `barRef`: attach to an element whose scaleX you want driven by progress
 *    (preferred — avoids re-rendering on every scroll tick),
 *  - `activeId`: the id of the topmost section currently past the offset.
 */
export function useScrollProgress(sectionIds: readonly string[], offset = 120) {
  const barRef = useRef<HTMLDivElement>(null);
  const [activeId, setActiveId] = useState<string>(sectionIds[0] ?? "");

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      const p = Math.max(0, Math.min(1, window.scrollY / Math.max(1, h)));
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${p})`;
      }
      let cur = sectionIds[0] ?? "";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= offset) cur = id;
      }
      setActiveId((prev) => (prev === cur ? prev : cur));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [sectionIds, offset]);

  return { barRef, activeId };
}
