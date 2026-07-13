"use client";

import { motion } from "framer-motion";

export default function Loader({ progress }: { progress: number }) {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050505] text-white"
    >
      <div className="flex flex-col items-center gap-6 w-full max-w-xs px-6">
        {/* Minimal spinner & text */}
        <div className="text-xl tracking-widest font-light text-white/80">
          MIYO DESSERT BAR 
        </div>
        
        {/* Progress Bar Container */}
        <div className="w-full h-[1px] bg-white/10 relative overflow-hidden">
          {/* Progress Bar Fill */}
          <motion.div
            className="absolute left-0 top-0 h-full bg-white"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ ease: "easeOut", duration: 0.1 }}
          />
        </div>
        
        {/* Percentage */}
        <div className="text-xs font-mono tracking-widest text-white/50">
          {progress.toString().padStart(3, "0")}%
        </div>
      </div>
    </motion.div>
  );
}
