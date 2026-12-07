"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import RingLight from "@/components/miyo/RingLight";
import { cn } from "@/lib/utils";
import { display } from "@/components/fonts";
import { HandNote, StepLabel, Sticker, VISIT } from "@/components/miyo/ui";
import { DROPS, dropsFor, isLive, mumbaiToday, shortDate, type Drop } from "@/content/drops";
import type { GalleryItem } from "@/components/ui/circular-gallery-2";

const CircularGallery = dynamic(
  () => import("@/components/ui/circular-gallery-2").then((mod) => mod.CircularGallery),
  { ssr: false }
);

// The server can't know the visitor's date, so the first render uses the newest drop's start date
// (the same on server and client), then switches to today's date in Mumbai once the page is running
const FIRST_RENDER_DAY = DROPS.reduce((latest, d) => (d.from > latest ? d.from : latest), "");

function when(drop: Drop, today: string) {
  if (!isLive(drop, today)) return `Last seen ${shortDate(drop.until ?? drop.from)}`;
  if (drop.until) return `Till ${shortDate(drop.until)}`;
  return `Since ${shortDate(drop.from)}`;
}

/** The big pinned polaroid for the headline drop */
function FeaturedDrop({ drop, today }: { drop: Drop; today: string }) {
  return (
    <article className="relative bg-white p-3 pb-5 md:p-4 md:pb-6 shadow-[0_25px_60px_rgba(0,0,0,0.18)] -rotate-1 border border-black/5">
      <span className="absolute -top-3 left-1/2 -translate-x-1/2 w-28 h-7 bg-miyo-yellow/80 rotate-2 z-10" />
      <div className="relative overflow-hidden bg-miyo-ink" style={{ aspectRatio: drop.aspect }}>
        <Image src={drop.image} alt={drop.imageAlt} fill sizes="(min-width: 1024px) 640px, 92vw" className="object-cover" />
        <Sticker className="absolute top-3 left-3">{drop.kicker}</Sticker>
      </div>
      <div className="pt-4 md:pt-5 px-1 md:px-2">
        <div className="flex items-baseline justify-between gap-3">
          <h4 className="font-display uppercase text-3xl md:text-[2.6rem] leading-[0.95] tracking-wide">{drop.title}</h4>
          <span className="flex-none font-hand font-bold text-xl md:text-2xl text-miyo-red -rotate-2">{when(drop, today)}</span>
        </div>
        <p className="mt-2 text-sm md:text-base text-miyo-ink/75 leading-relaxed">{drop.blurb}</p>
        {drop.items && (
          <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Toppings">
            {drop.items.map((item) => (
              <li key={item} className="rounded-full border border-miyo-ink/15 px-2.5 py-1 text-[11px] md:text-xs font-semibold uppercase tracking-[0.08em]">
                {item}
              </li>
            ))}
          </ul>
        )}
        <a
          href={drop.post}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-block font-bold uppercase text-[11px] tracking-[0.2em] text-miyo-red hover:underline underline-offset-4"
        >
          See it on Instagram ↗
        </a>
      </div>
    </article>
  );
}

/** A smaller pinned card for the other drops this week */
function PinnedDrop({ drop, today, tilt }: { drop: Drop; today: string; tilt: string }) {
  return (
    <article className={cn("relative bg-white p-2.5 pb-4 shadow-[0_18px_40px_rgba(0,0,0,0.16)] border border-black/5", tilt)}>
      <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-16 h-5 bg-miyo-pink/70 -rotate-3 z-10" />
      <div className="relative overflow-hidden bg-miyo-ink aspect-[4/3]">
        <Image src={drop.image} alt={drop.imageAlt} fill sizes="(min-width: 1024px) 240px, 46vw" className="object-cover" />
      </div>
      <div className="pt-3 px-1">
        <p className="font-bold uppercase text-[10px] tracking-[0.2em] text-miyo-red">{drop.kicker}</p>
        <h4 className="mt-1 font-display uppercase text-xl md:text-2xl leading-none tracking-wide">{drop.title}</h4>
        <p className="mt-1 font-hand font-bold text-lg leading-none text-miyo-ink/60">{when(drop, today)}</p>
        {drop.items && (
          <ul className="mt-2 space-y-0.5 text-xs md:text-[13px] text-miyo-ink/75 leading-snug">
            {drop.items.map((item) => (
              <li key={item}>
                {item}
                {drop.newItems?.includes(item) && (
                  <span className="ml-1.5 align-middle font-bold uppercase text-[9px] tracking-[0.15em] text-white bg-miyo-red px-1 py-px">new</span>
                )}
              </li>
            ))}
          </ul>
        )}
        <a
          href={drop.post}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2.5 inline-block font-bold uppercase text-[10px] tracking-[0.2em] text-miyo-red hover:underline underline-offset-4"
          aria-label={`${drop.title} on Instagram`}
        >
          On Instagram ↗
        </a>
      </div>
    </article>
  );
}

