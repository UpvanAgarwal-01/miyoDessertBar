import { Anton, Caveat, Instrument_Serif } from "next/font/google";
import localFont from "next/font/local";

// MIYO's type, as it shows up across their posts, stories and the store itself:
// - display: tall condensed caps ("NUTELLA HOTMESS", "PINACOLADA", "BIRTHDAY MIYO")
// - sans: a heavy grotesk that also stretches wide ("STRAWBERRY IS HERE", "WHAT'S AT THE BAR")
// - serif: the elegant italic used for menu names ("Coffee Rum", "Chocolate Rocher bowl")
// - hand: the handwritten notes and carets ("You can weigh everything here…", "the ^dessert bar")
export const display = Anton({ subsets: ["latin"], weight: "400", variable: "--font-display" });
// Archivo, trimmed to the weights (300–900), widths (75–125%) and characters the site uses:
// English letters, digits and punctuation, plus · – — ‘ ’ “ ” … © ® é. That's 52 KB instead of Google's 90 KB.
// A character outside that set still shows, in the fallback font. To add characters, re-run
// fontTools' instancer and subsetter on Archivo's variable font with the extra characters
export const sans = localFont({
  src: "../app/fonts/archivo-latin.woff2",
  weight: "300 900",
  declarations: [{ prop: "font-stretch", value: "75% 125%" }],
  variable: "--font-sans",
  fallback: ["Arial", "Helvetica", "sans-serif"],
});
// The serif and handwritten faces are accents, so they load alongside the page instead of ahead of it
export const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["italic"], variable: "--font-serif", preload: false });
export const hand = Caveat({ subsets: ["latin"], weight: ["500", "700"], variable: "--font-hand", preload: false });

export const fontVariables = [display.variable, sans.variable, serif.variable, hand.variable].join(" ");
