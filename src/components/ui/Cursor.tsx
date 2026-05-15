"use client";

import { useEffect, useRef, useState } from "react";

type CursorState = "default" | "hover" | "drag" | "text";

const HOVER_SELECTORS =
  "a, button, [role=button], .work-item, .social, .skill, .nav-link, .nav-cta";
const TEXT_TAGS = new Set(["P", "H1", "H2", "H3", "H4", "SPAN", "EM"]);

function pickState(target: EventTarget | null): { state: CursorState; label: string } {
  if (!(target instanceof Element)) return { state: "default", label: "" };
  const explicit = target.closest("[data-cursor]");
  if (explicit) {
    return {
      state: (explicit.getAttribute("data-cursor") as CursorState) || "hover",
      label: explicit.getAttribute("data-cursor-label") || "",
    };
  }
  if (target.closest(HOVER_SELECTORS)) return { state: "hover", label: "" };
  if (TEXT_TAGS.has(target.tagName) && !target.closest(".no-text-cursor")) {
    return { state: "text", label: "" };
  }
  return { state: "default", label: "" };
}

/**
 * Custom cursor — a dot that snaps to the pointer and a ring that lags behind
 * with eased follow. State-driven sizes/colors via data-cursor attributes.
 *
 * Disabled on coarse-pointer devices.
 */
export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const target = useRef({ x: 0, y: 0 });
  const pos = useRef({ x: 0, y: 0 });
  const [state, setState] = useState<CursorState>("default");
  const [label, setLabel] = useState("");
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    setEnabled(mq.matches);
    const onChange = () => setEnabled(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!enabled) {
      document.body.classList.remove("cursor-hidden");
      return;
    }
    document.body.classList.add("cursor-hidden");
    target.current = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    pos.current = { ...target.current };

    const onMove = (e: MouseEvent) => {
      target.current = { x: e.clientX, y: e.clientY };
      const picked = pickState(e.target);
      setState(picked.state);
      setLabel(picked.label);
    };
    const onLeave = () => setState("default");

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseout", onLeave);

    let raf = 0;
    const tick = () => {
      pos.current.x += (target.current.x - pos.current.x) * 0.22;
      pos.current.y += (target.current.y - pos.current.y) * 0.22;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${target.current.x}px, ${target.current.y}px) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${pos.current.x}px, ${pos.current.y}px) translate(-50%, -50%)`;
      }
      if (labelRef.current) {
        labelRef.current.style.transform = `translate(${pos.current.x}px, ${pos.current.y}px) translate(-50%, -50%)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseout", onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <>
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
      <div ref={ringRef} className={`cursor-ring cursor-ring--${state}`} aria-hidden="true" />
      <div ref={labelRef} className={`cursor-label ${label ? "cursor-label--show" : ""}`} aria-hidden="true">
        {label}
      </div>
    </>
  );
}
