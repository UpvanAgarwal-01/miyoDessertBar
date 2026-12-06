"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useScroll,
  useTransform,
  useMotionValueEvent,
  type MotionValue,
} from "framer-motion";
import CupBuilder from "@/components/CupBuilder";
import { serif } from "@/components/fonts";
import { glowBackground, glowTones } from "@/components/glow";
import { cn } from "@/lib/utils";
import { HandArrow, HandNote, StepLabel } from "@/components/miyo/ui";
import { goTo, useVisit, type Creation } from "@/components/miyo/visit";

const FLAVORS = [
  { id: 1, name: "Salted Caramel", tint: "214,140,60", desc: "Buttery. Golden. Indulgent.", image: "/flavors/salted-caramel.png" },
  { id: 2, name: "Chocolate", tint: "150,85,50", desc: "Deep. Rich. Intense.", image: "/flavors/chocolate.png" },
  { id: 3, name: "Mango", tint: "250,175,35", desc: "Fresh. Bright. Tropical.", image: "/flavors/mango.png" },
  { id: 4, name: "Pistachio", tint: "140,190,90", desc: "Nutty. Smooth. Elegant.", image: "/flavors/pistachio.png" },
  { id: 5, name: "Strawberry", tint: "240,105,140", desc: "Sweet. Tart. Vibrant.", image: "/flavors/strawberry.png" },
  { id: 6, name: "Acai", tint: "140,75,175", desc: "Bold. Berry. Energising.", image: "/flavors/acai.png" },
];

// Each flavour occupies an equal slice of the ring
const SLICE = 360 / FLAVORS.length;
// How close (in degrees) a cup must be to the front before it pops and shows its name
const CENTRE_SNAP = 10;

type Flavor = (typeof FLAVORS)[number];

// How "in focus" a flavour is: 1 when its cup is centred, easing to 0 by the time its neighbour is centred
function focusFor(r: number) {
  const t = Math.min(Math.max((Math.cos((r * Math.PI) / 180) - 0.5) / 0.5, 0), 1);
  return t * t * (3 - 2 * t); // smoothstep
}

// Wrap an angle into -180..180 so we know which side of the front it is on
function wrapDeg(r: number) {
  return ((((r + 180) % 360) + 360) % 360) - 180;
}

