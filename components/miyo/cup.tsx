"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";

/** The topping bar. `grams` is a rough single-scoop weight, used for the play scale in the builder */
export const TOPPINGS = [
  { id: "strawberry", name: "Strawberries", icon: "/illustrations/strawberry.png", grams: 30 },
  { id: "blueberry", name: "Blueberries", icon: "/illustrations/blueberry.png", grams: 25 },
  { id: "mango", name: "Mango Chunks", icon: "/illustrations/mango.png", grams: 35 },
  { id: "lychee", name: "Lychee", icon: "/illustrations/lychee.png", grams: 30 },
  { id: "coconut", name: "Coconut", icon: "/illustrations/coconut.png", grams: 12 },
  { id: "pistachio", name: "Pistachio", icon: "/illustrations/pistachio.png", grams: 15 },
  { id: "cacao", name: "Cacao Nibs", icon: "/illustrations/chocolate.png", grams: 12 },
  { id: "cookie", name: "Cookie Crumble", icon: "/illustrations/cookies-and-cream.png", grams: 25 },
  { id: "biscoff", name: "Biscoff Drizzle", icon: "/illustrations/biscoff.png", grams: 20 },
  { id: "nutella", name: "Nutella", icon: "/illustrations/nutella-sea-salt.png", grams: 25 },
  { id: "caramel", name: "Salted Caramel", icon: "/illustrations/salted-caramel.png", grams: 20 },
  { id: "espresso", name: "Espresso Beans", icon: "/illustrations/coffee.png", grams: 8 },
] as const;

export type ToppingId = (typeof TOPPINGS)[number]["id"];
export const toppingById = (id: string) => TOPPINGS.find((t) => t.id === id);

/** A cup of soft serve before any toppings, for the play scale */
export const BASE_GRAMS = 140;

// Where chosen toppings land on the swirl, in the order they're picked (left %, top % of the cup image)
export const TOPPING_SPOTS = [
  [34, 30], [62, 24], [48, 12], [24, 44], [74, 40], [52, 36],
  [38, 18], [66, 48], [30, 54], [56, 4], [80, 28], [16, 34],
] as const;

const EASE = [0.22, 1, 0.36, 1] as const;

/** The cup with its toppings sitting on the swirl. Fills whatever box it's placed in */
export function CupArt({ baseImage, baseName, toppings, sizes, priority, animateToppings = true, className }: {
  baseImage: string;
  baseName: string;
  toppings: readonly string[];
  sizes: string;
  priority?: boolean;
  animateToppings?: boolean;
  className?: string;
}) {
  const picked = toppings.map(toppingById).filter(Boolean).slice(0, TOPPING_SPOTS.length);
  return (
    <div className={cn("relative", className)}>
      <Image
        src={baseImage}
        alt={`${baseName} soft serve in a MIYO cup`}
        fill
        priority={priority}
        sizes={sizes}
        className="object-contain object-bottom"
      />
      <AnimatePresence>
        {picked.map((t, i) => {
          const [l, top] = TOPPING_SPOTS[i];
          return (
            <motion.div
              key={t!.id}
              className="absolute w-[16%] aspect-square -translate-x-1/2"
              style={{ left: `${l}%`, top: `${top}%` }}
              initial={animateToppings ? { opacity: 0, y: -60, scale: 0.4, rotate: -40 } : false}
              animate={{ opacity: 1, y: 0, scale: 1, rotate: (i % 2 ? 1 : -1) * 12 }}
              exit={{ opacity: 0, y: -30, scale: 0.4 }}
              transition={{ duration: 0.5, ease: EASE }}
            >
              <Image src={t!.icon} alt="" fill sizes="48px" className="object-contain drop-shadow-[0_4px_6px_rgba(0,0,0,0.35)]" />
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
