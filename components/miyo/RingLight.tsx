"use client";

import { useEffect, useId, useRef } from "react";

// Two non-breaking spaces between repeats (ordinary ones would collapse into one)
const LINE = "LOOK MOM I MADE IT!\u00a0\u00a0";

// The ring's reflections, each one a step further back in the mirror: smaller, dimmer, a touch quicker
// (the deepest two sit behind the card in front on a phone, so phones skip them)
const DEPTHS = [
  { size: 100, alpha: 1, spin: 60 },
  { size: 82, alpha: 0.7, spin: 54 },
  { size: 67, alpha: 0.48, spin: 48 },
  { size: 55, alpha: 0.32, spin: 42 },
  { size: 45, alpha: 0.2, spin: 36, deep: true },
  { size: 37, alpha: 0.12, spin: 30, deep: true },
];

// "LOOK MOM I MADE IT!" three times round a circle, glowing. Drawn in white: the colour goes on top
function Ring() {
  const id = useId().replace(/:/g, "");
  const r = 84;
  return (
    <svg viewBox="0 0 200 200" className="block w-full h-full overflow-visible">
      <defs>
        <path id={`${id}p`} d={`M ${100 - r} 100 a ${r} ${r} 0 1 1 ${2 * r} 0 a ${r} ${r} 0 1 1 ${-2 * r} 0`} />
        <filter id={`${id}g`} x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation="2.4" result="glow" />
          <feMerge>
            <feMergeNode in="glow" />
            <feMergeNode in="glow" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <text filter={`url(#${id}g)`} fill="#fff" fontSize="12.5" fontWeight="900" className="font-sans" style={{ fontStretch: "125%" }}>
        <textPath href={`#${id}p`} textLength={2 * Math.PI * r - 1} lengthAdjust="spacing">
          {LINE.repeat(3)}
        </textPath>
      </text>
    </svg>
  );
}

/**
 * The "LOOK MOM I MADE IT!" infinity mirror on MIYO's wall: the line glows round a circle and
 * repeats smaller and dimmer into the glass, turning slowly while the light cycles green, blue
 * and pink like it does in their reels. It only animates while it's on screen.
 */
export default function RingLight() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => el.toggleAttribute("data-on", entry.isIntersecting));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} aria-hidden className="ring-light">
      <div className="ring-light__glass">
        <div className="ring-light__haze" />
        <div className="ring-light__mirror">
          {DEPTHS.map((d) => (
            <div
              key={d.size}
              className={d.deep ? "ring-light__ring hidden md:block" : "ring-light__ring"}
              style={{ width: `${d.size}%`, height: `${d.size}%`, opacity: d.alpha, animationDuration: `${d.spin}s` }}
            >
              <Ring />
            </div>
          ))}
        </div>
        {/* The colour: green, then blue, then pink, laid over the white light */}
        <div className="ring-light__tint">
          <i />
          <i />
          <i />
        </div>
      </div>
    </div>
  );
}
