"use client";

import { useEffect, useRef, useState } from "react";

// What the cursor treats as clickable: it grows into MIYO's round wall badge over these
const CLICKABLE = 'a[href], button:not(:disabled), [role="button"], label, select, summary, [data-cursor="link"]';
// The ring follows the pointer this much of the remaining way each frame
const FOLLOW = 0.28;

/**
 * MIYO's cursor, from the round "MIYO DESSERT BAR · MAKE IT YOUR OWN" sign that sits behind the cup
 * in so many of their posts. A small swirl turns at the pointer; over anything clickable, or the
 * draggable wall, the full badge spins up around it. Mouse and trackpad only: touch screens keep
 * their own behaviour, and text fields keep the normal text cursor.
 */
export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setEnabled(fine.matches);
    update();
    fine.addEventListener("change", update);
    return () => fine.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const root = rootRef.current, dot = dotRef.current, ring = ringRef.current;
    if (!enabled || !root || !dot || !ring) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.documentElement.classList.add("custom-cursor");

    let x = -100, y = -100, rx = -100, ry = -100, raf = 0;
    const place = (el: HTMLElement, px: number, py: number) => {
      el.style.transform = `translate3d(${px}px, ${py}px, 0)`;
    };
    const follow = () => {
      rx += (x - rx) * FOLLOW;
      ry += (y - ry) * FOLLOW;
      if (Math.abs(x - rx) < 0.1 && Math.abs(y - ry) < 0.1) {
        rx = x;
        ry = y;
        raf = 0;
      } else raf = requestAnimationFrame(follow);
      place(ring, rx, ry);
    };

    const show = (on: boolean) => root.toggleAttribute("data-hidden", !on);
    const setState = (state: string) => {
      if (root.dataset.state !== state) root.dataset.state = state;
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return show(false);
      x = e.clientX;
      y = e.clientY;
      place(dot, x, y);
      if (still || rx < 0) {
        rx = x;
        ry = y;
        place(ring, x, y);
      } else if (!raf) raf = requestAnimationFrame(follow);
      show(true);
    };
    const onOver = (e: PointerEvent) => {
      const target = e.target as Element | null;
      // Inside an embedded map or video the page can't see the pointer, so step aside there
      if (target?.tagName === "IFRAME") return show(false);
      if (target?.closest("input, textarea, [contenteditable='true']")) return setState("text");
      if (target?.closest('[data-cursor="drag"]')) return setState("drag");
      setState(target?.closest(CLICKABLE) ? "link" : "");
    };
    const onDown = () => root.setAttribute("data-pressed", "");
    const onUp = () => root.removeAttribute("data-pressed");
    // Leaving the window (or slipping into an embedded map) hands the pointer back to the browser
    const onOut = (e: PointerEvent) => {
      if (!e.relatedTarget) show(false);
    };
    const onBlur = () => show(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.addEventListener("pointerout", onOut, { passive: true });
    window.addEventListener("blur", onBlur);
    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("custom-cursor");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.removeEventListener("pointerout", onOut);
      window.removeEventListener("blur", onBlur);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div ref={rootRef} className="miyo-cursor" data-hidden="" data-state="" aria-hidden>
      <div ref={ringRef} className="miyo-cursor__ring">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/miyo-badge-white.webp" alt="" width={84} height={84} decoding="async" fetchPriority="low" />
        <span className="miyo-cursor__arrows">
          <span>&lsaquo;</span>
          <span>&rsaquo;</span>
        </span>
      </div>
      <div ref={dotRef} className="miyo-cursor__dot">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/miyo-swirl-white.webp" alt="" width={24} height={24} decoding="async" />
      </div>
    </div>
  );
}
