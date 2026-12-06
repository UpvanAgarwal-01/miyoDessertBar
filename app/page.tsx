"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, useScroll } from "framer-motion";
import Loader from "@/components/Loader";
import ScrollCanvas from "@/components/ScrollCanvas";
import StoryOverlay from "@/components/StoryOverlay";
import MobileHero from "@/components/miyo/MobileHero";
import FlavorCarousel from "@/components/FlavorCarousel";
import ProductsCarousel from "@/components/ui/executive-impact-carousel";
import { frameSrc, useImageSequence } from "@/hooks/useImageSequence";
import { type GalleryItem } from "@/components/ui/circular-gallery-2";
import { CinematicFooter } from "@/components/ui/motion-footer";
import TheWall from "@/components/miyo/TheWall";
import LeaveReview from "@/components/miyo/LeaveReview";

const TOTAL_FRAMES = 90;
const SEQUENCE_PATH = "/hero";

// Real MIYO bowls built by guests, from @miyodessertbar on Instagram
const galleryItems: GalleryItem[] = [
  { image: "/instagram/creations/strawberry-overload.webp", text: "Strawberry Overload" },
  { image: "/instagram/creations/dubai-matilda.webp", text: "Dubai Matilda" },
  { image: "/instagram/creations/mango-sticky-rice.webp", text: "Mango Sticky Rice" },
  { image: "/instagram/creations/biscoff.webp", text: "Biscoff MIYO" },
  { image: "/instagram/creations/glitter-sauce.webp", text: "Glitter Sauce" },
  { image: "/instagram/creations/molten-brownie.webp", text: "Molten Brownie" },
  { image: "/instagram/creations/raspberry-sorbet.webp", text: "Raspberry Sorbet" },
  { image: "/instagram/creations/strawberry-kunafa.webp", text: "Strawberry Kunafa" },
  { image: "/instagram/creations/tiramisu.webp", text: "Tiramisu MIYO" },
  { image: "/instagram/creations/birthday.webp", text: "Birthday MIYO" },
  { image: "/instagram/creations/valentines-bowl.webp", text: "Valentine's Bowl" },
  { image: "/instagram/creations/dubai-kunafa.webp", text: "Dubai Chocolate Kunafa" },
  { image: "/instagram/creations/belgian-chocolate.webp", text: "Belgian Chocolate" },
  { image: "/instagram/creations/cookie-dough.webp", text: "Cookie Dough Swirl" },
  { image: "/instagram/creations/cookie-fior-di-latte.webp", text: "Cookie & Fior di Latte" },
];

// The homepage is a visit to the store, in the order you'd do it in person:
// grab a cup, load it with toppings, see what's fresh, find the vibe, leave a review, head out.
export default function Home() {
  const { sequence, progress, ready } = useImageSequence(TOTAL_FRAMES, SEQUENCE_PATH);
  const heroRef = useRef<HTMLDivElement>(null);

  // To avoid scroll jumping right when loaded
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [ready]);

  // Track the scroll progression specifically for the Hero section (which is 400vh)
  // "end end" means progress goes 0→1 across the full 400vh container
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end end"]
  });

  return (
    <main className="relative bg-miyo-ink w-full min-h-screen selection:bg-miyo-pink/40">

      <AnimatePresence>
        {!ready && <Loader progress={progress} />}
      </AnimatePresence>

      {/* Outside the door: on larger screens the film and its four beats, scrolled through;
          on phones one still screen of the logo over the cup, and the page scrolls on as normal */}
      <div ref={heroRef} className="relative w-full h-[100svh] md:h-[400vh]">
        {/* Sticky container — canvas + text live together, scroll away together */}
        <div className="sticky top-0 h-[100svh] md:h-screen w-full overflow-hidden">
          <ScrollCanvas
            sequence={sequence}
            poster={frameSrc(SEQUENCE_PATH, 0)}
            phonePoster={frameSrc(SEQUENCE_PATH, TOTAL_FRAMES - 1)}
            progress={heroProgress}
          />
          <StoryOverlay progress={heroProgress} />
          <MobileHero />
        </div>
      </div>

      {/* 01 Grab a cup, 02 load it with toppings (the builder opens over the ring) */}
      <FlavorCarousel />

      {/* 03 See what's fresh: the latest drops, then the wall of what everyone else made */}
      <TheWall items={galleryItems} />

      {/* 04 Grab a table and find the vibe */}
      <div className="relative z-30">
        <ProductsCarousel />
      </div>

      {/* 05 Leave a review */}
      <LeaveReview />

      {/* Out the door */}
      <CinematicFooter />

    </main>
  );
}
