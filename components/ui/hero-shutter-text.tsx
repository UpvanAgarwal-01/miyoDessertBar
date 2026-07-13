/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface HeroTextProps {
  text?: string;
  className?: string;
  primaryColor?: string;
  highlightColor?: string;
}

export default function HeroText({
  text = "IMMERSE",
  className = "",
  primaryColor = "text-zinc-900 dark:text-white",
  highlightColor = "text-indigo-600 dark:text-emerald-400",
}: HeroTextProps) {
  const [count, setCount] = useState(0);
  const characters = text.split("");

  return (
    <div
      className={`relative flex flex-col items-center justify-center transition-colors duration-700 ${className}`}
    >
      {/* Main Text Container */}
      <div className="relative z-10 w-full px-4 flex flex-col items-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={count}
            className="flex flex-wrap justify-center items-center w-full"
          >
            {characters.map((char, i) => (
              <div
                key={i}
                className="relative px-[0.1vw] overflow-hidden group"
              >
                {/* Main Character */}
                <motion.span
                  initial={{ opacity: 0, filter: "blur(10px)" }}
                  whileInView={{ opacity: 1, filter: "blur(0px)" }}
                  viewport={{ once: false, amount: 0.5 }}
                  transition={{ delay: i * 0.04 + 0.3, duration: 0.8 }}
                  className={`text-[8vw] md:text-[5vw] leading-none font-black tracking-tighter ${primaryColor}`}
                >
                  {char === " " ? "\u00A0" : char}
                </motion.span>

                {/* Top Slice Layer */}
                <motion.span
                  initial={{ x: "-100%", opacity: 0 }}
                  whileInView={{ x: "100%", opacity: [0, 1, 0] }}
                  viewport={{ once: false, amount: 0.5 }}
                  transition={{
                    duration: 0.7,
                    delay: i * 0.04,
                    ease: "easeInOut",
                  }}
                  className={`absolute inset-0 text-[8vw] md:text-[5vw] leading-none font-black z-10 pointer-events-none ${highlightColor}`}
                  style={{ clipPath: "polygon(0 0, 100% 0, 100% 35%, 0 35%)" }}
                >
                  {char}
                </motion.span>

                {/* Middle Slice Layer */}
                <motion.span
                  initial={{ x: "100%", opacity: 0 }}
                  whileInView={{ x: "-100%", opacity: [0, 1, 0] }}
                  viewport={{ once: false, amount: 0.5 }}
                  transition={{
                    duration: 0.7,
                    delay: i * 0.04 + 0.1,
                    ease: "easeInOut",
                  }}
                  className={`absolute inset-0 text-[8vw] md:text-[5vw] leading-none font-black z-10 pointer-events-none ${primaryColor} opacity-50`}
                  style={{
                    clipPath: "polygon(0 35%, 100% 35%, 100% 65%, 0 65%)",
                  }}
                >
                  {char}
                </motion.span>

                {/* Bottom Slice Layer */}
                <motion.span
                  initial={{ x: "-100%", opacity: 0 }}
                  whileInView={{ x: "100%", opacity: [0, 1, 0] }}
                  viewport={{ once: false, amount: 0.5 }}
                  transition={{
                    duration: 0.7,
                    delay: i * 0.04 + 0.2,
                    ease: "easeInOut",
                  }}
                  className={`absolute inset-0 text-[8vw] md:text-[5vw] leading-none font-black z-10 pointer-events-none ${highlightColor}`}
                  style={{
                    clipPath: "polygon(0 65%, 100% 65%, 100% 100%, 0 100%)",
                  }}
                >
                  {char}
                </motion.span>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Logic for interaction removed from UI for footer display, but kept as hidden trigger if needed */}
      <button 
        onClick={() => setCount(c => c + 1)} 
        className="sr-only" 
        aria-label="Re-shutter"
      />
    </div>
  );
}
