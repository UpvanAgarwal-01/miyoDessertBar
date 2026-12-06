import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** A tilted red sticker, the way MIYO slaps labels on its posters */
export function Sticker({ children, className, tone = "red" }: {
  children: ReactNode;
  className?: string;
  tone?: "red" | "white" | "yellow" | "pink" | "blue";
}) {
  const tones = {
    red: "bg-miyo-red text-white",
    white: "bg-white text-miyo-red",
    yellow: "bg-miyo-yellow text-miyo-ink",
    pink: "bg-miyo-pink text-white",
    blue: "bg-miyo-blue text-white",
  };
  return (
    <span
      className={cn(
        "inline-block -rotate-2 px-2.5 py-1 font-sans font-wide font-black uppercase text-[11px] md:text-xs tracking-[0.12em] leading-none shadow-[2px_2px_0_rgba(0,0,0,0.35)]",
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  );
}

/** "STEP 03 · Fill it your own way": where the visitor is in their trip through the bar */
export function StepLabel({ n, children, className, tone = "red", textClass = "text-white/70" }: {
  n: number;
  children: ReactNode;
  className?: string;
  tone?: "red" | "white" | "yellow" | "pink" | "blue";
  textClass?: string;
}) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <Sticker tone={tone}>Step {String(n).padStart(2, "0")}</Sticker>
      <span className={cn("font-sans font-bold uppercase text-[11px] md:text-xs tracking-[0.28em]", textClass)}>
        {children}
      </span>
    </div>
  );
}

/** A loose, hand-drawn arrow for handwritten notes */
export function HandArrow({ className, direction = "down-right" }: {
  className?: string;
  direction?: "down-right" | "down-left" | "down" | "right" | "left" | "up-right" | "up-left";
}) {
  const turn = {
    "down-right": "",
    "down-left": "-scale-x-100",
    down: "rotate-[35deg]",
    right: "-rotate-[50deg]",
    left: "-scale-x-100 -rotate-[50deg]",
    "up-right": "-scale-y-100",
    "up-left": "-scale-x-100 -scale-y-100",
  }[direction];
  return (
    <svg
      viewBox="0 0 80 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={cn("w-14 h-11", turn, className)}
    >
      <path d="M6 9c18-6 40-1 52 14 6 8 8 18 7 30" />
      <path d="M55 43l10 12 8-15" />
    </svg>
  );
}

/** Handwritten note in Caveat, optionally with a hand-drawn arrow */
export function HandNote({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cn("font-hand font-bold leading-none", className)}>{children}</span>;
}

/** Wide, heavy, all-caps headline, MIYO's poster voice */
export function Headline({ children, className, as: Tag = "h2" }: {
  children: ReactNode;
  className?: string;
  as?: "h1" | "h2" | "h3";
}) {
  return (
    <Tag className={cn("font-sans font-wide font-black uppercase leading-[0.88] tracking-[-0.01em]", className)}>
      {children}
    </Tag>
  );
}

export const VISIT = {
  address: "Shop 3, Silvercroft, Junction of 16th & 33rd Rd, Bandra West, Mumbai 400050",
  shortAddress: "Shop 3, Silvercroft, Bandra West",
  maps: "https://maps.app.goo.gl/hV1j75ysVh1nr6hn6",
  reviews:
    "https://www.google.com/maps/place/Miyo+Dessert+Bar/@19.0655172,72.8308469,17z/data=!4m8!3m7!1s0x3be7c98077071b9b:0xcf61c993cc97ed8b!8m2!3d19.0655172!4d72.8308469!9m1!1b1",
  instagram: "https://www.instagram.com/miyodessertbar/",
  hiring: "people@miyofoods.com",
  hours: [
    { days: "Sun – Thu", time: "12 PM – 12:20 AM" },
    { days: "Fri & Sat", time: "12 PM – 1:20 AM" },
  ],
};
