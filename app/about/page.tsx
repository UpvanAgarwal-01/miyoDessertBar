"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { CinematicFooter } from "@/components/ui/motion-footer";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function AboutPage() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Intro animations
      gsap.fromTo(
        ".fade-up-intro",
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, stagger: 0.15, ease: "power3.out" }
      );
      
      gsap.fromTo(
        ".founder-card",
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          stagger: 0.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".founders-section",
            start: "top 70%",
          }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <main ref={containerRef} className="relative bg-[#000000] w-full min-h-screen text-foreground overflow-x-hidden pt-32 selection:bg-white/20">
      
      {/* HEADER & PHILOSOPHY SECTION */}
      <section className="max-w-7xl mx-auto px-6 mb-40">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
          
          {/* Left Column: ABOUT US Typography */}
          <div className="lg:col-span-6 flex flex-col justify-start">
            <h1 className="text-7xl sm:text-[12vw] lg:text-[9rem] font-black leading-[0.8] tracking-tighter uppercase mb-12 fade-up-intro">
              About <br /> Us
            </h1>
            
            <div className="fade-up-intro max-w-sm">
              <p className="text-xl text-white/50 font-light mb-6">
                Luxurious Desserts and Cinematic Experiences
              </p>
              <p className="text-base text-white/80 font-medium">
                Modern Elegance: Designs featuring clean lines, premium handcrafted ingredients, and dynamic high-quality environments.
              </p>
            </div>
          </div>

          {/* Right Column: Our Philosophy & Image */}
          <div className="lg:col-span-6 flex flex-col fade-up-intro">
            {/* Minimalist gallery image mirroring the structure of Image 1 */}
            <div className="relative w-full aspect-[16/9] rounded-3xl overflow-hidden mb-12 border border-white/10 group">
              <Image 
                src="https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=1600" 
                alt="Philosophy Interior" 
                fill 
                className="object-cover transform group-hover:scale-105 transition-transform duration-1000 ease-in-out grayscale group-hover:grayscale-0"
              />
            </div>

            <div className="lg:pl-12">
              <h2 className="text-4xl lg:text-5xl font-bold tracking-tight mb-6">
                Our Philosophy
              </h2>
              <p className="text-white/60 text-lg leading-relaxed max-w-md">
                At Miyo, we believe in creating luxurious, personalized dessert environments that reflect the cinematic tastes and opulent lifestyles of our community. 
                Every detail is meticulously crafted to break the barrier between food and art.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* MEET THE FOUNDERS SECTION */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 mb-32 founders-section fade-up-intro z-10 relative">
        {/* Rounded Container mimicking the central block from the reference */}
        <div className="bg-[#050505] rounded-[2rem] md:rounded-[4rem] p-8 md:p-20 relative overflow-hidden border border-white/5 shadow-2xl">
          
          {/* Subtle aurora background for the founders block */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-gradient-to-tr from-rose-900/10 to-transparent blur-[120px] pointer-events-none rounded-full" />

          {/* Center Title */}
          <div className="text-center mb-16 md:mb-24 relative z-10">
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-white to-white/40 uppercase">
              Meet the
            </h2>
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter text-white uppercase mt-1">
              Founders
            </h2>

            {/* Small decorative shape overlapping, mimicking the sofa slice in reference */}
            <div className="mt-12 opacity-80 flex justify-center">
              <div className="flex gap-2 bg-white/5 p-2 rounded-full overflow-hidden blur-[1px]">
                 <div className="w-16 h-8 bg-white/10 rounded-full" />
                 <div className="w-24 h-8 bg-white/10 rounded-full" />
                 <div className="w-16 h-8 bg-white/10 rounded-full" />
              </div>
            </div>
          </div>

          {/* Portraits Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-8 relative z-10 lg:px-12">
            
            {/* Founder 1 */}
            <div className="flex flex-col items-center group founder-card">
              <div className="relative w-full max-w-sm aspect-[4/5] mb-8 rounded-[2rem] overflow-hidden border border-white/10">
                <Image 
                  src="/founder_nishit.png" 
                  alt="Nishit Kedia" 
                  fill 
                  className="object-cover transform group-hover:scale-110 transition-transform duration-1000 ease-[cubic-bezier(0.25,1,0.5,1)] grayscale group-hover:grayscale-0"
                />
                {/* Vignette overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80 pointer-events-none" />
              </div>
              <h3 className="text-3xl font-bold tracking-tight">Nishit Kedia</h3>
              <p className="text-white/40 tracking-widest uppercase text-xs md:text-sm mt-3 font-semibold">Founder and Principal</p>
            </div>

            {/* Founder 2 */}
            <div className="flex flex-col items-center group founder-card">
              <div className="relative w-full max-w-sm aspect-[4/5] mb-8 rounded-[2rem] overflow-hidden border border-white/10">
                <Image 
                  src="/founder_atharv.png" 
                  alt="Atharv Kamtekar" 
                  fill 
                  className="object-cover transform group-hover:scale-110 transition-transform duration-1000 ease-[cubic-bezier(0.25,1,0.5,1)] grayscale group-hover:grayscale-0"
                />
                {/* Vignette overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80 pointer-events-none" />
              </div>
              <h3 className="text-3xl font-bold tracking-tight">Atharv Kamtekar</h3>
              <p className="text-white/40 tracking-widest uppercase text-xs md:text-sm mt-3 font-semibold">Founder and Principal</p>
            </div>

          </div>

          <div className="mt-20 text-center max-w-2xl mx-auto relative z-10 text-white/50 text-sm md:text-base leading-relaxed">
            As principal founders, they oversee the day-to-day operations of Miyo Dessert Bar and the design and manufacture of our signature cinematic dessert experiences.
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <CinematicFooter />

    </main>
  );
}
