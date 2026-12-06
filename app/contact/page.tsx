"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { CinematicFooter } from "@/components/ui/motion-footer";
import { HandNote, Sticker, VISIT } from "@/components/miyo/ui";

export default function ContactPage() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    category: "Feedback",
    mobile: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    // In a real app, you'd send this to an API
    console.log("Form submitted:", formState);
  };

  return (
    <main className="relative bg-miyo-ink min-h-screen text-white overflow-x-hidden selection:bg-miyo-pink/40">
      {/* HERO: come say hi, then where and when */}
      <section className="relative tile-grid pt-28 md:pt-36 pb-16 md:pb-20">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <Sticker>Find us</Sticker>
          <h1 className="mt-6 font-display uppercase text-[20vw] md:text-[8rem] lg:text-[10rem] leading-[0.82] tracking-wide">
            Come say <span className="neon neon-pink">hi.</span>
          </h1>
          <HandNote className="block mt-4 text-miyo-yellow text-3xl md:text-4xl -rotate-2">or slide into our DMs, we don&apos;t bite</HandNote>
        </div>

        {/* Where, when and how to reach us */}
        <div className="max-w-7xl mx-auto px-6 md:px-10 mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          <div className="flex flex-col bg-white text-miyo-ink p-6 md:p-7 shadow-[6px_6px_0_#B71815]">
            <p className="font-bold uppercase text-[11px] tracking-[0.28em] text-miyo-ink/70">The bar</p>
            <p className="mt-3 font-display uppercase text-3xl leading-none tracking-wide">MIYO Dessert Bar</p>
            <p className="mt-3 text-sm leading-relaxed text-miyo-ink/70">{VISIT.address}</p>
            <a
              href={VISIT.maps}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-auto pt-5 self-start font-bold uppercase text-[11px] tracking-[0.2em] text-miyo-red hover:underline underline-offset-4"
            >
              Open in Google Maps ↗
            </a>
          </div>

          <div className="flex flex-col bg-white text-miyo-ink p-6 md:p-7 shadow-[6px_6px_0_#F048C8]">
            <p className="font-bold uppercase text-[11px] tracking-[0.28em] text-miyo-ink/70">Open 7 days</p>
            <ul className="mt-3 space-y-2.5">
              {VISIT.hours.map((h) => (
                <li key={h.days} className="flex items-baseline justify-between gap-3">
                  <span className="font-display uppercase text-2xl leading-none tracking-wide whitespace-nowrap">{h.days}</span>
                  <span className="text-sm font-semibold text-miyo-ink/70 whitespace-nowrap">{h.time}</span>
                </li>
              ))}
            </ul>
            <HandNote className="block mt-auto pt-5 text-miyo-red text-2xl">late-night dessert runs ✓</HandNote>
          </div>

          <div className="flex flex-col bg-white text-miyo-ink p-6 md:p-7 shadow-[6px_6px_0_#4898E8] md:col-span-2 lg:col-span-1">
            <p className="font-bold uppercase text-[11px] tracking-[0.28em] text-miyo-ink/70">Say hi</p>
            <a
              href={VISIT.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 self-start font-display uppercase text-3xl leading-none tracking-wide hover:text-miyo-red transition-colors"
            >
              @miyodessertbar ↗
            </a>
            <p className="mt-3 text-sm leading-relaxed text-miyo-ink/70">The fastest way to reach us, and where the new drops land first.</p>
            <div className="mt-auto pt-5">
              <p className="font-bold uppercase text-[11px] tracking-[0.2em] text-miyo-ink/70">We&apos;re hiring</p>
              <a
                href={`mailto:${VISIT.hiring}`}
                className="mt-1 inline-block font-bold text-sm text-miyo-red underline underline-offset-4 break-all"
              >
                {VISIT.hiring}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FORM SECTION */}
      <section className="relative z-10 py-20 px-6 max-w-5xl mx-auto">
        <AnimatePresence mode="wait">
          {!isSubmitted ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#141215] border border-white/10 rounded-[28px] p-8 md:p-16 shadow-2xl"
            >
              <div className="flex flex-col gap-12">
                <div>
                  <h2 className="font-sans font-wide font-black uppercase text-3xl md:text-5xl leading-[0.95] mb-3">
                    Drop us a line
                  </h2>
                  <HandNote className="text-miyo-pink text-2xl md:text-3xl">feedback, collabs, anything</HandNote>
                </div>

                <form onSubmit={handleSubmit} className="space-y-8 md:space-y-12">
                  <div className="text-2xl md:text-4xl font-medium leading-relaxed md:leading-[1.6]">
                    My name is{" "}
                    <InlineInput 
                      placeholder="Your Name" 
                      value={formState.name}
                      onChange={(v) => setFormState(prev => ({ ...prev, name: v }))}
                    />{" "}
                    and you can contact me at{" "}
                    <InlineInput 
                      placeholder="your@email.com" 
                      type="email"
                      value={formState.email}
                      onChange={(v) => setFormState(prev => ({ ...prev, email: v }))}
                    />.{" "}
                    I want to chat to the miyo-team about{" "}
                    <InlineSelect 
                      options={["Feedback", "Funding", "Hiring"]}
                      value={formState.category}
                      onChange={(v) => setFormState(prev => ({ ...prev, category: v }))}
                    />.{" "}
                    My mobile number is{" "}
                    <InlineInput 
                      placeholder="Mobile number" 
                      type="tel"
                      value={formState.mobile}
                      onChange={(v) => setFormState(prev => ({ ...prev, mobile: v }))}
                    />.{" "}
                    My message is...
                    <div className="mt-6">
                      <textarea
                        required
                        placeholder="Tell us everything..."
                        value={formState.message}
                        onChange={(e) => setFormState(prev => ({ ...prev, message: e.target.value }))}
                        className="w-full bg-white/5 border-b-2 border-white/10 p-4 rounded-xl focus:outline-none focus:border-miyo-yellow transition-colors resize-none text-xl min-h-[150px]"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end pt-8">
                    <button
                      type="submit"
                      className="group flex flex-col items-center gap-2"
                    >
                      <div className="flex items-center gap-4 font-wide font-black text-2xl md:text-3xl uppercase tracking-wide hover:text-miyo-red transition-colors group">
                        SUBMIT
                        <div className="relative w-12 h-12 flex items-center justify-center rounded-full border border-white/20 group-hover:border-miyo-red group-hover:bg-miyo-red group-hover:text-white transition-all duration-300">
                          <ArrowRight className="w-6 h-6" />
                        </div>
                      </div>
                      {/* Handwritten-style arrow sketch extra detail */}
                      <svg width="40" height="20" viewBox="0 0 40 20" fill="none" className="opacity-40 group-hover:opacity-100 transition-opacity">
                         <path d="M2 18C10 18 25 18 38 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeDasharray="4 4" className="animate-pulse" />
                      </svg>
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center justify-center py-20 text-center space-y-8"
            >
              <div className="w-24 h-24 rounded-full bg-miyo-red flex items-center justify-center shadow-[0_0_50px_rgba(183,24,21,0.45)]">
                <Check className="w-12 h-12 text-white" />
              </div>
              <div className="space-y-4">
                <h2 className="font-display uppercase text-6xl md:text-8xl tracking-wide">Got it!</h2>
                <p className="text-white/60 text-xl font-light">
                  Thanks for reaching out, {formState.name.split(' ')[0]}. <br />
                  We&apos;ll be in touch with you shortly.
                </p>
              </div>
              <button 
                onClick={() => setIsSubmitted(false)}
                className="text-sm uppercase tracking-widest font-bold border-b border-white/20 pb-1 hover:border-miyo-yellow hover:text-miyo-yellow transition-all"
              >
                Send another message
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      <div className="mt-20 border-t border-white/5 pt-10">
        <CinematicFooter />
      </div>
    </main>
  );
}

function InlineInput({ placeholder, type = "text", value, onChange }: { placeholder: string; type?: string; value: string; onChange: (v: string) => void }) {
  return (
    <span className="inline-block min-w-[120px] relative">
      <input
        required
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="bg-miyo-yellow/20 hover:bg-miyo-yellow/30 focus:bg-miyo-yellow/40 border-none outline-none px-4 py-1 rounded-lg text-white placeholder:text-white/40 transition-all w-full min-w-min"
        placeholder={placeholder}
        style={{ width: value ? `${value.length + 2}ch` : "auto" }}
      />
      <div className="absolute bottom-1 left-4 right-4 h-[1px] bg-white/10" />
    </span>
  );
}

function InlineSelect({ options, value, onChange }: { options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <span className="inline-block relative">
      <select
        aria-label="What it's about"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="appearance-none bg-miyo-yellow/20 hover:bg-miyo-yellow/30 focus:bg-miyo-yellow/40 border-none outline-none px-4 py-1 pr-10 rounded-lg text-white transition-all cursor-pointer"
      >
        {options.map((opt) => (
          <option key={opt} value={opt} className="bg-zinc-900">
            {opt}
          </option>
        ))}
      </select>
      <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none opacity-60">
        <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
    </span>
  );
}