export default function TheWall({ items }: { items: GalleryItem[] }) {
  const [today, setToday] = useState(FIRST_RENDER_DAY);
  const [fontReady, setFontReady] = useState(false);
  const galleryRef = useRef<HTMLDivElement>(null);
  const [nearGallery, setNearGallery] = useState(false);

  useEffect(() => setToday(mumbaiToday()), []);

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

  const { featured, others } = dropsFor(today);

  return (
    <section id="wall" className="relative z-30 paper-grid text-miyo-ink pt-24 md:pt-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <StepLabel n={3} textClass="text-miyo-ink/70">See what&apos;s fresh</StepLabel>

        {/* Set like MIYO's "wanna knoww WHAT'S AT THE ^dessert BAR" posts */}
        <div className="mt-6 md:mt-8 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5">
          <div>
            <p className="font-sans font-bold text-xl md:text-3xl tracking-tight">wanna knoww what&apos;s</p>
            <h3 className="font-sans font-wide font-black uppercase text-miyo-red text-[9vw] md:text-[5.5rem] xl:text-[6.5rem] leading-[0.82] tracking-tight whitespace-nowrap pt-5 md:pt-7">
              Fresh{" "}
              <span className="relative inline-block">
                <HandNote className="absolute left-1/2 -translate-x-1/2 -top-[0.5em] text-miyo-ink text-[max(0.42em,18px)] normal-case font-bold -rotate-6 whitespace-nowrap">
                  on the
                </HandNote>
                <span className="font-hand font-bold text-miyo-ink text-[0.5em] align-top px-[0.08em]">^</span>
              </span>
              wall?
            </h3>
          </div>
          <p className="max-w-sm text-sm md:text-base text-miyo-ink/75 leading-relaxed lg:pb-2">
            <strong className="text-miyo-ink font-bold">New flavours, specials and limited drops</strong>, straight from our Instagram.
            Here while they last.
          </p>
        </div>

        <div className="mt-10 md:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {featured && (
            <div className="lg:col-span-7">
              <FeaturedDrop drop={featured} today={today} />
            </div>
          )}
          {others.length > 0 && (
            <div className="lg:col-span-5 grid grid-cols-2 gap-4 md:gap-5 lg:pt-6">
              {others.slice(0, 2).map((d, i) => (
                <PinnedDrop key={d.id} drop={d} today={today} tilt={i % 2 ? "rotate-2 mt-4" : "-rotate-1"} />
              ))}
              <p className="col-span-2 mt-2 text-sm text-miyo-ink/70">
                Made the real thing? Post it and tag{" "}
                <a href={VISIT.instagram} target="_blank" rel="noopener noreferrer" className="font-bold text-miyo-red underline underline-offset-4">
                  @miyodessertbar
                </a>{" "}
                to get on our actual wall.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* The wall itself: real cups our guests built */}
      <div className="mt-16 md:mt-20 bg-miyo-ink text-white pt-16 pb-20">
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 mb-10 md:mb-14 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <p className="font-bold uppercase text-[11px] md:text-xs tracking-[0.3em] text-white/55">Community creations</p>
            <h4 className="mt-3 font-display uppercase text-5xl md:text-7xl leading-[0.9] tracking-wide">
              Built by <span className="text-miyo-yellow">you lot</span>
            </h4>
          </div>
          <HandNote className="text-miyo-pink text-2xl md:text-3xl -rotate-2">drag to scroll the wall →</HandNote>
        </div>
        <div ref={galleryRef} data-cursor="drag" className="relative h-[520px] md:h-[600px] w-full">
          {/* The "LOOK MOM I MADE IT!" ring light from the bar, glowing behind the wall */}
          <RingLight />
          {fontReady && nearGallery && (
            <div className="absolute inset-0 z-10">
              <CircularGallery items={items} bend={3} borderRadius={0.05} scrollEase={0.03} fontClassName="font-display font-normal" />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
