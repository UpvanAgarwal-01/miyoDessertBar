"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { CinematicFooter } from "@/components/ui/motion-footer";
import { cn } from "@/lib/utils";
import { HandArrow, HandNote, Sticker, VISIT } from "@/components/miyo/ui";

const EASE = [0.22, 1, 0.36, 1] as const;

function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.8, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

// For the hero: shows on first paint, without waiting for the page's JavaScript
function HeroReveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <div className={cn(className, "animate-rise-in")} style={{ animationDelay: `${delay}s` }}>
      {children}
    </div>
  );
}

// Where the numbers come from: MIYO's own one-year recap on Instagram
const STATS = [
  { value: "60,000+", label: "customers served" },
  { value: "30+", label: "people on the team" },
  { value: "1", label: "central kitchen, our own" },
];

// The one-year recap, chapter by chapter, in the founders' own words (condensed)
const CHAPTERS: {
  when?: string;
  title: string;
  body: ReactNode;
  kicker?: string;
  image?: { src: string; alt: string; caption: string; ratio: string };
}[] = [
  {
    when: "Australia · 2024",
    title: "It started over coffee.",
    body: (
      <>
        We were living our best lives in Australia: jobs we loved, padel and cricket every weekend. One random day, over
        coffee, we started talking about India and why we were waiting to build something of our own.{" "}
        <strong>100+ conversations and six months later, we quit our jobs and moved back to India in September 2024.</strong>
      </>
    ),
    kicker: "And absolutely ZERO experience in F&B.",
    image: {
      src: "/team/coffee.jpg",
      alt: "Nishit and Atharva in Australia, before MIYO",
      caption: "the Australia days",
      ratio: "aspect-[1440/670]",
    },
  },
  {
    when: "The plan: March 2025",
    title: "We thought six months was enough.",
    body: (
      <>
        Build a brand, develop products, figure out an entirely new concept, find a location, get licences, hire a team and
        build a store. All in six months. We paid a recipe developer, only to realise the recipes weren&apos;t good enough.{" "}
        <strong>So we started again.</strong> Four months of learning the science of gelato later, launch moved to September 2025.
      </>
    ),
  },
  {
    title: "Nobody could see what we saw.",
    body: (
      <>
        We weren&apos;t trying to build another dessert café.{" "}
        <strong>We wanted to create a third space for our generation:</strong> the energy of a bar, incredible desserts,
        great music and an atmosphere where people could let loose, express themselves and just
      </>
    ),
    kicker: "FEEL ALIVE.",
  },
  {
    when: "March – August 2025",
    title: "The chaos before launch.",
    body: (
      <>
        No location, so we ran our trials at Andheri Sports Complex in the sheer heat. Costs shot up 60% beyond what
        we&apos;d projected. We were doing it all ourselves, from 8 AM until we couldn&apos;t anymore. Then, one day before
        our soft launch, the staff we&apos;d hired and trained for a week
      </>
    ),
    kicker: "RAN AWAY.",
  },
  {
    when: "October 2025",
    title: "We launched. And then, nothing.",
    body: (
      <>
        From 15 to 31 October we were barely breaking even. All our money, all those 18-hour days, building something most
        people couldn&apos;t even understand.{" "}
        <strong>We just kept showing up every day, hoping things would turn around.</strong>
      </>
    ),
  },
  {
    title: "Then one reel went viral.",
    body: (
      <>
        Suddenly we had lines outside the store that we were nowhere near prepared for. We were selling out by 10 PM. It was
        chaotic, exhausting and completely overwhelming. But for the first time, we felt it.
      </>
    ),
    kicker: "People got what we'd been trying to build all along.",
    image: {
      src: "/instagram/vibe/friday-nights.jpg",
      alt: "A packed Friday night at MIYO",
      caption: "a friday night at MIYO",
      ratio: "aspect-[3/4]",
    },
  },
  {
    title: "And we went all in.",
    body: (
      <>
        Better recipes. New products. Better operations. We listened, experimented and went back to the drawing board
        whenever something wasn&apos;t right. Going viral didn&apos;t mean we&apos;d figured it out.{" "}
        <strong>But we finally had people who understood the vision.</strong>
      </>
    ),
  },
];

