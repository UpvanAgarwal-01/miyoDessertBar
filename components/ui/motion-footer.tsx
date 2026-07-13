/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import * as React from "react";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";
import HeroText from "@/components/ui/hero-shutter-text";

// Register ScrollTrigger safely for React
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800;900&display=swap');

.cinematic-footer-wrapper {
  font-family: 'Plus Jakarta Sans', sans-serif;
  -webkit-font-smoothing: antialiased;
  
  --pill-bg-1: color-mix(in oklch, var(--foreground) 3%, transparent);
  --pill-bg-2: color-mix(in oklch, var(--foreground) 1%, transparent);
  --pill-shadow: color-mix(in oklch, var(--background) 50%, transparent);
  --pill-highlight: color-mix(in oklch, var(--foreground) 10%, transparent);
  --pill-inset-shadow: color-mix(in oklch, var(--background) 80%, transparent);
  --pill-border: color-mix(in oklch, var(--foreground) 8%, transparent);
  
  --pill-bg-1-hover: color-mix(in oklch, var(--foreground) 8%, transparent);
  --pill-bg-2-hover: color-mix(in oklch, var(--foreground) 2%, transparent);
  --pill-border-hover: color-mix(in oklch, var(--foreground) 20%, transparent);
  --pill-shadow-hover: color-mix(in oklch, var(--background) 70%, transparent);
  --pill-highlight-hover: color-mix(in oklch, var(--foreground) 20%, transparent);
}

@keyframes footer-breathe {
  0% { transform: translate(-50%, -50%) scale(1); opacity: 0.6; }
  100% { transform: translate(-50%, -50%) scale(1.1); opacity: 1; }
}

@keyframes footer-heartbeat {
  0%, 100% { transform: scale(1); filter: drop-shadow(0 0 5px color-mix(in oklch, var(--destructive) 50%, transparent)); }
  15%, 45% { transform: scale(1.2); filter: drop-shadow(0 0 10px color-mix(in oklch, var(--destructive) 80%, transparent)); }
  30% { transform: scale(1); }
}

.animate-footer-breathe {
  animation: footer-breathe 8s ease-in-out infinite alternate;
}

.animate-footer-heartbeat {
  animation: footer-heartbeat 2s cubic-bezier(0.25, 1, 0.5, 1) infinite;
}

.footer-bg-grid {
  background-size: 60px 60px;
  background-image: 
    linear-gradient(to right, color-mix(in oklch, var(--foreground) 3%, transparent) 1px, transparent 1px),
    linear-gradient(to bottom, color-mix(in oklch, var(--foreground) 3%, transparent) 1px, transparent 1px);
  mask-image: linear-gradient(to bottom, transparent, black 30%, black 70%, transparent);
  -webkit-mask-image: linear-gradient(to bottom, transparent, black 30%, black 70%, transparent);
}

.footer-aurora {
  background: radial-gradient(
    circle at 50% 50%, 
    color-mix(in oklch, var(--primary) 15%, transparent) 0%, 
    color-mix(in oklch, var(--secondary) 15%, transparent) 40%, 
    transparent 70%
  );
}

