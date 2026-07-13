"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import HeroText from "@/components/ui/hero-shutter-text";
import { CinematicFooter } from "@/components/ui/motion-footer";
import Image from "next/image";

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
    <main className="relative bg-black min-h-screen text-white overflow-x-hidden">
      {/* HERO SECTION */}
      <section className="relative h-[60vh] md:h-[70vh] w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/contact-hero.png"
            alt="Miyo Team"
            fill
            className="object-cover opacity-60 scale-105"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black" />
        </div>

        <div className="relative z-10 text-center space-y-4">
          <div className="inline-block relative">
             <h1 className="text-[12vw] md:text-[8vw] font-black tracking-tighter leading-none relative z-10">
              CONTACT US
            </h1>
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: "100%" }}
              transition={{ delay: 0.5, duration: 0.8, ease: "circOut" }}
              className="absolute bottom-[10%] left-0 h-[10%] bg-[#B6D953] -z-1"
            />
          </div>
          <p className="text-sm md:text-base font-bold tracking-[0.3em] uppercase opacity-60">
            WE&apos;D LOVE TO HEAR FROM YOU
          </p>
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
              className="bg-[#111111]/80 backdrop-blur-3xl border border-white/5 rounded-[40px] p-8 md:p-16 shadow-2xl"
            >
              <div className="flex flex-col gap-12">
                <div>
                   <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
                    How can we help?
                  </h2>
                  <p className="text-white/40 text-lg">Hi there!</p>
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
                        className="w-full bg-white/5 border-b border-white/10 p-4 rounded-xl focus:outline-none focus:border-[#B6D953] transition-colors resize-none text-xl min-h-[150px]"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end pt-8">
                    <button
                      type="submit"
                      className="group flex flex-col items-center gap-2"
                    >
                      <div className="flex items-center gap-4 text-2xl md:text-3xl font-bold uppercase tracking-widest hover:text-[#B6D953] transition-colors group">
                        SUBMIT
                        <div className="relative w-12 h-12 flex items-center justify-center rounded-full border border-white/20 group-hover:border-[#B6D953] group-hover:bg-[#B6D953] group-hover:text-black transition-all duration-300">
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
              <div className="w-24 h-24 rounded-full bg-[#B6D953] flex items-center justify-center shadow-[0_0_50px_rgba(182,217,83,0.3)]">
                <Check className="w-12 h-12 text-black" />
              </div>
              <div className="space-y-4">
                <h2 className="text-4xl md:text-6xl font-black tracking-tighter">SUCCESS!</h2>
                <p className="text-white/60 text-xl font-light">
                  Thanks for reaching out, {formState.name.split(' ')[0]}. <br />
                  We&apos;ll be in touch with you shortly.
                </p>
              </div>
              <button 
                onClick={() => setIsSubmitted(false)}
                className="text-sm uppercase tracking-widest font-bold border-b border-white/20 pb-1 hover:border-[#B6D953] hover:text-[#B6D953] transition-all"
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
        className="bg-[#F5CB39]/20 hover:bg-[#F5CB39]/30 focus:bg-[#F5CB39]/40 border-none outline-none px-4 py-1 rounded-lg text-white placeholder:text-white/40 transition-all w-full min-w-min"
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
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="appearance-none bg-[#F5CB39]/20 hover:bg-[#F5CB39]/30 focus:bg-[#F5CB39]/40 border-none outline-none px-4 py-1 pr-10 rounded-lg text-white transition-all cursor-pointer"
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