export default function AboutPage() {
  return (
    <main className="relative bg-miyo-ink w-full min-h-screen text-white overflow-x-hidden selection:bg-miyo-pink/40">

      {/* HERO: the crew */}
      <section className="relative tile-grid pt-28 md:pt-32 pb-20 md:pb-28">
        <div className="max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          <HeroReveal className="lg:col-span-6 order-2 lg:order-1">
            <Sticker>Our story</Sticker>
            <h1 className="mt-6 font-display uppercase text-[19vw] sm:text-8xl lg:text-[8.5rem] leading-[0.84] tracking-wide">
              We&apos;re the
              <br />
              <span className="neon neon-pink">MIYO crew.</span>
            </h1>
            <p className="mt-8 max-w-md text-lg md:text-xl text-white/80 leading-relaxed">
              Two founders with zero F&amp;B experience, <strong className="text-white">30+ people</strong> and one very loud
              dessert bar in Bandra West.
            </p>
            <HandNote className="block mt-5 text-miyo-yellow text-3xl -rotate-2">the cooler kind of a bar ✦</HandNote>
          </HeroReveal>

          <HeroReveal className="lg:col-span-6 order-1 lg:order-2" delay={0.1}>
            <figure className="relative mx-auto max-w-[560px] bg-white p-3 pb-14 md:p-4 md:pb-16 rotate-2 shadow-[0_30px_80px_rgba(0,0,0,0.6)]">
              <span className="absolute -top-3 left-12 w-28 h-7 bg-miyo-yellow/80 -rotate-6" />
              <div className="relative aspect-[1080/1050] overflow-hidden bg-black">
                <Image
                  src="/team/crew.jpg"
                  alt="The MIYO team together at the bar"
                  fill
                  priority
                  sizes="(min-width: 1024px) 540px, 92vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="absolute bottom-3 md:bottom-4 left-4 right-4 font-hand font-bold text-miyo-ink text-2xl md:text-3xl leading-none">
                team MIYO ♥
              </figcaption>
            </figure>
          </HeroReveal>
        </div>
      </section>

      {/* ONE YEAR IN + FOUNDERS, on graph paper */}
      <section className="relative paper-grid text-miyo-ink py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-end">
            <Reveal className="md:col-span-7">
              <p className="font-bold text-2xl md:text-4xl tracking-tight">wait, it&apos;s been</p>
              <h2 className="font-sans font-wide font-black uppercase text-miyo-red text-[13vw] md:text-[5.5rem] lg:text-[7rem] xl:text-[8rem] leading-[0.82] tracking-tight">
                1 year of MIYO!?
              </h2>
              <HandNote className="block mt-3 text-3xl md:text-4xl -rotate-1">more like 10 years compressed into 1</HandNote>
            </Reveal>
            <Reveal className="md:col-span-5" delay={0.1}>
              <p className="text-base md:text-lg leading-relaxed text-miyo-ink/80">
                From leaving 100k+ jobs in Australia to not knowing the difference between gelato and ice cream, barely
                breaking even and almost questioning everything.{" "}
                <strong className="text-miyo-ink">
                  This is the story of how two 22-year-olds decided to build something that didn&apos;t exist in India.
                </strong>
              </p>
            </Reveal>
          </div>

          <Reveal className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {STATS.map((s) => (
              <div key={s.label} className="bg-white border-2 border-miyo-ink px-6 py-6 shadow-[6px_6px_0_#0B0B0D]">
                <p className="font-display text-5xl lg:text-7xl leading-none">{s.value}</p>
                <p className="mt-2 font-bold uppercase text-[11px] tracking-[0.25em] text-miyo-ink/60">{s.label}</p>
              </div>
            ))}
          </Reveal>

          {/* Founders */}
          <div className="mt-28 md:mt-36">
            <Reveal className="text-center">
              <Sticker tone="blue">Meet the founders</Sticker>
              <h2 className="mt-5 font-display uppercase text-6xl md:text-8xl leading-[0.9] tracking-wide">
                The two behind the cup
              </h2>
            </Reveal>

            <Reveal className="relative mt-14 md:mt-32 max-w-4xl mx-auto" delay={0.1}>
              {/* Handwritten name tags, pointing at each of them */}
              <div className="hidden md:flex absolute z-10 -top-24 left-[6%] items-end gap-1 -rotate-3">
                <span className="text-right">
                  <HandNote className="block text-4xl text-miyo-ink">Nishit Kedia</HandNote>
                  <HandNote className="block text-2xl text-miyo-red">the finance bro</HandNote>
                </span>
                <HandArrow direction="down-right" className="w-14 h-12 text-miyo-ink translate-y-10 drop-shadow-[0_1px_0_rgba(255,255,255,0.9)]" />
              </div>
              <div className="hidden md:flex absolute z-10 -top-24 right-[4%] items-end gap-1 rotate-3">
                <HandArrow direction="down-left" className="w-14 h-12 text-miyo-ink translate-y-10 drop-shadow-[0_1px_0_rgba(255,255,255,0.9)]" />
                <span>
                  <HandNote className="block text-4xl text-miyo-ink">Atharva Kamtekar</HandNote>
                  <HandNote className="block text-2xl text-miyo-red">the marketing bro</HandNote>
                </span>
              </div>

              <div className="relative aspect-[1080/944] overflow-hidden border-2 border-miyo-ink shadow-[10px_10px_0_#B71815]">
                <Image
                  src="/team/founders.jpg"
                  alt="MIYO's founders Nishit Kedia (left) and Atharva Kamtekar (right) high-fiving"
                  fill
                  sizes="(min-width: 896px) 896px, 92vw"
                  className="object-cover"
                />
              </div>
            </Reveal>

            <div className="mt-12 md:mt-14 max-w-4xl mx-auto grid grid-cols-2 gap-6">
              {[
                { name: "Nishit Kedia", nick: "The Finance Bro", side: "left" },
                { name: "Atharva Kamtekar", nick: "The Marketing Bro", side: "right" },
              ].map((f) => (
                <Reveal key={f.name} className={cn(f.side === "right" && "text-right")}>
                  <p className="font-bold uppercase text-[10px] md:text-[11px] tracking-[0.3em] text-miyo-ink/50">
                    {f.side === "left" ? "← Left" : "Right →"} · Co-founder
                  </p>
                  <h3 className="mt-2 font-sans font-wide font-black uppercase text-2xl md:text-4xl lg:text-5xl leading-[0.9]">{f.name}</h3>
                  <HandNote className="block mt-2 text-miyo-red text-2xl md:text-3xl">{f.nick}</HandNote>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* THE STORY */}
      <section className="relative tile-grid py-24 md:py-32">
        <div className="max-w-6xl mx-auto px-6 md:px-10">
          <Reveal className="mb-16 md:mb-24">
            <Sticker>How we got here</Sticker>
            <h2 className="mt-5 font-display uppercase text-6xl md:text-8xl leading-[0.9] tracking-wide">
              One year, <span className="text-miyo-yellow">seven chapters</span>
            </h2>
          </Reveal>

          <ol className="space-y-20 md:space-y-28">
            {CHAPTERS.map((c, i) => {
              const flip = i % 2 === 1;
              return (
                <li key={c.title} className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-center">
                  <Reveal className={cn("md:col-span-7", flip && "md:order-2 md:text-right")}>
                    <div className={cn("flex items-center gap-4", flip && "md:justify-end")}>
                      <span className="font-display text-5xl md:text-6xl leading-none text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,0.55)]">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {c.when && <Sticker tone={i % 3 === 0 ? "red" : i % 3 === 1 ? "yellow" : "pink"}>{c.when}</Sticker>}
                    </div>
                    <h3 className="mt-4 font-sans font-wide font-black uppercase text-3xl md:text-5xl leading-[0.92]">{c.title}</h3>
                    <p className={cn("mt-5 text-base md:text-lg leading-relaxed text-white/75 max-w-xl [&_strong]:text-white [&_strong]:font-bold", flip && "md:ml-auto")}>
                      {c.body}
                    </p>
                    {c.kicker && (
                      <p className="mt-4 font-sans font-wide font-black uppercase text-xl md:text-2xl text-miyo-pink">{c.kicker}</p>
                    )}
                  </Reveal>

                  <Reveal className={cn("md:col-span-5", flip && "md:order-1")} delay={0.1}>
                    {c.image ? (
                      <figure className={cn("relative bg-white p-2.5 pb-11 shadow-[0_24px_60px_rgba(0,0,0,0.55)]", flip ? "-rotate-2" : "rotate-2")}>
                        <div className={cn("relative overflow-hidden bg-black", c.image.ratio)}>
                          <Image src={c.image.src} alt={c.image.alt} fill sizes="(min-width: 768px) 420px, 90vw" className="object-cover" />
                        </div>
                        <figcaption className="absolute bottom-2.5 left-3 font-hand font-bold text-miyo-ink text-2xl leading-none">
                          {c.image.caption}
                        </figcaption>
                      </figure>
                    ) : (
                      <div className={cn("hidden md:block h-px bg-gradient-to-r from-white/25 to-transparent", flip && "bg-gradient-to-l")} />
                    )}
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* JUST THE BEGINNING */}
      <section className="relative bg-miyo-red py-24 md:py-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
          <Reveal className="lg:col-span-7">
            <HandNote className="block text-miyo-yellow text-3xl md:text-4xl -rotate-2">and honestly?</HandNote>
            <h2 className="mt-3 font-sans font-wide font-black uppercase text-5xl md:text-8xl leading-[0.86] tracking-tight">
              This is just the beginning.
            </h2>
            <p className="mt-8 max-w-xl text-lg md:text-xl leading-relaxed text-white/90">
              <strong className="text-white">We&apos;re here to build a new category. A dessert place with the personality of a bar.</strong>{" "}
              To everyone who&apos;s visited, shared a reel, brought a friend, danced in our store, given us feedback or believed in us:
            </p>
            <p className="mt-6 font-display uppercase text-6xl md:text-8xl leading-none">Thank you.</p>
          </Reveal>

          <Reveal className="lg:col-span-5" delay={0.1}>
            <figure className="relative bg-white p-3 pb-14 -rotate-2 shadow-[0_30px_70px_rgba(0,0,0,0.35)]">
              <span className="absolute -top-3 right-10 w-24 h-7 bg-miyo-pink/80 rotate-6" />
              <div className="relative aspect-[1080/750] overflow-hidden bg-black">
                <Image
                  src="/team/neon-wall.jpg"
                  alt="A MIYO crew member in the crew tee, in front of the neon wall"
                  fill
                  sizes="(min-width: 1024px) 460px, 90vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="absolute bottom-3 left-4 right-4 font-hand font-bold text-miyo-ink text-2xl md:text-3xl leading-none">
                want the tee? join the crew.
              </figcaption>
            </figure>
            <a
              href={`mailto:${VISIT.hiring}`}
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-white text-miyo-red px-7 py-4 font-wide font-black uppercase text-sm tracking-[0.1em] hover:bg-miyo-ink hover:text-white transition-colors"
            >
              We&apos;re hiring: {VISIT.hiring}
            </a>
          </Reveal>
        </div>
      </section>

      {/* FOOTER */}
      <CinematicFooter />

    </main>
  );
}
