"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { VISIT } from "@/components/miyo/ui";

const LINKS = [
  { href: "/", label: "The bar", hideOnMobile: true },
  { href: "/about", label: "Our story" },
  { href: "/contact", label: "Find us" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  // Once the page moves, give the bar a solid backing so it stays readable over any section
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed top-0 inset-x-0 z-[45] pointer-events-none">
      <div
        className={cn(
          "absolute inset-x-0 top-0 transition-all duration-500",
          scrolled
            ? "h-16 bg-miyo-ink/80 backdrop-blur-md border-b border-white/10"
            : "h-24 bg-gradient-to-b from-black/70 via-black/30 to-transparent"
        )}
      />
      <nav className="relative flex items-center justify-between h-16 px-5 md:px-10">
        <Link href="/" className="pointer-events-auto flex items-baseline gap-2 group" aria-label="MIYO Dessert Bar, home">
          <span className="font-sans font-wide font-black text-2xl md:text-[28px] tracking-tight leading-none text-white">
            MiYO
          </span>
          <span className="hidden sm:inline font-sans font-bold uppercase text-[9px] tracking-[0.35em] text-white/60 group-hover:text-miyo-pink transition-colors">
            Dessert bar
          </span>
        </Link>

        <div className="pointer-events-auto flex items-center gap-4 md:gap-8">
          {LINKS.map((l) => {
            const active = pathname === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                className={cn(
                  "relative font-sans font-bold uppercase text-[11px] md:text-xs tracking-[0.22em] transition-colors",
                  active ? "text-white" : "text-white/60 hover:text-white",
                  l.hideOnMobile && "hidden md:inline"
                )}
              >
                {l.label}
                <span
                  className={cn(
                    "absolute -bottom-1.5 left-0 h-[3px] bg-miyo-red transition-all duration-300",
                    active ? "w-full" : "w-0"
                  )}
                />
              </Link>
            );
          })}
          <a
            href={VISIT.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="MIYO on Instagram"
            className="text-white/70 hover:text-miyo-pink transition-colors"
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
            </svg>
          </a>
        </div>
      </nav>
    </header>
  );
}