function FlavorItem({ flavor, angle, rotation, isActive, ringShown, isPicked, onSelect }: {
  flavor: Flavor;
  angle: number;
  rotation: MotionValue<number>;
  isActive: boolean;
  /** 1 while the ring is on screen, 0 while the cup builder is open */
  ringShown: MotionValue<number>;
  /** This cup has been chosen and is now shown big in the builder */
  isPicked: boolean;
  onSelect: (el: HTMLElement) => void;
}) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  // Where this cup currently sits on the ring, relative to the front (0deg)
  const rel = useTransform(rotation, (r) => angle + r);
  // Place on the ring, then counter-rotate so the cup always faces the viewer instead of the ring's edge
  const transform = useTransform(
    rel,
    (r) => `rotateY(${angle}deg) translateZ(var(--ring-radius)) rotateY(${-r}deg)`
  );
  // Fade with distance from the front: neighbours stay clearly visible, the back of the ring disappears
  const ringOpacity = useTransform(rel, (r) => Math.pow(Math.max(Math.cos((r * Math.PI) / 180), 0), 0.6));
  const opacity = useTransform([ringOpacity, ringShown], ([o, v]: number[]) => o * v);
  // Only cups you can actually see can be clicked
  const pointerEvents = useTransform(opacity, (o) => (o > 0.3 ? "auto" : "none"));
  // Grow smoothly as the cup approaches the front, tied directly to scroll (no spring, no overshoot)
  const focus = useTransform(rel, focusFor);
  const scale = useTransform(focus, (f) => 0.78 + 0.22 * f);
  const y = useTransform(focus, (f) => 14 * (1 - f));
  // Once a cup has passed the front and is being deselected, it tips away a little as it leaves
  const tip = useTransform(rel, (r) => {
    const w = wrapDeg(r);
    return w < 0 ? Math.max(w / SLICE, -1) * 14 : 0;
  });

  return (
    <motion.div
      className="absolute flex flex-col items-center justify-center [transform-style:preserve-3d]"
      style={{ transform, opacity, pointerEvents }}
    >
      {/* The cup on its own: grows smoothly as it scrolls to the front.
          The click is handled here rather than on the button: inside the 3D ring the browser hit-tests
          this wrapper, so mouse clicks never reach the button itself (keyboard presses still bubble up) */}
      <motion.div
        className="relative w-32 h-40 md:w-40 md:h-52 cursor-pointer"
        style={{ scale, y, rotate: tip, originY: 1 }}
        onClick={() => buttonRef.current && onSelect(buttonRef.current)}
      >
        {/* "Selected": once centred, the cup eases forward and up, then settles back when it leaves (no bounce) */}
        <motion.button
          ref={buttonRef}
          type="button"
          aria-label={`Choose ${flavor.name} as your base`}
          className={cn(
            "absolute inset-0 cursor-pointer rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-white/60",
            // The builder's copy takes over this cup's spot, so hide this one straight away
            isPicked && "invisible"
          )}
          initial={false}
          animate={isActive ? { scale: 1.1, y: -12 } : { scale: 1, y: 0 }}
          whileHover={{ scale: isActive ? 1.14 : 1.04 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <Image
            src={flavor.image}
            alt={`${flavor.name} soft serve in a Miyo cup`}
            fill
            sizes="(min-width: 768px) 176px, 141px"
            className="object-contain object-bottom"
          />
        </motion.button>
      </motion.div>

      {/* Label that fades in when active */}
      <div
        className={cn(
          "absolute -bottom-24 w-max whitespace-nowrap flex flex-col items-center text-center transition-all duration-500",
          isActive ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        )}
      >
        <h4 className={cn(serif.className, "italic text-white text-4xl md:text-6xl leading-none")}>{flavor.name}</h4>
        <p className="text-white/55 font-bold text-[11px] uppercase tracking-[0.3em] mt-3">{flavor.desc}</p>
      </div>
    </motion.div>
  );
}

export default function FlavorCarousel() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  // The base the user clicked, and where its cup was on screen when they clicked it
  const [picked, setPicked] = useState<{ index: number; from: DOMRect } | null>(null);
  const ringShown = useMotionValue(1);
  const { setBuilding, saveCreation } = useVisit();

  // Let the rest of the page know the builder is open (the visit rail steps aside)
  useEffect(() => {
    setBuilding(!!picked);
  }, [picked, setBuilding]);

  useEffect(() => {
    const controls = animate(ringShown, picked ? 0 : 1, { duration: picked ? 0.35 : 0.6, delay: picked ? 0 : 0.2 });
    return () => controls.stop();
  }, [picked, ringShown]);

  // While building a cup the page stays still: block wheel, touch and keyboard scrolling,
  // except inside the toppings list, which can scroll on small screens
  useEffect(() => {
    if (!picked) return;
    const allowed = (e: Event) => (e.target as HTMLElement | null)?.closest?.("[data-allow-scroll]");
    const block = (e: Event) => { if (!allowed(e)) e.preventDefault(); };
    const keys = new Set([" ", "PageUp", "PageDown", "Home", "End", "ArrowUp", "ArrowDown"]);
    const blockKeys = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (keys.has(e.key) && tag !== "BUTTON" && tag !== "INPUT") e.preventDefault();
    };
    window.addEventListener("wheel", block, { passive: false });
    window.addEventListener("touchmove", block, { passive: false });
    window.addEventListener("keydown", blockKeys);
    return () => {
      window.removeEventListener("wheel", block);
      window.removeEventListener("touchmove", block);
      window.removeEventListener("keydown", blockKeys);
    };
  }, [picked]);

  const selectBase = useCallback((index: number, el: HTMLElement) => {
    const section = containerRef.current;
    if (!section) return;
    // If the section isn't pinned yet (or has started to leave), settle it into place first
    const rect = section.getBoundingClientRect();
    const pinnedTop = window.scrollY + rect.top;
    const pinnedEnd = pinnedTop + section.offsetHeight - window.innerHeight;
    const target = Math.min(Math.max(window.scrollY, pinnedTop), pinnedEnd);
    if (Math.abs(target - window.scrollY) <= 1) {
      // Already in place: fly out from exactly where the cup is right now
      setPicked({ index, from: el.getBoundingClientRect() });
      return;
    }
    window.scrollTo({ top: target, behavior: "instant" as ScrollBehavior });
    // Let the ring catch up with the new scroll position before measuring where the cup is
    requestAnimationFrame(() => setPicked({ index, from: el.getBoundingClientRect() }));
  }, []);
  const closeBuilder = useCallback(() => setPicked(null), []);
  // Cup's built: keep it, close the builder, then take it over to the wall to post it
  const finishCup = useCallback((c: Creation) => {
    saveCreation(c);
    setPicked(null);
    window.setTimeout(() => goTo("wall"), 450);
  }, [saveCreation]);

  // Track the scroll relative to this specific 300vh container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Map scroll progress (0 to 1) to a full 360-degree rotation (0 to -360)
  const rotation = useTransform(scrollYProgress, [0, 1], [0, -360]);

  // Theme colour follows the scroll: each flavour's tint blends smoothly into the next one's
  const stops = [...FLAVORS.map((_, i) => i / FLAVORS.length), 1];
  // Each of the glow's five tones blends from one flavour to the next as you scroll
  const toneLists = [...FLAVORS, FLAVORS[0]].map((f) => glowTones(f.tint));
  const tone0 = useTransform(scrollYProgress, stops, toneLists.map((t) => t[0]));
  const tone1 = useTransform(scrollYProgress, stops, toneLists.map((t) => t[1]));
  const tone2 = useTransform(scrollYProgress, stops, toneLists.map((t) => t[2]));
  const tone3 = useTransform(scrollYProgress, stops, toneLists.map((t) => t[3]));
  const tone4 = useTransform(scrollYProgress, stops, toneLists.map((t) => t[4]));
  const bottomGlow = useTransform([tone0, tone1, tone2, tone3, tone4], (t: string[]) => glowBackground(t));
  // Fade the glow in while the section scrolls into view and out as it leaves,
  // so its coloured edges never butt up against the neighbouring sections
  const { scrollYProgress: entering } = useScroll({ target: containerRef, offset: ["start end", "start start"] });
  const { scrollYProgress: leaving } = useScroll({ target: containerRef, offset: ["end end", "end start"] });
  // (The builder draws its own glow in the chosen flavour's colour, so this one steps aside while it's open)
  const glowOpacity = useTransform([entering, leaving, ringShown], ([a, b, v]: number[]) => Math.pow(Math.min(a, 1 - b), 3) * v);

  // Determine the active flavor based on rotation
  useMotionValueEvent(rotation, "change", (latest) => {
    // Normalize rotation to 0-360 positive
    const normalized = Math.abs(latest) % 360;
    // The nearest item is the one whose offset best counters the global rotation
    const slot = Math.round(normalized / SLICE);
    // Only pop a cup once it is almost dead centre; in between, nothing is active
    const offCentre = Math.abs(normalized - slot * SLICE);
    const index = offCentre <= CENTRE_SNAP ? slot % FLAVORS.length : -1;
    if (index !== activeIndex) {
      setActiveIndex(index);
    }
  });

  return (
    <div ref={containerRef} id="build" className="relative w-full h-[300vh] bg-miyo-ink">
      {/* Sticky viewport area */}
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden [perspective:800px] md:[perspective:1200px] [--ring-radius:220px] md:[--ring-radius:300px]">

        {/* Flavour-coloured backdrop */}
        <motion.div className="absolute inset-0 z-0" style={{ background: bottomGlow, opacity: glowOpacity }} />

        <motion.div
          className="flex flex-col items-center justify-start absolute top-20 md:top-24 z-20 pointer-events-none text-center"
          animate={{ opacity: picked ? 0 : 1 }}
          transition={{ duration: 0.4 }}
        >
          <StepLabel n={1} className="justify-center">Grab a cup</StepLabel>
          <h3 className="font-display uppercase text-white text-5xl md:text-7xl leading-none tracking-wide mt-4">
            Pick your base
          </h3>
          <div className="relative mt-2 flex items-center gap-1 text-miyo-yellow">
            <HandNote className="text-xl md:text-2xl -rotate-2">scroll to spin, tap a cup to fill it</HandNote>
            <HandArrow direction="down-right" className="w-9 h-8 md:w-11 md:h-9 translate-y-3" />
          </div>
        </motion.div>

        {/* The 3D Rotating Ring */}
        <motion.div
          style={{ rotateY: rotation }}
          className="relative w-full h-full flex items-center justify-center [transform-style:preserve-3d] z-10"
        >
          {FLAVORS.map((flavor, index) => (
            <FlavorItem
              key={flavor.id}
              flavor={flavor}
              angle={index * SLICE}
              rotation={rotation}
              isActive={activeIndex === index && !picked}
              ringShown={ringShown}
              isPicked={picked?.index === index}
              onSelect={(el) => selectBase(index, el)}
            />
          ))}
        </motion.div>

        {/* Builder: the chosen cup moves to the left, toppings on the right */}
        <AnimatePresence>
          {picked && (
            <CupBuilder
              key={FLAVORS[picked.index].id}
              flavor={FLAVORS[picked.index]}
              from={picked.from}
              onClose={closeBuilder}
              onDone={finishCup}
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
