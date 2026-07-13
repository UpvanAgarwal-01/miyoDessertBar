"use client";

import { motion, useScroll, useTransform, MotionValue } from "framer-motion";

export default function StoryOverlay({ progress }: { progress?: MotionValue<number> }) {
  const { scrollYProgress: globalScroll } = useScroll();
  const scrollYProgress = progress || globalScroll;

  // Beat A: 0% - 20%
  const opacityA = useTransform(scrollYProgress, [0, 0.05, 0.15, 0.2], [0, 1, 1, 0]);
  const yA = useTransform(scrollYProgress, [0, 0.2], [20, -20]);

  // Beat B: 25% - 45%
  const opacityB = useTransform(scrollYProgress, [0.22, 0.28, 0.42, 0.48], [0, 1, 1, 0]);
  const yB = useTransform(scrollYProgress, [0.22, 0.48], [20, -20]);

  // Beat C: 50% - 70%
  const opacityC = useTransform(scrollYProgress, [0.48, 0.52, 0.68, 0.72], [0, 1, 1, 0]);
  const yC = useTransform(scrollYProgress, [0.48, 0.72], [20, -20]);

  // Beat D: 75% - 100%
  const opacityD = useTransform(scrollYProgress, [0.72, 0.8, 0.95, 1], [0, 1, 1, 1]); // Keeping it visible at the end
  const yD = useTransform(scrollYProgress, [0.72, 1], [20, 0]);

  // Scroll Indicator Fade
  const scrollIndicatorOpacity = useTransform(scrollYProgress, [0, 0.05], [1, 0]);

  return (
    <div className="absolute inset-0 pointer-events-none z-10 flex flex-col items-center justify-center p-8">
      
      {/* Scroll Indicator */}
      <motion.div 
        style={{ opacity: scrollIndicatorOpacity }}
        className="absolute bottom-12 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-white/50">Scroll to explore</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-white/50 to-transparent" />
      </motion.div>

      {/* Beat A */}
      <motion.div
        style={{ opacity: opacityA, y: yA }}
        className="absolute text-center flex flex-col items-center max-w-2xl"
      >
        <h2 className="text-4xl md:text-7xl font-bold tracking-tight mb-6">
          Dessert, <span className="text-white/80 italic font-serif">Unscripted.</span>
        </h2>
        <p className="text-sm md:text-xl text-white/60 font-light tracking-wide max-w-sm">
          Create what you crave. No rules. No limits.
        </p>
      </motion.div>

      {/* Beat B */}
      <motion.div
        style={{ opacity: opacityB, y: yB }}
        className="absolute text-center flex flex-col items-center max-w-2xl"
      >
        <h2 className="text-4xl md:text-7xl font-bold tracking-tight mb-6">
          Build Your Own <br /> Indulgence
        </h2>
        <p className="text-sm md:text-xl text-white/60 font-light tracking-wide max-w-md">
          Fresh gelato. Brownies. Mochi. Cheesecake. You decide.
        </p>
      </motion.div>

      {/* Beat C */}
      <motion.div
        style={{ opacity: opacityC, y: yC }}
        className="absolute text-center flex flex-col items-center max-w-2xl"
      >
        <h2 className="text-4xl md:text-7xl font-bold tracking-tight mb-6">
          Priced by You
        </h2>
        <p className="text-sm md:text-xl text-white/60 font-light tracking-wide">
          Pay only for what you create.
        </p>
      </motion.div>

      {/* Beat D */}
      <motion.div
        style={{ opacity: opacityD, y: yD }}
        className="absolute text-center flex flex-col items-center max-w-2xl pointer-events-auto"
      >
        <h2 className="text-5xl md:text-8xl font-bold tracking-tighter mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white to-white/50">
          Tonight Starts at Miyo
        </h2>
        <p className="text-sm md:text-xl text-white/50 font-light tracking-widest uppercase mb-12">
          Bandra • Late Nights • Endless Combinations
        </p>
        <button className="px-8 py-4 bg-white text-black text-sm uppercase tracking-[0.2em] font-semibold rounded-full hover:bg-white/90 transition-all shadow-[0_0_40px_rgba(255,255,255,0.2)]">
          Start Creating
        </button>
      </motion.div>

    </div>
  );
}