.footer-glass-pill {
  background: linear-gradient(145deg, var(--pill-bg-1) 0%, var(--pill-bg-2) 100%);
  box-shadow: 
      0 10px 30px -10px var(--pill-shadow), 
      inset 0 1px 1px var(--pill-highlight), 
      inset 0 -1px 2px var(--pill-inset-shadow);
  border: 1px solid var(--pill-border);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

.footer-glass-pill:hover {
  background: linear-gradient(145deg, var(--pill-bg-1-hover) 0%, var(--pill-bg-2-hover) 100%);
  border-color: var(--pill-border-hover);
  box-shadow: 
      0 20px 40px -10px var(--pill-shadow-hover), 
      inset 0 1px 1px var(--pill-highlight-hover);
  color: var(--foreground);
}

.footer-giant-bg-text {
  font-size: 15vw;
  line-height: 0.8;
  font-weight: 900;
  letter-spacing: -0.02em;
  color: transparent;
  -webkit-text-stroke: 1px color-mix(in oklch, var(--foreground) 10%, transparent);
  background: linear-gradient(180deg, color-mix(in oklch, var(--foreground) 30%, transparent) 0%, transparent 100%);
  -webkit-background-clip: text;
  background-clip: text;
  text-transform: uppercase;
}

.footer-text-glow {
  background: linear-gradient(180deg, var(--foreground) 0%, color-mix(in oklch, var(--foreground) 40%, transparent) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  filter: drop-shadow(0px 0px 20px color-mix(in oklch, var(--foreground) 15%, transparent));
}
`;

export type MagneticButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & 
  React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    as?: React.ElementType;
  };

const MagneticButton = React.forwardRef<HTMLElement, MagneticButtonProps>(
  ({ className, children, as: Component = "button", ...props }, forwardedRef) => {
    const localRef = useRef<HTMLElement>(null);

    useEffect(() => {
      if (typeof window === "undefined") return;
      const element = localRef.current;
      if (!element) return;

      const ctx = gsap.context(() => {
        const handleMouseMove = (e: MouseEvent) => {
          const rect = element.getBoundingClientRect();
          const h = rect.width / 2;
          const w = rect.height / 2;
          const x = e.clientX - rect.left - h;
          const y = e.clientY - rect.top - w;

          gsap.to(element, {
            x: x * 0.4,
            y: y * 0.4,
            rotationX: -y * 0.15,
            rotationY: x * 0.15,
            scale: 1.05,
            ease: "power2.out",
            duration: 0.4,
          });
        };

        const handleMouseLeave = () => {
          gsap.to(element, {
            x: 0,
            y: 0,
            rotationX: 0,
            rotationY: 0,
            scale: 1,
            ease: "elastic.out(1, 0.3)",
            duration: 1.2,
          });
        };

        element.addEventListener("mousemove", handleMouseMove as any);
        element.addEventListener("mouseleave", handleMouseLeave);

        return () => {
          element.removeEventListener("mousemove", handleMouseMove as any);
          element.removeEventListener("mouseleave", handleMouseLeave);
        };
      }, element);

      return () => ctx.revert();
    },[]);

    return (
      <Component
        ref={(node: HTMLElement) => {
          (localRef as any).current = node;
          if (typeof forwardedRef === "function") forwardedRef(node);
          else if (forwardedRef) (forwardedRef as any).current = node;
        }}
        className={cn("cursor-pointer", className)}
        {...props}
      >
        {children}
      </Component>
    );
  }
);
MagneticButton.displayName = "MagneticButton";

const MarqueeItem = () => (
  <div className="flex items-center space-x-12 px-6">
    <span>Artisan Flavors</span> <span className="text-primary/60">✦</span>
    <span>Handcrafted Joy</span> <span className="text-secondary/60">✦</span>
    <span>Seasonal Specials</span> <span className="text-primary/60">✦</span>
    <span>Sweet Serenity</span> <span className="text-secondary/60">✦</span>
    <span>Community Creations</span> <span className="text-primary/60">✦</span>
  </div>
);

const HiringMarqueeItem = () => (
  <div className="flex items-center space-x-12 px-6 text-foreground/80">
    <span>WE ARE HIRING</span> <span className="text-white/20">✦</span>
    <span>JOIN THE TEAM</span> <span className="text-white/20">✦</span>
    <span>BUILD THE COOL KIND OF BAR</span> <span className="text-white/20">✦</span>
    <span>WE ARE HIRING</span> <span className="text-white/20">✦</span>
    <span>JOIN THE TEAM</span> <span className="text-white/20">✦</span>
  </div>
);

export function CinematicFooter() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const giantTextRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);
  const marqueeRefReverse = useRef<HTMLDivElement>(null);
  const marqueeContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!wrapperRef.current) return;

    const ctx = gsap.context(() => {
      // Central Content Stagger
      if (marqueeRef.current) {
        gsap.to(marqueeRef.current, {
          x: "-50%",
          ease: "none",
          duration: 30,
          repeat: -1,
        });
      }

      if (marqueeRefReverse.current) {
        gsap.fromTo(
          marqueeRefReverse.current,
          { x: "-50%" },
          {
            x: "0%",
            ease: "none",
            duration: 25,
            repeat: -1,
          }
        );
      }

      // Central Content Stagger
      gsap.fromTo(
        [headingRef.current, linksRef.current],
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: "top 40%",
            end: "bottom bottom",
            scrub: 1,
          },
        }
      );
    }, wrapperRef);

    return () => ctx.revert();
  },[]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: STYLES }} />
      
      <div
        ref={wrapperRef}
        className="relative h-[80vh] w-full mt-[20vh]"
        style={{ clipPath: "polygon(0% 0, 100% 0%, 100% 100%, 0 100%)" }}
      >
        <footer className="fixed bottom-0 left-0 flex h-screen w-full flex-col justify-between overflow-hidden bg-background text-foreground cinematic-footer-wrapper">
          
          <div className="footer-aurora absolute left-1/2 top-1/2 h-[60vh] w-[80vw] -translate-x-1/2 -translate-y-1/2 animate-footer-breathe rounded-[50%] blur-[80px] pointer-events-none z-0" />
          <div className="footer-bg-grid absolute inset-0 z-0 pointer-events-none" />

          {/* Marquee Header (Hidden initially) */}
          <div ref={marqueeContainerRef} className="absolute top-12 left-0 w-full overflow-hidden border-y border-border/20 bg-background/40 backdrop-blur-md py-4 z-10 shadow-lg flex flex-col gap-4">
            <div ref={marqueeRef} className="flex w-max text-xs md:text-md font-bold tracking-[0.4em] text-muted-foreground uppercase">
              <MarqueeItem />
              <MarqueeItem />
              <MarqueeItem />
              <MarqueeItem />
              <MarqueeItem />
              <MarqueeItem />
            </div>
            <div ref={marqueeRefReverse} className="flex w-max text-xs md:text-md font-bold tracking-[0.4em] uppercase">
              <HiringMarqueeItem />
              <HiringMarqueeItem />
              <HiringMarqueeItem />
              <HiringMarqueeItem />
              <HiringMarqueeItem />
              <HiringMarqueeItem />
            </div>
          </div>

          <div
            ref={giantTextRef}
            className="footer-giant-bg-text absolute bottom-0 md:bottom-[5vh] left-1/2 -translate-x-1/2 whitespace-nowrap z-0 pointer-events-none select-none tracking-widest opacity-80"
          >
            MIYO DESSERT BAR
          </div>

          <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 mt-20 w-full max-w-5xl mx-auto">
            <h2
              ref={headingRef}
              className="text-6xl md:text-9xl font-black footer-text-glow tracking-tighter mb-10 text-center leading-[0.9]"
            >
              miyo <br /> dessert bar
            </h2>

            <HeroText 
              text="THE COOLER KIND OF BAR" 
              className="mb-12"
              primaryColor="text-red-600 drop-shadow-[0_0_8px_rgba(220,38,38,0.4)]"
              highlightColor="text-rose-400 drop-shadow-[0_0_12px_rgba(251,113,133,0.5)]"
            />

            <div ref={linksRef} className="flex flex-col items-center gap-8 w-full">
              <div className="flex flex-wrap justify-center gap-4 w-full">
                <MagneticButton as="a" href="https://www.instagram.com/miyodessertbar/" target="_blank" rel="noopener noreferrer" className="footer-glass-pill px-12 py-5 rounded-full text-foreground/80 font-bold text-sm md:text-base flex items-center gap-3 group bg-foreground/[0.02] border-foreground/[0.05] hover:bg-foreground/[0.05] hover:text-foreground">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="w-6 h-6 text-muted-foreground group-hover:text-foreground transition-colors"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
                  Follow on Instagram
                </MagneticButton>
                
                <MagneticButton as="a" href="/about" className="footer-glass-pill px-12 py-5 rounded-full text-foreground/80 font-bold text-sm md:text-base flex items-center gap-3 group bg-foreground/[0.02] border-foreground/[0.05] hover:bg-foreground/[0.05] hover:text-foreground">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="w-6 h-6 text-muted-foreground group-hover:text-foreground transition-colors"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>
                  About Us
                </MagneticButton>

                <MagneticButton as="a" href="/contact" className="footer-glass-pill px-12 py-5 rounded-full text-foreground/80 font-bold text-sm md:text-base flex items-center gap-3 group bg-foreground/[0.02] border-foreground/[0.05] hover:bg-foreground/[0.05] hover:text-foreground">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="w-6 h-6 text-muted-foreground group-hover:text-foreground transition-colors"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                  Contact Us
                </MagneticButton>
              </div>

              <div className="flex flex-wrap justify-center gap-4 md:gap-8 w-full mt-4">
                <MagneticButton as="a" href="#" className="text-muted-foreground font-semibold text-[10px] md:text-xs tracking-widest uppercase hover:text-foreground transition-colors">
                  Privacy Policy
                </MagneticButton>
                <MagneticButton as="a" href="#" className="text-muted-foreground font-semibold text-[10px] md:text-xs tracking-widest uppercase hover:text-foreground transition-colors">
                  Terms of Service
                </MagneticButton>
                <MagneticButton as="a" href="#" className="text-muted-foreground font-semibold text-[10px] md:text-xs tracking-widest uppercase hover:text-foreground transition-colors">
                  Support
                </MagneticButton>
              </div>
            </div>
          </div>

          <div className="relative z-20 w-full pb-8 px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
            
            <div className="text-muted-foreground text-[10px] md:text-xs font-semibold tracking-widest uppercase order-2 md:order-1">
              © 2026 Miyo Dessert Bar. All rights reserved.
            </div>

            <div className="footer-glass-pill px-8 py-4 rounded-full flex items-center gap-3 order-1 md:order-2 cursor-default border-border/20 bg-foreground/[0.01]">
              <span className="text-muted-foreground text-[10px] md:text-xs font-bold uppercase tracking-widest">Crafted with</span>
              <span className="animate-footer-heartbeat text-sm md:text-base text-destructive">❤</span>
              <span className="text-muted-foreground text-[10px] md:text-xs font-bold uppercase tracking-widest">by</span>
              <span className="text-foreground font-black text-xs md:text-sm tracking-normal ml-1 whitespace-nowrap">Miyo Team</span>
            </div>

            <MagneticButton
              as="button"
              onClick={scrollToTop}
              className="w-12 h-12 rounded-full footer-glass-pill flex items-center justify-center text-muted-foreground hover:text-foreground group order-3 border-border/20"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="w-5 h-5 transform group-hover:-translate-y-1.5 transition-transform duration-300"><path d="m18 15-6-6-6 6"/></svg>
            </MagneticButton>

          </div>


        </footer>
      </div>
    </>
  );
}
