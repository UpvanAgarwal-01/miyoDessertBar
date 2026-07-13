"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) { return twMerge(clsx(inputs)); }

const FLAVORS = [
  { id: 1, name: "Vanilla Bean", desc: "Classic. Rich. Timeless.", color: "bg-orange-50" },
  { id: 2, name: "Dark Chocolate", desc: "Deep. Bitter. Intense.", color: "bg-[#2d1b11]" },
  { id: 3, name: "Mango Sorbet", desc: "Fresh. Bright. Tropical.", color: "bg-orange-400" },
  { id: 4, name: "Pistachio", desc: "Nutty. Smooth. Elegant.", color: "bg-green-300" },
  { id: 5, name: "Strawberry", desc: "Sweet. Tart. Vibrant.", color: "bg-pink-300" },
  { id: 6, name: "Espresso", desc: "Bold. Roasty. Wakeful.", color: "bg-amber-900" },
  { id: 7, name: "Coconut", desc: "Light. Creamy. Tropical.", color: "bg-slate-100" },
  { id: 8, name: "Matcha", desc: "Earthy. Umami. Zen.", color: "bg-green-600" },
];

export default function FlavorCarousel() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  // Track the scroll relative to this specific 300vh container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Map scroll progress (0 to 1) to a full 360-degree rotation (0 to -360)
  const rotation = useTransform(scrollYProgress, [0, 1], [0, -360]);

  // Determine the active flavor based on rotation
  useMotionValueEvent(rotation, "change", (latest) => {
    // Normalize rotation to 0-360 positive
    const normalized = Math.abs(latest) % 360;
    // Each item represents a 45 degree slice (360 / 8)
    // The front item is technically the one whose offset perfectly counters the global rotation
    const index = Math.round(normalized / 45) % FLAVORS.length;
    if (index !== activeIndex) {
      setActiveIndex(index);
    }
  });

  return (
    <div ref={containerRef} className="relative w-full h-[300vh] bg-[#000000]">
      {/* Sticky viewport area */}
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden [perspective:800px] md:[perspective:1200px]">

        {/* Background gradient focus effect based on selection state */}
        <div className="absolute inset-0 bg-radial-gradient from-white/5 to-transparent blur-3xl opacity-50 z-0" />

        <div className="flex flex-col items-center justify-start absolute top-24 z-20">
          <h3 className="text-white/40 text-xs tracking-[0.4em] uppercase mb-4">Select your base</h3>
        </div>

        {/* The 3D Rotating Ring */}
        <motion.div
          style={{ rotateY: rotation }}
          className="relative w-full h-full flex items-center justify-center [transform-style:preserve-3d] z-10"
        >
          {FLAVORS.map((flavor, index) => {
            const angle = index * 45; // 360 / 8
            const isActive = activeIndex === index;

            return (
              <motion.div
                key={flavor.id}
                className="absolute flex flex-col items-center justify-center [transform-style:preserve-3d]"
                style={{
                  // Push each item OUT by 350px/500px, and rotate it so it faces OUTWARDS
                  transform: `rotateY(${angle}deg) translateZ(400px)`,
                }}
              >
                {/* 
                  Visual representation of the flavor cup.
                  We use an inner div to handle the active/inactive opacity and blur based on state 
                */}
                <div
                  className={cn(
                    "relative w-48 h-64 md:w-64 md:h-80 rounded-t-full shadow-2xl transition-all duration-700 ease-out border border-white/5",
                    flavor.color,
                    isActive ? "opacity-100 scale-110 shadow-[0_0_50px_rgba(255,255,255,0.15)]" : "opacity-30 scale-90 blur-[2px]"
                  )}
                />

                {/* Label that fades in when active */}
                <div
                  className={cn(
                    "absolute -bottom-24 flex flex-col items-center text-center transition-all duration-500",
                    isActive ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                  )}
                >
                  <h4 className="text-white text-2xl md:text-3xl font-bold tracking-tight">{flavor.name}</h4>
                  <p className="text-white/50 text-sm font-light tracking-wide mt-2">{flavor.desc}</p>
                </div>

              </motion.div>
            );
          })}
        </motion.div>

        {/* Top & Bottom gradient mask so items don't clip harshly to the edge */}
        <div className="absolute inset-0 pointer-events-none z-30 shadow-[inset_0_100px_100px_rgba(0,0,0,1),inset_0_-100px_100px_rgba(0,0,0,1)]" />

      </div>
    </div>
  );
}
