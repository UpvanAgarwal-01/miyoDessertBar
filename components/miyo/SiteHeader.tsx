"use client";

import Image from "next/image";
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

  return (
    <header className="fixed top-0 inset-x-0 z-[45] pointer-events-none">
      {/* One solid bar everywhere, so the header looks the same over every section */}
      <div className="absolute inset-x-0 top-0 h-16 bg-miyo-ink border-b border-white/10" />
      <nav className="relative flex items-center justify-between h-16 px-5 md:px-10">
        <Link href="/" className="pointer-events-auto flex items-center" aria-label="MIYO Dessert Bar, home">
          <Image
            src="/brand/miyo-logo-white-sm.webp"
            alt=""
            width={288}
            height={144}
            priority
            unoptimized
            className="h-10 md:h-11 w-auto"
          />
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
