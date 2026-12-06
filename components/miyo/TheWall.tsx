"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import { display } from "@/components/fonts";
import { CupArt, toppingById } from "@/components/miyo/cup";
import { HandArrow, HandNote, StepLabel, VISIT } from "@/components/miyo/ui";
import { goTo, useVisit } from "@/components/miyo/visit";
import type { GalleryItem } from "@/components/ui/circular-gallery-2";

const CircularGallery = dynamic(
  () => import("@/components/ui/circular-gallery-2").then((mod) => mod.CircularGallery),
  { ssr: false }
);

/** A cup a visitor pinned to the wall. Kept in this browser only */
type Pin = {
  id: string;
  base: string;
  baseImage: string;
  tint: string;
  toppings: string[];
  title: string;
  by: string;
  grams: number;
};

const KEY = "miyo-wall-v1";
const MAX_PINS = 9;

// Only trust pins that look like ones we wrote ourselves
function readPins(): Pin[] {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || "[]");
    if (!Array.isArray(raw)) return [];
    return raw
      .filter(
        (p) =>
          p && typeof p.id === "string" && typeof p.title === "string" && typeof p.by === "string" &&
          typeof p.base === "string" && typeof p.tint === "string" && /^\d{1,3},\d{1,3},\d{1,3}$/.test(p.tint) &&
          typeof p.baseImage === "string" && p.baseImage.startsWith("/flavors/") &&
          Array.isArray(p.toppings) && typeof p.grams === "number"
      )
      .map((p) => ({ ...p, toppings: p.toppings.filter((t: unknown) => typeof t === "string" && toppingById(t)) }))
      .slice(0, MAX_PINS);
  } catch {
    return [];
  }
}

const photoBg = (tint: string) =>
  `radial-gradient(80% 70% at 50% 78%, rgba(${tint},0.75), rgba(${tint},0.18) 55%, #141215 100%)`;

