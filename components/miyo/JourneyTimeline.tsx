"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";
import { goTo, useVisit } from "@/components/miyo/visit";

// The checkpoints of a visit, top to bottom, in the order you'd do them in the store
const CHECKPOINTS = [
  { id: "build", label: "Grab a cup" },
  { id: "build", label: "Choose toppings" },
  { id: "wall", label: "Post it on the wall" },
  { id: "vibe", label: "Find the vibe" },
  { id: "review", label: "Leave a review" },
];
const LAST = CHECKPOINTS.length - 1;
const TOPPINGS = 1;

/** Page positions where each checkpoint sits. The toppings stop is halfway round the ring of cups,
 *  about when you'd stop spinning and tap one. */
function anchors() {
  const box = (id: string) => {
    const r = document.getElementById(id)?.getBoundingClientRect();
    return r ? { top: r.top + window.scrollY, bottom: r.bottom + window.scrollY } : null;
  };
  const build = box("build"), wall = box("wall"), vibe = box("vibe"), review = box("review");
  if (!build || !wall || !vibe || !review) return null;
  return {
    stops: [build.top, build.top + (build.bottom - build.top) / 2, wall.top, vibe.top, review.top],
    end: review.bottom,
  };
}

/** How far down the journey the middle of the screen is, 0 to LAST. Null before the first
 *  checkpoint (the film outside) and after the last section (the way out). */
function measure(): number | null {
  const a = anchors();
  if (!a) return null;
  const y = window.scrollY + window.innerHeight / 2;
  if (y < a.stops[0] || y > a.end) return null;
  for (let i = LAST; i >= 0; i--) {
    if (y >= a.stops[i]) {
      if (i === LAST) return LAST;
      return i + (y - a.stops[i]) / (a.stops[i + 1] - a.stops[i]);
    }
  }
  return 0;
}

function jumpTo(i: number) {
  if (i !== TOPPINGS) return goTo(CHECKPOINTS[i].id);
  const a = anchors();
  if (a) window.scrollTo({ top: a.stops[TOPPINGS] - window.innerHeight / 2 + 4, behavior: "smooth" });
}

/** A line down the left edge that fills as you make your way through the bar, one checkpoint at a time */
export default function JourneyTimeline() {
  const { building } = useVisit();
  const [onJourney, setOnJourney] = useState(false);
  const [scrolledTo, setScrolledTo] = useState(0);
  // The label of a checkpoint pops out for a moment when you reach it
  const [flash, setFlash] = useState<number | null>(null);

  const scrollPos = useRef(0);
  const buildingRef = useRef(building);
  const progress = useMotionValue(0);
  const smooth = useSpring(progress, { stiffness: 160, damping: 28, mass: 0.6 });
  const fill = useTransform(smooth, (v) => `${(v / LAST) * 100}%`);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const p = measure();
      setOnJourney(p !== null);
      if (p === null) return;
      scrollPos.current = p;
      setScrolledTo(Math.floor(p + 0.001));
      if (!buildingRef.current) progress.set(p);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [progress]);

  // With the builder open you're loading up toppings, wherever the ring was
  useEffect(() => {
    buildingRef.current = building;
    progress.set(building ? TOPPINGS : scrollPos.current);
  }, [building, progress]);

  const current = building ? TOPPINGS : scrolledTo;
  const shown = onJourney || building;

  const seen = useRef(-1);
  useEffect(() => {
    if (!shown) { seen.current = -1; return; }
    if (current === seen.current) return;
    seen.current = current;
    setFlash(current);
    const t = window.setTimeout(() => setFlash(null), 2200);
    return () => window.clearTimeout(t);
  }, [current, shown]);

  return (
    <AnimatePresence>
      {shown && (
        <motion.nav
          aria-label="Your visit"
          className={cn(
            "fixed left-1.5 md:left-2 min-[1440px]:left-6 top-1/2 z-[44]",
            building && "hidden md:block"
          )}
          // Framer owns the transform here, so the centring goes through it too
          style={{ y: "-50%" }}
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -16 }}
          transition={{ duration: 0.35 }}
        >
          <div className="relative h-[46vh] md:h-[54vh] min-h-[240px] max-h-[460px] w-3.5 md:w-6 min-[1440px]:w-8 rounded-full bg-miyo-ink/80 backdrop-blur-sm border border-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.35)]">
            {/* The track, and how far down it you are */}
            <div className="absolute left-1/2 -translate-x-1/2 top-[7px] bottom-[7px] md:top-3 md:bottom-3 min-[1440px]:top-4 min-[1440px]:bottom-4 w-[2px]">
              <div className="absolute inset-0 bg-white/15" />
              <motion.div
                className="absolute inset-x-0 top-0 bg-gradient-to-b from-miyo-red to-miyo-pink shadow-[0_0_10px_rgba(240,72,200,0.7)]"
                style={{ height: fill }}
              />
              {/* You are here */}
              <motion.span
                className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 md:w-5 md:h-5 min-[1440px]:w-7 min-[1440px]:h-7 rounded-full border-2 border-miyo-pink pointer-events-none"
                style={{ top: fill }}
              >
                <span className="absolute inset-0 rounded-full border-2 border-miyo-pink animate-ping opacity-60" />
              </motion.span>

              {CHECKPOINTS.map((c, i) => {
                const done = i < current;
                const here = i === current;
                return (
                  <button
                    key={c.label}
                    onClick={() => jumpTo(i)}
                    aria-current={here ? "step" : undefined}
                    aria-label={`Step ${i + 1}: ${c.label}`}
                    className="group absolute left-1/2 -translate-x-1/2 -translate-y-1/2 p-1"
                    style={{ top: `${(i / LAST) * 100}%` }}
                  >
                    <span
                      className={cn(
                        "flex items-center justify-center rounded-full font-sans font-black tabular-nums transition-all duration-300",
                        "w-2 h-2 md:w-4 md:h-4 min-[1440px]:w-5 min-[1440px]:h-5 text-[0px] md:text-[7px] min-[1440px]:text-[9px]",
                        here
                          ? "bg-miyo-red text-white shadow-[0_0_14px_rgba(227,20,28,0.9)]"
                          : done
                            ? "bg-miyo-red/90 text-white"
                            : "bg-miyo-ink text-white/50 ring-1 ring-white/35"
                      )}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={cn(
                        "absolute left-full top-1/2 -translate-y-1/2 ml-2.5 md:ml-3 px-2 py-1 rounded-sm whitespace-nowrap",
                        "font-sans font-bold uppercase text-[10px] tracking-[0.2em] shadow-[0_4px_14px_rgba(0,0,0,0.35)]",
                        "transition-all duration-300 pointer-events-none",
                        here ? "bg-miyo-red text-white" : "bg-miyo-ink/90 text-white/75",
                        // Out for a moment on arrival, on hover, and for good where the screen has room beside the content
                        flash === i
                          ? "opacity-100 translate-x-0"
                          : "opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 min-[1700px]:opacity-100 min-[1700px]:translate-x-0"
                      )}
                    >
                      {c.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
