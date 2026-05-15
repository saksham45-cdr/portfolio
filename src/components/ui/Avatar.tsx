"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

interface AvatarProps {
  src?: string;
  alt?: string;
  initials?: string;
  tag?: string;
}

/**
 * Avatar — circular disc that:
 *  - shows a portrait via next/image (or initials placeholder),
 *  - has two pupils that track the cursor,
 *  - drifts magnetically toward the cursor when close.
 *
 * Drop a portrait file into /public/images and pass its src.
 */
export default function Avatar({
  src,
  alt = "Portrait",
  initials = "SK",
  tag,
}: AvatarProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const eyeL = useRef<HTMLSpanElement>(null);
  const eyeR = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!mq.matches) return;

    const state = { tx: 0, ty: 0, ex: 0, ey: 0, etx: 0, ety: 0 };
    const onMove = (e: MouseEvent) => {
      const r = wrap.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy);
      const near = Math.max(0, 1 - dist / 220);
      state.tx = dx * 0.08 * near;
      state.ty = dy * 0.08 * near;
      const max = r.width * 0.05;
      const ang = Math.atan2(dy, dx);
      const mag = Math.min(max, dist / 12);
      state.etx = Math.cos(ang) * mag;
      state.ety = Math.sin(ang) * mag;
    };
    const onLeave = () => { state.tx = 0; state.ty = 0; };

    let raf = 0;
    const tick = () => {
      state.ex += (state.etx - state.ex) * 0.25;
      state.ey += (state.ety - state.ey) * 0.25;
      wrap.style.transform = `translate(${state.tx.toFixed(2)}px, ${state.ty.toFixed(2)}px)`;
      if (eyeL.current) eyeL.current.style.transform = `translate(${state.ex.toFixed(2)}px, ${state.ey.toFixed(2)}px)`;
      if (eyeR.current) eyeR.current.style.transform = `translate(${state.ex.toFixed(2)}px, ${state.ey.toFixed(2)}px)`;
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseleave", onLeave);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div
      className="avatar-wrap anim-spin-slow-container"
      ref={wrapRef}
      data-cursor="hover"
      data-cursor-label="HELLO"
    >
      <span className="avatar-ring anim-spin-slow" aria-hidden="true" />
      <div className="avatar-disc">
        {src ? (
          <Image
            src={src}
            alt={alt}
            fill
            sizes="(max-width: 600px) 76px, 112px"
            className="avatar-img"
            priority
          />
        ) : (
          <span className="avatar-placeholder" aria-label={alt}>{initials}</span>
        )}
        <div className="avatar-eyes" aria-hidden="true">
          <span className="avatar-eye l" ref={eyeL} />
          <span className="avatar-eye r" ref={eyeR} />
          <span className="avatar-mouth" />
        </div>
      </div>
      {tag ? <span className="avatar-tag">{tag}</span> : null}
    </div>
  );
}
