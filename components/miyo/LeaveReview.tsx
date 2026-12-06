"use client";

import { StaggerTestimonials } from "@/components/ui/stagger-testimonials";
import { HandNote, StepLabel, VISIT } from "@/components/miyo/ui";

/** Last stop before the door: what people said, and a nudge to add yours */
export default function LeaveReview() {
  return (
    <section id="review" className="relative z-30 bg-miyo-red text-white pt-28 md:pt-36 pb-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-1 md:grid-cols-12 gap-10 items-end mb-6 md:mb-10">
        <div className="md:col-span-8">
          <StepLabel n={5} tone="white" textClass="text-white/85">Leave a review</StepLabel>
          <h3 className="mt-8 font-sans font-wide font-black uppercase text-[15vw] md:text-[6.5rem] lg:text-[8.5rem] leading-[0.82] tracking-tight">
            How was it?
          </h3>
          <HandNote className="block mt-4 text-miyo-yellow text-3xl md:text-4xl -rotate-2">be honest, we can take it</HandNote>
        </div>
        <div className="md:col-span-4 md:text-right">
          <div className="inline-flex md:flex-col items-end md:items-end gap-4 md:gap-1">
            <span className="font-display text-8xl md:text-[9rem] leading-[0.8]">4.7</span>
            <span>
              <span className="block text-miyo-yellow text-2xl tracking-[0.2em]" aria-label="4.7 out of 5 stars">★★★★★</span>
              <span className="block mt-1 font-bold uppercase text-[11px] tracking-[0.25em] text-white/80">191 Google reviews</span>
            </span>
          </div>
        </div>
      </div>

      <StaggerTestimonials />

      <div className="max-w-7xl mx-auto px-6 md:px-10 mt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
        <a
          href={VISIT.reviews}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 whitespace-nowrap rounded-full bg-white text-miyo-red px-7 py-4 font-wide font-black uppercase text-xs lg:text-sm tracking-[0.1em] hover:bg-miyo-ink hover:text-white transition-colors"
        >
          Write us a Google review ↗
        </a>
        <a
          href={VISIT.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 whitespace-nowrap rounded-full border-2 border-white/70 px-7 py-[14px] font-wide font-black uppercase text-xs lg:text-sm tracking-[0.1em] hover:bg-white hover:text-miyo-red transition-colors"
        >
          Tag @miyodessertbar
        </a>
      </div>
    </section>
  );
}
