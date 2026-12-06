"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { motion, useMotionValue, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";
import { HandNote, Sticker } from "@/components/miyo/ui";

export type Chapter = {
  /** One or two words for its checkpoint, e.g. "The plan" */
  tag: string;
  when?: string;
  title: string;
  body: ReactNode;
  kicker?: string;
  /** `ratio` is width / height */
  image?: { src: string; alt: string; caption: string; ratio: number };
};

const TONES = ["red", "yellow", "pink"] as const;

/**
 * The story told sideways: the section pins in place and scrolling down slides the chapters across,
 * with a row of checkpoints underneath that fills as you go. Tap a checkpoint to jump to its chapter.
 */
export default function HorizontalStory({ chapters, eyebrow, heading }: { chapters: Chapter[]; eyebrow: string; heading: ReactNode }) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLOListElement>(null);
  // How far the chapters slide in all, which is also how much extra page the section takes up
  const [distance, setDistance] = useState(0);
  // Scroll positions (within the section) where each chapter sits in the middle of the screen
  const stops = useRef<number[]>([]);
  const [active, setActive] = useState(0);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, (p) => -p * distance);
  const fill = useMotionValue(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const measure = () => {
      const vw = window.innerWidth;
      const total = Math.max(0, track.scrollWidth - vw);
      const panels = Array.from(track.querySelectorAll<HTMLElement>("[data-chapter]"));
      stops.current = panels.map((el) => Math.min(total, Math.max(0, el.offsetLeft + el.offsetWidth / 2 - vw / 2)));
      setDistance(total);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  // Where along the chapters the visitor is, as a fractional chapter index
  const follow = (p: number) => {
    const s = stops.current;
    if (s.length < 2) return;
    const at = p * distance;
    let t = 0;
    if (at >= s[s.length - 1]) t = s.length - 1;
    else {
      for (let i = 0; i < s.length - 1; i++) {
        if (at >= s[i] && at < s[i + 1]) {
          t = i + (at - s[i]) / (s[i + 1] - s[i] || 1);
          break;
        }
      }
    }
    fill.set(t / (s.length - 1));
    setActive(Math.round(t));
  };
  useMotionValueEvent(scrollYProgress, "change", follow);
  useEffect(() => follow(scrollYProgress.get()), [distance]); // eslint-disable-line react-hooks/exhaustive-deps

  const jumpTo = (i: number) => {
    const section = sectionRef.current;
    if (!section) return;
    const top = section.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + (stops.current[i] ?? 0), behavior: "smooth" });
  };

  const last = chapters.length - 1;

  return (
    <section ref={sectionRef} className="relative tile-grid" style={{ height: `calc(100svh + ${distance}px)` }} aria-label={eyebrow}>
      <div className="sticky top-0 h-[100svh] overflow-hidden flex flex-col pt-16">
        <div className="flex-1 min-h-0 flex items-center">
          <motion.ol ref={trackRef} style={{ x }} className="flex items-center gap-10 md:gap-16 px-6 md:px-16 will-change-transform">
            {/* Title card */}
            <li className="flex-none w-[80vw] md:w-[34rem]">
              <Sticker>{eyebrow}</Sticker>
              <h2 className="mt-5 font-display uppercase text-6xl md:text-8xl leading-[0.9] tracking-wide">{heading}</h2>
              <HandNote className="mt-6 block text-miyo-pink text-2xl md:text-3xl -rotate-2">keep scrolling, it goes sideways →</HandNote>
            </li>

            {chapters.map((c, i) => (
              <li
                key={c.title}
                data-chapter
                aria-current={i === active ? "step" : undefined}
                className={cn(
                  "flex-none grid gap-5 md:gap-10 items-center transition-opacity duration-500",
                  c.image ? "w-[86vw] md:w-[54rem] lg:w-[62rem] md:grid-cols-12" : "w-[86vw] md:w-[36rem]",
                  i === active ? "opacity-100" : "opacity-40"
                )}
              >
                <div className={cn(c.image && "md:col-span-7")}>
                  <div className="flex items-center gap-4">
                    <span className="font-display text-5xl md:text-6xl leading-none text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,0.55)]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {c.when && <Sticker tone={TONES[i % 3]}>{c.when}</Sticker>}
                  </div>
                  <h3 className="mt-3 md:mt-4 font-sans font-wide font-black uppercase text-[1.7rem] md:text-5xl leading-[0.92]">{c.title}</h3>
                  <p className="mt-3 md:mt-5 text-[15px] md:text-lg leading-relaxed text-white/75 max-w-xl [&_strong]:text-white [&_strong]:font-bold">
                    {c.body}
                  </p>
                  {c.kicker && <p className="mt-3 md:mt-4 font-sans font-wide font-black uppercase text-lg md:text-2xl text-miyo-pink">{c.kicker}</p>}
                </div>

                {c.image && (
                  <figure className={cn("md:col-span-5 relative bg-white p-2 pb-9 md:p-2.5 md:pb-11 shadow-[0_24px_60px_rgba(0,0,0,0.55)]", i % 2 ? "-rotate-2" : "rotate-2")}>
                    <div className="relative overflow-hidden bg-black max-h-[24svh] md:max-h-[52svh]" style={{ aspectRatio: c.image.ratio }}>
                      <Image src={c.image.src} alt={c.image.alt} fill sizes="(min-width: 1024px) 420px, (min-width: 768px) 360px, 86vw" className="object-cover" />
                    </div>
                    <figcaption className="absolute bottom-2 md:bottom-2.5 left-3 font-hand font-bold text-miyo-ink text-xl md:text-2xl leading-none">
                      {c.image.caption}
                    </figcaption>
                  </figure>
                )}
              </li>
            ))}

            {/* A little breathing room after the last chapter */}
            <li aria-hidden className="hidden md:block flex-none w-[6vw]" />
          </motion.ol>
        </div>

        {/* The checkpoints: one per chapter, filling up as you go */}
        <nav aria-label="Chapters" className="flex-none px-8 md:px-16 pb-8 md:pb-10 pt-4">
          <div className="relative max-w-5xl mx-auto h-14 md:h-16">
            <div className="absolute left-0 right-0 top-3.5 h-[2px] bg-white/15">
              <motion.div style={{ scaleX: fill }} className="absolute inset-0 origin-left bg-miyo-pink" />
            </div>
            <ol>
              {chapters.map((c, i) => {
                const reached = i <= active;
                return (
                  <li key={c.title} className="absolute top-0 -translate-x-1/2 flex flex-col items-center" style={{ left: `${(i / last) * 100}%` }}>
                    <button
                      onClick={() => jumpTo(i)}
                      aria-label={`Chapter ${i + 1}: ${c.title}`}
                      aria-current={i === active ? "step" : undefined}
                      className={cn(
                        "w-7 h-7 rounded-full border font-mono text-[10px] font-bold flex items-center justify-center transition-all duration-300",
                        i === active
                          ? "bg-miyo-red border-miyo-red text-white scale-125 shadow-[0_0_18px_rgba(236,72,153,0.6)]"
                          : reached
                            ? "bg-miyo-pink border-miyo-pink text-miyo-ink"
                            : "bg-miyo-ink border-white/30 text-white/60 hover:border-white"
                      )}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </button>
                    <span
                      className={cn(
                        "hidden md:block mt-2 whitespace-nowrap font-bold uppercase text-[10px] tracking-[0.18em] transition-colors",
                        i === active ? "text-white" : "text-white/40"
                      )}
                    >
                      {c.tag}
                    </span>
                  </li>
                );
              })}
            </ol>
          </div>
        </nav>
      </div>
    </section>
  );
}
