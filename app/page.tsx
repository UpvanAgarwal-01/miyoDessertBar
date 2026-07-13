"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, useScroll } from "framer-motion";
import Loader from "@/components/Loader";
import ScrollCanvas from "@/components/ScrollCanvas";
import StoryOverlay from "@/components/StoryOverlay";
import FlavorCarousel from "@/components/FlavorCarousel";
import ProductsCarousel from "@/components/ui/executive-impact-carousel";
import { useImageSequence } from "@/hooks/useImageSequence";
import dynamic from "next/dynamic";
import { type GalleryItem } from "@/components/ui/circular-gallery-2";

import { StaggerTestimonials } from "@/components/ui/stagger-testimonials";
import { CinematicFooter } from "@/components/ui/motion-footer";

const CircularGallery = dynamic(
  () => import("@/components/ui/circular-gallery-2").then((mod) => mod.CircularGallery),
  { ssr: false }
);

const TOTAL_FRAMES = 120;
const SEQUENCE_PATH = "/sequence-1";

const galleryItems: GalleryItem[] = [
  { image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqJww5uvg7-3T-hvQ971C2naaSnXnlDwsszK-WsG80pg&s", text: "Chocolate Drizzle" },
  { image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=800&q=80", text: "Berry Sundae" },
  { image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=800&q=80", text: "Tropical Float" },
  { image: "https://images.unsplash.com/photo-1579954115563-e72bf1a814bd?w=800&q=80", text: "Matcha Dream" },
  { image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=800&q=80", text: "Caramel Swirl" },
  { image: "https://images.unsplash.com/photo-1464305795204-6f5bbfc7fb81?w=800&q=80", text: "Pistachio Bliss" },
  { image: "https://images.unsplash.com/photo-1514849302-984523450e18?w=800&q=80", text: "Strawberry Cloud" },
  { image: "https://images.unsplash.com/photo-1505252870183-eceeafad76e0?w=800&q=80", text: "Espresso Shot" },
  { image: "https://images.unsplash.com/photo-1550617931-e17a7b70dce2?w=800&q=80", text: "Midnight Fudge" },
  { image: "https://images.unsplash.com/photo-1515037893149-de7f840978e2?w=800&q=80", text: "Vanilla Classic" },
  { image: "https://images.unsplash.com/photo-1495147466023-ac5c588e2e94?w=800&q=80", text: "Coconut Oasis" },
  { image: "https://images.unsplash.com/photo-1472555694391-399616d2b38e?w=800&q=80", text: "Rose Petal" },
];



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
    <main className="relative bg-[#000000] w-full min-h-screen selection:bg-white/20">

      <AnimatePresence>
        {!isLoaded && <Loader progress={progress} />}
      </AnimatePresence>

      {/* HERO SECTION - 400vh */}
      <div ref={heroRef} className="relative w-full h-[400vh]">
        {/* Sticky container — canvas + text live together, scroll away together */}
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          <ScrollCanvas images={images} progress={heroProgress} />
          <StoryOverlay progress={heroProgress} />
        </div>
      </div>

      {/* FLAVOUR SELECTION SECTION */}
      <FlavorCarousel />

      {/* TOPPING/INSPIRATION CAROUSEL */}
      <div className="relative z-30">
        <ProductsCarousel />
      </div>

      {/* CIRCULAR GALLERY — Community Creations */}
      <section className="relative z-30 bg-[#050505] py-32">
        <div className="max-w-7xl mx-auto px-6 mb-16 text-center">
          <h3 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-4">
            Community Creations
          </h3>
          <p className="text-white/60 text-lg md:text-xl font-light max-w-2xl mx-auto">
            See what others are building. Drag to explore the sweetest creations from the Miyo community.
          </p>
        </div>
        <div className="relative h-[600px] w-full">
          <CircularGallery
            items={galleryItems}
            bend={3}
            borderRadius={0.05}
            scrollEase={0.03}
          />
        </div>
      </section>
      {/* TESTIMONIALS SECTION */}
      <section className="relative z-30 bg-[#050505] py-32 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 mb-16 text-center">
          <h3 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-4">
            Sweet Words
          </h3>
          <p className="text-white/60 text-lg md:text-xl font-light max-w-2xl mx-auto">
            Our community is at the heart of everything we build. Here’s what they have to say about the Miyo experience.
          </p>
        </div>
        <StaggerTestimonials />
      </section>

      {/* CINEMATIC FOOTER */}
      <CinematicFooter />

    </main>
  );
}
