"use client";

import { motion, useSpring, useTransform, type MotionValue } from "framer-motion";

// Progress arrives as a motion value, so the bar and the count update without re-rendering anything
export default function Loader({ progress }: { progress: MotionValue<number> }) {
  const bar = useSpring(progress, { stiffness: 300, damping: 40 });
  const percent = useTransform(progress, (p) => `${String(Math.round(p * 100)).padStart(3, "0")}%`);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center tile-grid text-white"
    >
      <div className="flex flex-col items-center gap-5 w-full max-w-xs px-6">
        <div className="text-center">
          <div className="font-sans font-wide font-black text-6xl leading-none tracking-tight">MiYO</div>
          <div className="mt-2 font-bold uppercase text-[10px] tracking-[0.45em] text-white/60">Dessert bar</div>
        </div>

        <div className="w-full h-[3px] bg-white/10 relative overflow-hidden rounded-full">
          <motion.div
            className="absolute inset-0 origin-left bg-miyo-red"
            style={{ scaleX: bar }}
          />
        </div>

        <div className="flex w-full items-center justify-between">
          <span className="font-hand font-bold text-xl text-miyo-pink">opening the doors…</span>
          <motion.span className="font-mono text-xs tracking-widest text-white/50">{percent}</motion.span>
        </div>
      </div>
    </motion.div>
  );
}
