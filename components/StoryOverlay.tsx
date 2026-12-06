"use client";

import Image from "next/image";
import { motion, useMotionValue, useMotionValueEvent, useTransform, MotionValue } from "framer-motion";
import { HandNote } from "@/components/miyo/ui";
import { goTo } from "@/components/miyo/visit";

// The four beats over the hero film, in MIYO's own words: the bar, the rules (there are none),
// how you pay, and the invitation in
export default function StoryOverlay({ progress }: { progress: MotionValue<number> }) {
  // Follow the hero's progress through a plain motion value. Fed straight from useScroll, framer
  // hands opacity fades to the browser's native scroll timeline, which tracks the whole page
  // instead of just the hero, so the beats would drift further out of place the longer the page gets
  const scrollYProgress = useMotionValue(progress.get());
  useMotionValueEvent(progress, "change", (v) => scrollYProgress.set(v));

  // Beat A: 0% - 20%
  const opacityA = useTransform(scrollYProgress, [0, 0.05, 0.15, 0.2], [0, 1, 1, 0]);
  const yA = useTransform(scrollYProgress, [0, 0.2], [20, -20]);

  // Beat B: 25% - 45%
  const opacityB = useTransform(scrollYProgress, [0.22, 0.28, 0.42, 0.48], [0, 1, 1, 0]);
  const yB = useTransform(scrollYProgress, [0.22, 0.48], [20, -20]);

  // Beat C: 50% - 70%
  const opacityC = useTransform(scrollYProgress, [0.48, 0.52, 0.68, 0.72], [0, 1, 1, 0]);
  const yC = useTransform(scrollYProgress, [0.48, 0.72], [20, -20]);

  // Beat D: 75% - 100%, stays up at the end
  const opacityD = useTransform(scrollYProgress, [0.72, 0.8, 0.95, 1], [0, 1, 1, 1]);
  const yD = useTransform(scrollYProgress, [0.72, 1], [20, 0]);
  const pointerD = useTransform(opacityD, (o) => (o > 0.5 ? "auto" : "none"));

  // Scroll Indicator Fade
  const scrollIndicatorOpacity = useTransform(scrollYProgress, [0, 0.05], [1, 0]);

  const shadow = "[text-shadow:0_4px_30px_rgba(0,0,0,0.55)]";

  return (
    <div className="absolute inset-0 pointer-events-none z-10 hidden md:flex flex-col items-center justify-center p-6 md:p-8">

      {/* Scroll Indicator */}
      <motion.div
        style={{ opacity: scrollIndicatorOpacity }}
        className="absolute bottom-10 flex flex-col items-center gap-2"
      >
        <HandNote className="text-miyo-yellow text-xl">scroll to come in</HandNote>
        <div className="w-[2px] h-12 bg-gradient-to-b from-miyo-yellow to-transparent" />
      </motion.div>

      {/* Beat A: the bar */}
      <motion.div style={{ opacity: opacityA, y: yA }} className="absolute text-center flex flex-col items-center max-w-4xl">
        <HandNote className="text-miyo-pink text-3xl md:text-4xl -rotate-3 mb-1">welcome to</HandNote>
        <h1>
          <Image
            src="/brand/miyo-wordmark-white.webp"
            alt="MIYO Dessert Bar"
            width={900}
            height={399}
            loading="eager"
            unoptimized
            className="w-[62vw] md:w-[26rem] h-auto drop-shadow-[0_4px_30px_rgba(0,0,0,0.55)]"
          />
          <span className="sr-only">: freestyle, self-serve soft serve in Bandra West, Mumbai</span>
        </h1>
        <p className={`font-display uppercase text-2xl md:text-4xl tracking-wide mt-3 ${shadow}`}>
          The cooler kind of a bar
        </p>
        <p className="mt-4 font-bold uppercase text-[11px] md:text-xs tracking-[0.3em] text-white/70">
          Freestyle dessert bar · Bandra West, Mumbai
        </p>
      </motion.div>

      {/* Beat B: no rules */}
      <motion.div style={{ opacity: opacityB, y: yB }} className="absolute text-center flex flex-col items-center max-w-4xl">
        <h2 className={`font-display uppercase text-6xl md:text-[8.5rem] leading-[0.9] tracking-wide ${shadow}`}>
          No menu.
          <br />
          <span className="text-miyo-yellow">No rules.</span>
        </h2>
        <p className="mt-6 text-base md:text-xl font-semibold text-white/85 max-w-md">
          Grab a cup. Fill it your own way. Soft serve, brownies, cookie dough, sauces. Your call.
        </p>
      </motion.div>

      {/* Beat C: weigh and pay */}
      <motion.div style={{ opacity: opacityC, y: yC }} className="absolute text-center flex flex-col items-center max-w-4xl">
        <h2 className={`font-sans font-wide font-black uppercase text-5xl md:text-8xl leading-[0.88] ${shadow}`}>
          Weigh it.
          <br />
          Pay for it.
        </h2>
        <p className="mt-6 text-base md:text-xl font-semibold text-white/85 max-w-md">
          No fixed prices. You pay by weight for exactly what&apos;s in your cup.
        </p>
        <HandNote className="mt-3 text-miyo-pink text-2xl md:text-3xl rotate-[-2deg]">so go as crazy as you like</HandNote>
      </motion.div>

      {/* Beat D: come in */}
      <motion.div
        style={{ opacity: opacityD, y: yD, pointerEvents: pointerD }}
        className="absolute text-center flex flex-col items-center max-w-4xl"
      >
        <h2>
          <Image
            src="/brand/miyo-logo-white-lg.webp"
            alt="MIYO Dessert Bar"
            width={1100}
            height={549}
            unoptimized
            className="w-[80vw] max-w-[22rem] md:max-w-none md:w-[36rem] h-auto drop-shadow-[0_0_28px_rgba(236,72,153,0.55)]"
          />
        </h2>
        <p className="mt-6 font-bold uppercase text-[11px] md:text-sm tracking-[0.3em] text-white/75 mb-10">
          Bandra West · Open 7 days · Late nights
        </p>
        <button
          onClick={() => goTo("build")}
          className="px-8 py-4 bg-miyo-red text-white font-wide font-black uppercase text-sm tracking-[0.12em] rounded-full hover:bg-white hover:text-miyo-red transition-colors shadow-[0_0_40px_rgba(183,24,21,0.55)]"
        >
          Grab a cup ↓
        </button>
      </motion.div>

    </div>
  );
}
