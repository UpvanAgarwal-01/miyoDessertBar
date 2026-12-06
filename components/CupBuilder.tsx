"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { animate, motion, useAnimate, useMotionValue, useTransform } from "framer-motion";
import { Check, ArrowLeft, ArrowRight, Download, Share2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { serif } from "@/components/fonts";
import { glowBackground, glowTones } from "@/components/glow";
import { BASE_GRAMS, CupArt, TOPPINGS } from "@/components/miyo/cup";
import { HandNote, StepLabel } from "@/components/miyo/ui";
import { makeShareImage, shareFileName } from "@/components/miyo/shareCup";

export type BuilderFlavor = {
  id: number;
  name: string;
  desc: string;
  tint: string;
  image: string;
};

const EASE = [0.22, 1, 0.36, 1] as const;

export default function CupBuilder({ flavor, from, onClose, onDone }: {
  flavor: BuilderFlavor;
  /** Where the clicked cup was on screen, so the big cup can fly out from exactly there */
  from: DOMRect;
  onClose: () => void;
  /** The visitor is done with their cup and heads on to see what's fresh */
  onDone: () => void;
}) {
  const [picked, setPicked] = useState<string[]>([]);
  const [cupScope, animateCup] = useAnimate();
  const closeRef = useRef<HTMLButtonElement>(null);

  // Fly the cup from where it was clicked to its place on the left, spinning once in 3D as it grows
  useLayoutEffect(() => {
    const el = cupScope.current as HTMLElement | null;
    if (!el) return;
    // Measure the resting spot without any transform left over from an earlier run of this effect
    el.style.transform = "none";
    const to = el.getBoundingClientRect();
    const dx = from.left + from.width / 2 - (to.left + to.width / 2);
    const dy = from.top + from.height / 2 - (to.top + to.height / 2);
    const s = from.width / to.width;
    // Put the cup exactly where it was clicked before the browser paints anything, so there's
    // never a frame of it at its final spot, then glide it over with one gentle 3D turn
    el.style.transform = `translateX(${dx}px) translateY(${dy}px) scale(${s})`;
    const flight = animateCup(
      el,
      { x: [dx, 0], y: [dy, 0], scale: [s, 1], rotateY: [0, 360] },
      { duration: 1.2, ease: [0.65, 0, 0.35, 1] }
    );
    return () => flight.stop();
  }, [animateCup, cupScope, from]);

  useEffect(() => {
    closeRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const toggle = (id: string) =>
    setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  // The scale: a rough weight of what's in the cup, rolling up like a real display
  const grams = BASE_GRAMS + picked.reduce((sum, id) => sum + (TOPPINGS.find((t) => t.id === id)?.grams ?? 0), 0);
  const shown = useMotionValue(0);
  const shownText = useTransform(shown, (g) => String(Math.round(g)).padStart(3, "0"));
  useEffect(() => {
    const c = animate(shown, grams, { duration: 0.6, ease: "easeOut" });
    return () => c.stop();
  }, [grams, shown]);

  // Once they're done, the cup becomes a story-sized picture they can share or save.
  // It's drawn as soon as they finish, so the share sheet can open straight from the tap
  const [ready, setReady] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [canShare, setCanShare] = useState(false);
  const [note, setNote] = useState("");
  useEffect(() => {
    if (!ready) return;
    let live = true;
    setFile(null);
    makeShareImage({ flavor: flavor.name, flavorImage: flavor.image, tint: flavor.tint, toppings: picked, grams })
      .then((blob) => {
        if (!live) return;
        const f = new File([blob], shareFileName(flavor.name), { type: "image/jpeg" });
        setFile(f);
        setCanShare(typeof navigator.canShare === "function" && navigator.canShare({ files: [f] }));
      })
      .catch(() => { if (live) setNote("Couldn't draw your cup this time. Try again in a sec."); });
    return () => { live = false; };
  }, [ready, flavor, picked, grams]);

  const save = () => {
    if (!file) return;
    const url = URL.createObjectURL(file);
    const a = document.createElement("a");
    a.href = url;
    a.download = file.name;
    a.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    setNote("Saved. Post it and tag @miyodessertbar");
  };
  const share = async () => {
    if (!file) return;
    try {
      await navigator.share({ files: [file], text: `Built my own ${flavor.name} cup at MIYO 🍦 @miyodessertbar` });
    } catch (e) {
      // Closing the share sheet isn't an error worth showing
      if ((e as Error).name !== "AbortError") save();
    }
  };

  return (
    <motion.div
      className="absolute inset-0 z-40 flex flex-col md:flex-row items-stretch"
      // No fade in: the cup must stay solid while it flies over from the ring
      initial={false}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      role="dialog"
      aria-label={`Build your ${flavor.name} cup`}
    >
      {/* The selected flavour's glow along the bottom, matching the carousel */}
      <motion.div
        className="absolute inset-0 -z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        style={{ background: glowBackground(glowTones(flavor.tint)) }}
      />

      {/* LEFT: the chosen cup, big */}
      <div className="relative flex-none h-[30vh] md:h-auto md:flex-1 flex items-center justify-center [perspective:1200px] pt-16 md:pt-0">
        <div ref={cupScope} className="relative w-36 h-44 md:w-72 md:h-96 [transform-style:preserve-3d]">
          <CupArt
            baseImage={flavor.image}
            baseName={flavor.name}
            toppings={picked}
            sizes="(min-width: 768px) 288px, 144px"
            priority
            className="absolute inset-0"
          />
        </div>
      </div>

      {/* RIGHT: toppings, the scale and checkout */}
      <motion.div
        className="relative flex-1 min-h-0 flex flex-col justify-center px-5 pb-6 md:pt-20 md:px-8 md:pr-12 lg:px-12 lg:pr-16"
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, delay: 0.45, ease: EASE }}
      >
        <div className="w-full max-w-md mx-auto md:mx-0 flex flex-col min-h-0">
          <button
            ref={closeRef}
            onClick={onClose}
            className="self-start flex items-center gap-2 text-white/50 hover:text-white font-bold text-[11px] uppercase tracking-[0.28em] transition-colors mb-4 md:mb-6"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Change base
          </button>

{!ready ? (
<>
          <StepLabel n={2} className="mb-3 md:mb-4">Choose your toppings</StepLabel>
          <h3 className={cn(serif.className, "italic text-white text-4xl md:text-6xl leading-none")}>{flavor.name}</h3>

          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 mt-4 md:mt-6 mb-3">
            <p className="font-display uppercase text-white text-2xl md:text-3xl leading-none tracking-wide">Load it up</p>
            <HandNote className="text-miyo-yellow text-lg md:text-xl">
              {picked.length === 0 ? "go crazy, pick as many as you like" : `${picked.length} on the swirl`}
            </HandNote>
          </div>

          {/* Scrolls on its own on small screens; the page itself stays put while the builder is open */}
          <div
            data-allow-scroll
            className="grid grid-cols-3 gap-2 md:gap-2.5 overflow-y-auto overscroll-contain min-h-0 max-h-[30vh] md:max-h-[38vh] lg:max-h-[44vh] pr-1"
          >
            {TOPPINGS.map((t) => {
              const on = picked.includes(t.id);
              return (
                <button
                  key={t.id}
                  onClick={() => toggle(t.id)}
                  aria-pressed={on}
                  className={cn(
                    "relative flex flex-col items-center gap-1.5 md:gap-2 rounded-xl border px-2 py-2.5 md:py-3 transition-colors duration-300",
                    on ? "border-white bg-white text-miyo-ink" : "border-white/10 bg-white/[0.04] text-white/85 hover:bg-white/[0.09]"
                  )}
                >
                  <span className="relative w-10 h-10 md:w-12 md:h-12 rounded-full bg-[#FEF9F2] flex items-center justify-center">
                    <span className="relative w-7 h-7 md:w-8 md:h-8">
                      <Image src={t.icon} alt="" fill sizes="32px" className="object-contain" />
                    </span>
                  </span>
                  <span className="text-[11px] md:text-xs font-semibold text-center leading-tight">{t.name}</span>
                  <span
                    className={cn(
                      "absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-miyo-red text-white flex items-center justify-center transition-all duration-300",
                      on ? "opacity-100 scale-100" : "opacity-0 scale-50"
                    )}
                  >
                    <Check className="w-2.5 h-2.5" strokeWidth={3} />
                  </span>
                </button>
              );
            })}
          </div>

          {/* Weigh it, then make it something to show off */}
          <div className="mt-4 md:mt-6 flex items-stretch gap-3">
            <div className="flex-none rounded-lg border border-white/15 bg-black/70 px-3 py-2 md:px-4 md:py-2.5">
              <p className="font-bold uppercase text-[9px] tracking-[0.3em] text-white/45">On the scale</p>
              <p className="mt-1 font-mono tabular-nums text-2xl md:text-3xl leading-none neon">
                <motion.span>{shownText}</motion.span>
                <span className="text-sm md:text-base ml-1">g</span>
              </p>
            </div>
            <button
              onClick={() => setReady(true)}
              className="group flex-1 flex items-center justify-between gap-3 rounded-lg bg-miyo-red hover:bg-white hover:text-miyo-red text-white px-4 md:px-5 transition-colors duration-300"
            >
              <span className="text-left">
                <span className="block font-wide font-black uppercase text-sm md:text-base leading-none whitespace-nowrap">
                  {picked.length === 0 ? "Just the base" : "I'm done"}
                </span>
                <span className="block mt-1 text-[10px] uppercase tracking-[0.16em] opacity-75 font-semibold leading-tight">
                  Weigh it & share it
                </span>
              </span>
              <ArrowRight className="w-5 h-5 flex-none transition-transform group-hover:translate-x-1" />
            </button>
          </div>
          <div className="mt-2 flex items-center justify-between">
            <span className="text-[10px] text-white/35 uppercase tracking-[0.2em]">Est. weight. At the bar you pay by weight</span>
            {picked.length > 0 && (
              <button
                onClick={() => setPicked([])}
                className="text-white/40 hover:text-white/80 text-xs underline underline-offset-4 transition-colors"
              >
                Clear toppings
              </button>
            )}
          </div>
</>
) : (
<>
          <StepLabel n={2} className="mb-3 md:mb-4">Your cup&apos;s ready</StepLabel>
          <h3 className={cn(serif.className, "italic text-white text-4xl md:text-6xl leading-none")}>{flavor.name}</h3>
          <HandNote className="mt-3 md:mt-4 text-miyo-yellow text-lg md:text-xl">
            {grams}g of it. Show it off, then come build the real thing
          </HandNote>

          <div className="mt-6 md:mt-8 flex flex-col gap-2.5">
            {canShare && (
              <button
                onClick={share}
                disabled={!file}
                className="flex items-center justify-between gap-3 rounded-lg bg-miyo-red hover:bg-white hover:text-miyo-red text-white px-5 py-4 transition-colors duration-300 disabled:opacity-60"
              >
                <span className="font-wide font-black uppercase text-sm md:text-base leading-none">Share your cup</span>
                <Share2 className="w-5 h-5" />
              </button>
            )}
            <button
              onClick={save}
              disabled={!file}
              className={cn(
                "flex items-center justify-between gap-3 rounded-lg px-5 py-4 transition-colors duration-300 disabled:opacity-60",
                canShare
                  ? "border border-white/20 text-white hover:bg-white/10"
                  : "bg-miyo-red hover:bg-white hover:text-miyo-red text-white"
              )}
            >
              <span className="font-wide font-black uppercase text-sm md:text-base leading-none">
                {file ? "Save the picture" : "Drawing your cup…"}
              </span>
              <Download className="w-5 h-5" />
            </button>
            <p role="status" className="min-h-[1.25rem] text-xs text-white/60">{note}</p>
          </div>

          <div className="mt-2 flex items-center justify-between gap-4">
            <button
              onClick={() => { setReady(false); setNote(""); }}
              className="flex items-center gap-2 whitespace-nowrap text-white/55 hover:text-white font-bold text-[10px] md:text-[11px] uppercase tracking-[0.14em] md:tracking-[0.2em] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Add more toppings
            </button>
            <button
              onClick={onDone}
              className="group flex items-center gap-2 whitespace-nowrap text-white hover:text-miyo-yellow font-bold text-[10px] md:text-[11px] uppercase tracking-[0.14em] md:tracking-[0.2em] transition-colors"
            >
              See what&apos;s fresh <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
</>
)}
        </div>
      </motion.div>
    </motion.div>
  );
}
