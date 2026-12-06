/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

const SQRT_5000 = Math.sqrt(5000);

const initials = (name: string) =>
  name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join("");

// Real 5-star Google reviews of MIYO Dessert Bar, Bandra West (quoted word for word; "…" marks a cut)
const testimonials = [
  {
    tempId: 0,
    testimonial: "Overall, a wonderful place with great desserts and an amazing vibe. Would definitely recommend visiting!",
    by: "Shanaya Shah",
  },
  {
    tempId: 1,
    testimonial: "This is the only bar you’ll ever find me at.",
    by: "Ramsha Tausalkar",
  },
  {
    tempId: 2,
    testimonial: "The gelato is the real star—rich, creamy, and genuinely some of the best you’ll find.",
    by: "Shubham Bansal",
  },
  {
    tempId: 3,
    testimonial: "This dessert was an absolute treat for the taste buds!",
    by: "Saloni Pawar",
  },
  {
    tempId: 4,
    testimonial: "It feels like you’re designing your perfect dessert instead of just ordering from a fixed menu, which makes the experience really fun and unique.",
    by: "Reda Nafwa",
  },
  {
    tempId: 5,
    testimonial: "This new ice cream bar is too good! I’ve already been there twice, and I can see this becoming one of my regular dessert spots.",
    by: "Sneha Bachani Bajaj",
  },
  {
    tempId: 6,
    testimonial: "OMG this is going to become my favourite dessert place…",
    by: "Riya satra",
  },
  {
    tempId: 7,
    testimonial: "Absolutely worth every bite! The vibe was amazing, and the gelato was a solid 10/10.",
    by: "Delna Mithaiwalla",
  },
  {
    tempId: 8,
    testimonial: "The vibe, the place, the crowd, SO YOUNG, SO SLAY!",
    by: "Disha Kurle",
  },
  {
    tempId: 9,
    testimonial: "What a vibe! Great gelato and even better topping!",
    by: "Rohan Shah",
  },
  {
    tempId: 10,
    testimonial: "Love the Vibe of this place ! Thoughtfully curated and wonderful atmosphere.",
    by: "Ujvala Vemparala",
  },
  {
    tempId: 11,
    testimonial: "Just tried Miyo Dessert Bar and it’s a total game‑changer!",
    by: "ASHWIN BANGERA",
  },
];

interface TestimonialCardProps {
  position: number;
  testimonial: typeof testimonials[0];
  handleMove: (steps: number) => void;
  cardSize: number;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({ 
  position, 
  testimonial, 
  handleMove, 
  cardSize 
}) => {
  const isCenter = position === 0;

  return (
    <div
      onClick={() => handleMove(position)}
      className={cn(
        "absolute left-1/2 top-1/2 cursor-pointer border-2 p-8 transition-all duration-500 ease-in-out",
        isCenter 
          ? "z-10 bg-white text-miyo-ink border-white"
          : "z-0 bg-miyo-ink text-white border-white/15 hover:border-white/50"
      )}
      style={{
        width: cardSize,
        height: cardSize,
        clipPath: `polygon(50px 0%, calc(100% - 50px) 0%, 100% 50px, 100% 100%, calc(100% - 50px) 100%, 50px 100%, 0 100%, 0 0)`,
        transform: `
          translate(-50%, -50%) 
          translateX(${(cardSize / 1.5) * position}px)
          translateY(${isCenter ? -65 : position % 2 ? 15 : -15}px)
          rotate(${isCenter ? 0 : position % 2 ? 2.5 : -2.5}deg)
        `,
        boxShadow: isCenter ? "0px 8px 0px 4px rgba(0,0,0,0.35)" : "0px 0px 0px 0px transparent"
      }}
    >
      <span
        className={cn("absolute block origin-top-right rotate-45", isCenter ? "bg-black/10" : "bg-white/15")}
        style={{
          right: -2,
          top: 48,
          width: SQRT_5000,
          height: 2
        }}
      />
      <div className="mb-4 flex items-center gap-3">
        {/* Initials instead of a photo: these are real reviewers, so no stand-in faces */}
        <div
          className="flex h-12 w-12 flex-shrink-0 items-center justify-center bg-miyo-red font-wide font-black text-base text-white"
          style={{ boxShadow: "3px 3px 0px rgba(0,0,0,0.6)" }}
          aria-hidden="true"
        >
          {initials(testimonial.by)}
        </div>
        <span className="text-[#fabb05] tracking-[0.15em] text-sm" aria-label="5 out of 5 stars">★★★★★</span>
      </div>
      <h3 className={cn(
        "text-base sm:text-xl font-semibold leading-snug",
        isCenter ? "text-miyo-ink" : "text-white"
      )}>
        &quot;{testimonial.testimonial}&quot;
      </h3>
      <p className={cn(
        "absolute bottom-7 left-8 right-8 mt-2 font-hand font-bold text-xl leading-none",
        isCenter ? "text-miyo-ink/70" : "text-white/60"
      )}>
        – {testimonial.by}, on Google
      </p>
    </div>
  );
};

export const StaggerTestimonials: React.FC = () => {
  const [cardSize, setCardSize] = useState(365);
  const [testimonialsList, setTestimonialsList] = useState(testimonials);

  const handleMove = (steps: number) => {
    const newList = [...testimonialsList];
    if (steps > 0) {
      for (let i = steps; i > 0; i--) {
        const item = newList.shift();
        if (!item) return;
        newList.push({ ...item, tempId: Math.random() });
      }
    } else {
      for (let i = steps; i < 0; i++) {
        const item = newList.pop();
        if (!item) return;
        newList.unshift({ ...item, tempId: Math.random() });
      }
    }
    setTestimonialsList(newList);
  };

  useEffect(() => {
    const updateSize = () => {
      const { matches } = window.matchMedia("(min-width: 640px)");
      setCardSize(matches ? 365 : 290);
    };

    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  return (
    <div
      className="relative w-full overflow-hidden"
      style={{ height: 600 }}
    >
      {testimonialsList.map((testimonial, index) => {
        const position = testimonialsList.length % 2
          ? index - (testimonialsList.length + 1) / 2
          : index - testimonialsList.length / 2;
        return (
          <TestimonialCard
            key={testimonial.tempId}
            testimonial={testimonial}
            handleMove={handleMove}
            position={position}
            cardSize={cardSize}
          />
        );
      })}
      <div className="absolute bottom-12 left-1/2 flex -translate-x-1/2 gap-2">
        <button
          onClick={() => handleMove(-1)}
          className={cn(
            "flex h-14 w-14 items-center justify-center text-2xl transition-colors",
            "bg-miyo-ink text-white border-2 border-white/20 hover:bg-white hover:text-miyo-red",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          )}
          aria-label="Previous testimonial"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          onClick={() => handleMove(1)}
          className={cn(
            "flex h-14 w-14 items-center justify-center text-2xl transition-colors",
            "bg-miyo-ink text-white border-2 border-white/20 hover:bg-white hover:text-miyo-red",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          )}
          aria-label="Next testimonial"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
};
