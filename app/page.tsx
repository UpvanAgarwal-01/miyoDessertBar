"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, useScroll } from "framer-motion";
import Loader from "@/components/Loader";
import ScrollCanvas from "@/components/ScrollCanvas";
import StoryOverlay from "@/components/StoryOverlay";
import FlavorCarousel from "@/components/FlavorCarousel";
import ProductsCarousel from "@/components/ui/executive-impact-carousel";
import { useImageSequence } from "@/hooks/useImageSequence";
import { type GalleryItem } from "@/components/ui/circular-gallery-2";
import { CinematicFooter } from "@/components/ui/motion-footer";
import { VisitProvider } from "@/components/miyo/visit";
import JourneyTimeline from "@/components/miyo/JourneyTimeline";
import TheWall from "@/components/miyo/TheWall";
import LeaveReview from "@/components/miyo/LeaveReview";

const TOTAL_FRAMES = 120;
const SEQUENCE_PATH = "/sequence-1";

// Real MIYO bowls built by guests, from @miyodessertbar on Instagram
const galleryItems: GalleryItem[] = [
  { image: "/instagram/creations/strawberry-overload.jpg", text: "Strawberry Overload" },
  { image: "/instagram/creations/dubai-matilda.jpg", text: "Dubai Matilda" },
  { image: "/instagram/creations/mango-sticky-rice.jpg", text: "Mango Sticky Rice" },
  { image: "/instagram/creations/biscoff.jpg", text: "Biscoff MIYO" },
  { image: "/instagram/creations/glitter-sauce.jpg", text: "Glitter Sauce" },
  { image: "/instagram/creations/molten-brownie.jpg", text: "Molten Brownie" },
  { image: "/instagram/creations/raspberry-sorbet.jpg", text: "Raspberry Sorbet" },
  { image: "/instagram/creations/strawberry-kunafa.jpg", text: "Strawberry Kunafa" },
  { image: "/instagram/creations/tiramisu.jpg", text: "Tiramisu MIYO" },
  { image: "/instagram/creations/birthday.jpg", text: "Birthday MIYO" },
  { image: "/instagram/creations/valentines-bowl.jpg", text: "Valentine's Bowl" },
  { image: "/instagram/creations/dubai-kunafa.jpg", text: "Dubai Chocolate Kunafa" },
  { image: "/instagram/creations/belgian-chocolate.jpg", text: "Belgian Chocolate" },
  { image: "/instagram/creations/cookie-dough.jpg", text: "Cookie Dough Swirl" },
  { image: "/instagram/creations/cookie-fior-di-latte.jpg", text: "Cookie & Fior di Latte" },
];

// The homepage is a visit to the store, in the order you'd do it in person:
// grab a cup, load it with toppings, post it on the wall, find the vibe, leave a review, head out.
export default function Home() {
  const { images, progress, isLoaded } = useImageSequence(TOTAL_FRAMES, SEQUENCE_PATH);
  const heroRef = useRef<HTMLDivElement>(null);

  // To avoid scroll jumping right when loaded
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [isLoaded]);

  // Track the scroll progression specifically for the Hero section (which is 400vh)
  // "end end" means progress goes 0→1 across the full 400vh container
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end end"]
  });

  return (
    <VisitProvider>
      <main className="relative bg-miyo-ink w-full min-h-screen selection:bg-miyo-pink/40">

        <AnimatePresence>
          {!isLoaded && <Loader progress={progress} />}
        </AnimatePresence>

        <JourneyTimeline />

        {/* Outside the door: the film, then the four beats */}
        <div ref={heroRef} className="relative w-full h-[400vh]">
          {/* Sticky container — canvas + text live together, scroll away together */}
          <div className="sticky top-0 h-screen w-full overflow-hidden">
            <ScrollCanvas images={images} progress={heroProgress} />
            <StoryOverlay progress={heroProgress} />
          </div>
        </div>

        {/* 01 Grab a cup, 02 load it with toppings (the builder opens over the ring) */}
        <FlavorCarousel />

        {/* 03 Post it on the wall, next to what everyone else made */}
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
    </VisitProvider>
  );
}