export default function TheWall({ items }: { items: GalleryItem[] }) {
  const { creation } = useVisit();
  const [pins, setPins] = useState<Pin[]>([]);
  const [title, setTitle] = useState("");
  const [by, setBy] = useState("");
  const [lastPinned, setLastPinned] = useState<string | null>(null);
  const [fontReady, setFontReady] = useState(false);
  const galleryRef = useRef<HTMLDivElement>(null);
  const [nearGallery, setNearGallery] = useState(false);

  useEffect(() => setPins(readPins()), []);

  // The gallery paints its captions onto a canvas once, so wait for MIYO's display face first
  useEffect(() => {
    let live = true;
    document.fonts
      .load(`30px ${display.style.fontFamily}`)
      .catch(() => undefined)
      .finally(() => live && setFontReady(true));
    return () => { live = false; };
  }, []);

  // Build the WebGL wall and fetch its 15 photos only once the visitor is about a screen and a half away,
  // instead of while the hero is still loading
  useEffect(() => {
    const el = galleryRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNearGallery(true);
          observer.disconnect();
        }
      },
      { rootMargin: "150% 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const save = (next: Pin[]) => {
    setPins(next);
    try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* storage full or blocked: the wall still shows it this visit */ }
  };

  const pinIt = (e: FormEvent) => {
    e.preventDefault();
    if (!creation) return;
    const pin: Pin = {
      id: `${Date.now()}`,
      base: creation.base,
      baseImage: creation.baseImage,
      tint: creation.tint,
      toppings: creation.toppings,
      grams: creation.grams,
      title: title.trim() || `My ${creation.base} MIYO`,
      by: by.trim() || "a MIYO regular",
    };
    save([pin, ...pins].slice(0, MAX_PINS));
    setLastPinned(pin.id);
    setTitle("");
  };

  return (
    <section id="wall" className="relative z-30 paper-grid text-miyo-ink pt-28 md:pt-36 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <StepLabel n={3} textClass="text-miyo-ink/70">Post it on the wall</StepLabel>

        {/* Set like MIYO's "wanna knoww WHAT'S AT THE ^dessert BAR" drops */}
        <div className="mt-8 md:mt-10">
          <p className="font-sans font-bold text-2xl md:text-4xl tracking-tight">wanna be on</p>
          <h3 className="font-sans font-wide font-black uppercase text-miyo-red text-[11vw] lg:text-[8.5rem] xl:text-[9.5rem] leading-[0.82] tracking-tight whitespace-nowrap pt-6 md:pt-10">
            The{" "}
            <span className="relative inline-block">
              <HandNote className="absolute left-1/2 -translate-x-1/2 -top-[0.42em] text-miyo-ink text-[max(0.42em,20px)] normal-case font-bold -rotate-6 whitespace-nowrap">
                miyo
              </HandNote>
              <span className="font-hand font-bold text-miyo-ink text-[0.5em] align-top px-[0.08em]">^</span>
            </span>
            wall?
          </h3>
          <p className="mt-6 max-w-xl text-base md:text-lg text-miyo-ink/75 leading-relaxed">
            Every cup at MIYO ends up on someone&apos;s story.{" "}
            <strong className="text-miyo-ink font-bold">Name yours, sign it and pin it up</strong> next to the ones our guests made.
          </p>
        </div>

        <div className="mt-14 md:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 items-start">
          {/* The visitor's own polaroid */}
          <form onSubmit={pinIt} className="lg:col-span-5 relative w-full max-w-md mx-auto lg:max-w-none">
            <div className="relative bg-white p-4 pb-5 shadow-[0_25px_60px_rgba(0,0,0,0.18)] -rotate-2 border border-black/5">
              <span className="absolute -top-3 left-10 w-24 h-7 bg-miyo-pink/70 rotate-[-6deg]" />
              <div
                className="relative aspect-square overflow-hidden"
                style={{ background: creation ? photoBg(creation.tint) : "#141215" }}
              >
                {creation ? (
                  <CupArt
                    baseImage={creation.baseImage}
                    baseName={creation.base}
                    toppings={creation.toppings}
                    sizes="(min-width: 1024px) 300px, 60vw"
                    animateToppings={false}
                    className="absolute left-1/2 -translate-x-1/2 bottom-[6%] w-[58%] h-[80%]"
                  />
                ) : (
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-8">
                    <div className="w-24 h-28 border-2 border-dashed border-white/30 rounded-b-[2rem] rounded-t-md flex items-center justify-center font-display text-5xl text-white/40">
                      ?
                    </div>
                    <p className="mt-5 font-hand font-bold text-3xl text-white">no cup yet!</p>
                    <p className="mt-1 text-sm text-white/60">Build one at the bar and it&apos;ll show up here.</p>
                  </div>
                )}
              </div>

              {creation ? (
                <div className="pt-4">
                  <label className="sr-only" htmlFor="wall-title">Name your creation</label>
                  <input
                    id="wall-title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    maxLength={40}
                    placeholder={`name it… "My ${creation.base} MIYO"`}
                    className="w-full bg-transparent font-hand font-bold text-3xl text-miyo-ink placeholder:text-miyo-ink/30 border-b-2 border-dashed border-miyo-ink/20 focus:border-miyo-red outline-none pb-1"
                  />
                  <label className="sr-only" htmlFor="wall-by">Your name or handle</label>
                  <input
                    id="wall-by"
                    value={by}
                    onChange={(e) => setBy(e.target.value)}
                    maxLength={30}
                    placeholder="by… your name or @handle"
                    className="mt-3 w-full bg-transparent font-hand font-bold text-xl text-miyo-ink placeholder:text-miyo-ink/30 border-b-2 border-dashed border-miyo-ink/20 focus:border-miyo-red outline-none pb-1"
                  />
                  <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.2em] text-miyo-ink/50">
                    {creation.base} base · {creation.toppings.length} topping{creation.toppings.length === 1 ? "" : "s"} · ≈{creation.grams} g
                  </p>
                  <button
                    type="submit"
                    className="mt-4 w-full rounded-md bg-miyo-red hover:bg-miyo-ink text-white py-4 font-wide font-black uppercase text-sm tracking-[0.12em] transition-colors"
                  >
                    Pin it to the wall
                  </button>
                </div>
              ) : (
                <div className="pt-4">
                  <button
                    type="button"
                    onClick={() => goTo("build")}
                    className="w-full rounded-md bg-miyo-ink hover:bg-miyo-red text-white py-4 font-wide font-black uppercase text-sm tracking-[0.12em] transition-colors"
                  >
                    Build your cup first ↑
                  </button>
                </div>
              )}
            </div>
          </form>

          {/* Fresh pins */}
          <div className="lg:col-span-7">
            <div className="flex items-end justify-between gap-4 mb-6">
              <h4 className="font-display uppercase text-4xl md:text-5xl leading-none tracking-wide">Fresh on the wall</h4>
              <span className="text-[10px] md:text-[11px] font-bold uppercase tracking-[0.2em] text-miyo-ink/45 text-right">
                Saved on this device
              </span>
            </div>

            {pins.length === 0 ? (
              <div className="relative border-2 border-dashed border-miyo-ink/20 rounded-sm h-64 md:h-80 flex items-center justify-center">
                <div className="flex items-center gap-2 text-miyo-ink/60">
                  <HandArrow direction="left" className="w-12 h-10 hidden lg:block" />
                  <HandNote className="text-3xl md:text-4xl">your cup goes here ✦</HandNote>
                </div>
              </div>
            ) : (
              <ul className="grid grid-cols-2 md:grid-cols-3 gap-5 md:gap-6">
                <AnimatePresence initial={false}>
                  {pins.map((p, i) => (
                    <motion.li
                      key={p.id}
                      layout
                      initial={{ opacity: 0, y: -40, rotate: -12, scale: 0.9 }}
                      animate={{ opacity: 1, y: 0, rotate: [-3, 2, -1.5, 3, -2][i % 5], scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      transition={{ type: "spring", stiffness: 260, damping: 22 }}
                      className={cn(
                        "group relative bg-white p-2.5 pb-3 shadow-[0_14px_30px_rgba(0,0,0,0.16)] border border-black/5",
                        p.id === lastPinned && "ring-4 ring-miyo-yellow"
                      )}
                    >
                      <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-14 h-5 bg-miyo-yellow/80 rotate-[4deg]" />
                      <button
                        type="button"
                        onClick={() => save(pins.filter((x) => x.id !== p.id))}
                        aria-label={`Take "${p.title}" off the wall`}
                        className="absolute top-1 right-1 z-10 w-6 h-6 rounded-full bg-white/90 text-miyo-ink flex items-center justify-center opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                      <div className="relative aspect-square overflow-hidden" style={{ background: photoBg(p.tint) }}>
                        <CupArt
                          baseImage={p.baseImage}
                          baseName={p.base}
                          toppings={p.toppings}
                          sizes="160px"
                          animateToppings={false}
                          className="absolute left-1/2 -translate-x-1/2 bottom-[6%] w-[58%] h-[80%]"
                        />
                      </div>
                      <p className="mt-2 font-hand font-bold text-xl md:text-2xl leading-none truncate">{p.title}</p>
                      <p className="mt-1 font-hand text-base md:text-lg leading-none text-miyo-ink/60 truncate">by {p.by}</p>
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>
            )}

            <p className="mt-8 text-sm text-miyo-ink/70">
              Made the real thing? Post it and tag{" "}
              <a href={VISIT.instagram} target="_blank" rel="noopener noreferrer" className="font-bold text-miyo-red underline underline-offset-4">
                @miyodessertbar
              </a>{" "}
              to get on our actual wall.
            </p>
          </div>
        </div>
      </div>

      {/* The wall itself: real cups our guests built */}
      <div className="mt-24 md:mt-32 bg-miyo-ink text-white pt-20 pb-24">
        <div className="max-w-7xl mx-auto px-6 md:px-10 mb-10 md:mb-14 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <p className="font-bold uppercase text-[11px] md:text-xs tracking-[0.3em] text-white/55">Community creations</p>
            <h4 className="mt-3 font-display uppercase text-5xl md:text-7xl leading-[0.9] tracking-wide">
              Built by <span className="text-miyo-yellow">you lot</span>
            </h4>
          </div>
          <HandNote className="text-miyo-pink text-2xl md:text-3xl -rotate-2">drag to scroll the wall →</HandNote>
        </div>
        <div ref={galleryRef} className="relative h-[520px] md:h-[600px] w-full">
          {fontReady && nearGallery && (
            <CircularGallery items={items} bend={3} borderRadius={0.05} scrollEase={0.03} fontClassName="font-display font-normal" />
          )}
        </div>
      </div>
    </section>
  );
}
