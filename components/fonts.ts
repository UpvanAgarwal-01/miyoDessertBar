import { Anton, Archivo, Caveat, Instrument_Serif } from "next/font/google";

// MIYO's type, as it shows up across their posts, stories and the store itself:
// - display: tall condensed caps ("NUTELLA HOTMESS", "PINACOLADA", "BIRTHDAY MIYO")
// - sans: a heavy grotesk that also stretches wide ("STRAWBERRY IS HERE", "WHAT'S AT THE BAR")
// - serif: the elegant italic used for menu names ("Coffee Rum", "Chocolate Rocher bowl")
// - hand: the handwritten notes and carets ("You can weigh everything here…", "the ^dessert bar")
export const display = Anton({ subsets: ["latin"], weight: "400", variable: "--font-display" });
export const sans = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-sans" });
// The serif and handwritten faces are accents, so they load alongside the page instead of ahead of it
export const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["italic"], variable: "--font-serif", preload: false });
export const hand = Caveat({ subsets: ["latin"], weight: ["500", "700"], variable: "--font-hand", preload: false });

export const fontVariables = [display.variable, sans.variable, serif.variable, hand.variable].join(" ");
