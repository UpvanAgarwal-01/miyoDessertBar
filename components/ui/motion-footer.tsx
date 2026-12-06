/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import * as React from "react";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { cn } from "@/lib/utils";
import { Sticker, VISIT } from "@/components/miyo/ui";

// Google's keyless embed, centred on the bar. Searching the name drops the labelled MIYO pin.
const MAP_EMBED =
  "https://maps.google.com/maps?q=Miyo+Dessert+Bar,+Silvercroft,+Bandra+West,+Mumbai&ll=19.0655172,72.8308469&z=16&output=embed";

const STYLES = `
.cinematic-footer-wrapper {
  font-family: var(--font-sans), sans-serif;
  -webkit-font-smoothing: antialiased;

  /* The theme's --foreground/--background are bare HSL numbers, not colours, so spell these out */
  --pill-bg-1: rgba(255, 255, 255, 0.04);
  --pill-bg-2: rgba(255, 255, 255, 0.01);
  --pill-shadow: rgba(0, 0, 0, 0.5);
  --pill-highlight: rgba(255, 255, 255, 0.1);
  --pill-inset-shadow: rgba(0, 0, 0, 0.8);
  --pill-border: rgba(255, 255, 255, 0.1);

  --pill-bg-1-hover: rgba(255, 255, 255, 0.09);
  --pill-bg-2-hover: rgba(255, 255, 255, 0.02);
  --pill-border-hover: rgba(240, 72, 200, 0.45);
  --pill-shadow-hover: rgba(0, 0, 0, 0.7);
  --pill-highlight-hover: rgba(255, 255, 255, 0.2);
}

@keyframes footer-breathe {
  0% { transform: translate(-50%, -50%) scale(1); opacity: 0.6; }
  100% { transform: translate(-50%, -50%) scale(1.1); opacity: 1; }
}

@keyframes footer-heartbeat {
  0%, 100% { transform: scale(1); filter: drop-shadow(0 0 5px rgba(183, 24, 21, 0.5)); }
  15%, 45% { transform: scale(1.2); filter: drop-shadow(0 0 10px rgba(183, 24, 21, 0.8)); }
  30% { transform: scale(1); }
}

.animate-footer-breathe {
  animation: footer-breathe 8s ease-in-out infinite alternate;
}

.animate-footer-heartbeat {
  animation: footer-heartbeat 2s cubic-bezier(0.25, 1, 0.5, 1) infinite;
}

/* The footer sits behind the whole page, so hold its glow and heartbeat still until it's being revealed */
.cinematic-footer-wrapper[data-offscreen] .animate-footer-breathe,
.cinematic-footer-wrapper[data-offscreen] .animate-footer-heartbeat {
  animation-play-state: paused;
}

.footer-bg-grid {
  background-size: 60px 60px;
  background-image: 
    linear-gradient(to right, rgba(255, 255, 255, 0.04) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(255, 255, 255, 0.04) 1px, transparent 1px);
  mask-image: linear-gradient(to bottom, transparent, black 30%, black 70%, transparent);
  -webkit-mask-image: linear-gradient(to bottom, transparent, black 30%, black 70%, transparent);
}

.footer-aurora {
  /* The pink-to-red wash of MIYO's neon ceiling */
  background: radial-gradient(
    circle at 50% 50%,
    rgba(240, 72, 200, 0.22) 0%,
    rgba(183, 24, 21, 0.18) 40%,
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
  color: #fff;
}

.footer-text-glow {
  background: linear-gradient(180deg, #ffffff 0%, rgba(255, 255, 255, 0.5) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  filter: drop-shadow(0px 0px 20px rgba(255, 255, 255, 0.15));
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

export function CinematicFooter() {
  const revealRef = useRef<HTMLDivElement>(null);
  const [onScreen, setOnScreen] = React.useState(false);

  useEffect(() => {
    const el = revealRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const pill =
    "footer-glass-pill px-4 md:px-5 py-2 md:py-2.5 rounded-full text-white/80 font-bold uppercase text-[10px] md:text-[11px] tracking-[0.18em] flex items-center gap-2 group hover:text-white";
  const pillIcon = "w-4 h-4 text-white/50 group-hover:text-white transition-colors";

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: STYLES }} />

      <div
        ref={revealRef}
        className="relative h-screen w-full"
        style={{ clipPath: "polygon(0% 0, 100% 0%, 100% 100%, 0 100%)" }}
      >
        <footer
          data-offscreen={onScreen ? undefined : ""}
          className="fixed bottom-0 left-0 flex h-screen w-full flex-col justify-between overflow-hidden bg-background text-foreground cinematic-footer-wrapper"
        >

          <div className="footer-aurora absolute left-1/2 top-1/2 h-[60vh] w-[80vw] -translate-x-1/2 -translate-y-1/2 animate-footer-breathe rounded-[50%] blur-[80px] pointer-events-none z-0" />
          <div className="footer-bg-grid absolute inset-0 z-0 pointer-events-none" />

          <div className="relative z-10 flex flex-1 min-h-0 flex-col items-center justify-center px-5 pt-20 md:pt-24 pb-2 w-full max-w-4xl mx-auto">
            <span className="font-hand font-bold text-miyo-pink text-xl sm:text-2xl md:text-3xl -rotate-2">thanks for stopping by ♥</span>
            <h2 className="mt-1 font-display uppercase text-4xl sm:text-5xl md:text-6xl lg:text-7xl footer-text-glow tracking-wide text-center leading-[0.9]">
              See you next time
            </h2>
            <p className="mt-2 md:mt-3 font-sans font-wide font-black uppercase text-[#E3141C] text-base sm:text-xl md:text-2xl tracking-tight text-center [text-shadow:0_0_22px_rgba(227,20,28,0.45)]">
              The cooler kind of a bar
            </p>

            {/* Where to find us, with the bar in the middle of the map */}
            <div className="relative mt-5 md:mt-8 w-full max-w-3xl">
              <div className="relative h-[26vh] md:h-[34vh] min-h-[150px] max-h-[340px] w-full overflow-hidden rounded-2xl border border-white/15 bg-[#1b1b1f] shadow-[0_24px_70px_rgba(0,0,0,0.65)]">
                <iframe
                  title="MIYO Dessert Bar on Google Maps"
                  src={MAP_EMBED}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 h-full w-full border-0 [filter:invert(0.92)_hue-rotate(180deg)_saturate(0.85)_brightness(0.95)]"
                />
              </div>
              <Sticker className="absolute -top-3 right-4 md:right-6 z-10 rotate-2">MIYO is here</Sticker>
            </div>

            <div className="mt-4 md:mt-6 flex flex-wrap justify-center gap-2 md:gap-3">
              <MagneticButton as="a" href={VISIT.instagram} target="_blank" rel="noopener noreferrer" className={pill}>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={pillIcon}><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
                Instagram
              </MagneticButton>
              <MagneticButton as="a" href="/about" className={pill}>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={pillIcon}><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>
                Our story
              </MagneticButton>
              <MagneticButton as="a" href="/contact" className={pill}>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={pillIcon}><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                Find us
              </MagneticButton>
            </div>

            <div className="mt-3 md:mt-4 flex flex-wrap justify-center gap-x-6 gap-y-1 text-center text-white/55 font-semibold text-[10px] md:text-[11px] tracking-[0.2em] uppercase">
              <a href={VISIT.maps} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                {VISIT.shortAddress} ↗
              </a>
              <span>Open 7 days · 12 PM till late</span>
              <a href={`mailto:${VISIT.hiring}`} className="hover:text-white transition-colors">
                Jobs: {VISIT.hiring}
              </a>
            </div>
          </div>

          <div className="relative z-20 w-full pb-5 md:pb-6 pt-3 px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-3 md:gap-6">
            
            <div className="text-muted-foreground text-[10px] md:text-xs font-semibold tracking-widest uppercase order-2 md:order-1">
              © 2026 MIYO Dessert Bar. All rights reserved.
            </div>

            <div className="footer-glass-pill px-5 py-2.5 rounded-full flex items-center gap-2.5 order-1 md:order-2 cursor-default border-border/20 bg-foreground/[0.01]">
              <span className="text-muted-foreground text-[10px] md:text-xs font-bold uppercase tracking-widest">Made with</span>
              <span className="animate-footer-heartbeat text-sm md:text-base text-miyo-red">❤</span>
              <span className="text-muted-foreground text-[10px] md:text-xs font-bold uppercase tracking-widest">by</span>
              <span className="text-foreground font-black text-xs md:text-sm tracking-normal ml-1 whitespace-nowrap">the MIYO crew</span>
            </div>

            <MagneticButton
              as="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="hidden md:flex w-11 h-11 rounded-full footer-glass-pill items-center justify-center text-muted-foreground hover:text-foreground group order-3 border-border/20"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 transform group-hover:-translate-y-1.5 transition-transform duration-300"><path d="m18 15-6-6-6 6"/></svg>
            </MagneticButton>

          </div>


        </footer>
      </div>
    </>
  );
}
