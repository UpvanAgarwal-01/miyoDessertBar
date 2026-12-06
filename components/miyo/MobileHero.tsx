import Image from "next/image";
import { goTo } from "@/components/miyo/visit";

/**
 * The hero on phones: one screen, the MIYO logo over the finished cup, and the page scrolls normally.
 * (On larger screens the hero is the scroll-driven film instead.)
 */
export default function MobileHero() {
  return (
    <div className="md:hidden absolute inset-0 z-10 flex flex-col items-center justify-center px-6 pb-[18svh] text-center">
      <h1>
        <Image
          src="/brand/miyo-logo-white-lg.webp"
          alt="MIYO Dessert Bar"
          width={1100}
          height={549}
          priority
          unoptimized
          className="w-[80vw] max-w-[22rem] h-auto drop-shadow-[0_0_28px_rgba(236,72,153,0.55)]"
        />
        <span className="sr-only">: freestyle, self-serve soft serve in Bandra West, Mumbai</span>
      </h1>
      <p className="mt-5 whitespace-nowrap font-bold uppercase text-[10px] min-[380px]:text-[11px] tracking-[0.18em] text-white/80 [text-shadow:0_2px_12px_rgba(0,0,0,0.7)]">
        Bandra West · Open 7 days · Late nights
      </p>
      <button
        onClick={() => goTo("build")}
        className="mt-8 px-8 py-4 bg-miyo-red text-white font-wide font-black uppercase text-sm tracking-[0.12em] rounded-full active:bg-white active:text-miyo-red transition-colors shadow-[0_0_40px_rgba(183,24,21,0.55)]"
      >
        Grab a cup ↓
      </button>
    </div>
  );
}
