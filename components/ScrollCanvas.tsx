"use client";

import { useRef, useEffect } from "react";
import { useScroll, useSpring, MotionValue } from "framer-motion";
import { drawImageOnCanvas } from "@/utils/canvasDraw";
import type { FrameSequence } from "@/hooks/useImageSequence";

interface ScrollCanvasProps {
  sequence: FrameSequence;
  /** The film's first frame, shown as a plain image straight away while the canvas gets going */
  poster: string;
  /** On phones there's no film: this still (the finished cup) is the whole hero */
  phonePoster: string;
  progress?: MotionValue<number>;
}

export default function ScrollCanvas({ sequence, poster, phonePoster, progress }: ScrollCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Fallback to global scroll if no scoped progress provided
  const { scrollYProgress: globalScroll } = useScroll();
  const scrollSource = progress || globalScroll;

  // Smooth the scroll progress to avoid jitteriness
  const smoothProgress = useSpring(scrollSource, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    const { frames } = sequence;
    let drawn: HTMLImageElement | null = null;
    let raf = 0;

    // The closest frame that has arrived, so the film never goes blank while the rest load
    const nearestFrame = (target: number) => {
      for (let d = 0; d < frames.length; d++) {
        const frame = frames[target - d] ?? frames[target + d];
        if (frame) return frame;
      }
      return null;
    };

    const draw = () => {
      raf = 0;
      const target = Math.floor(smoothProgress.get() * (frames.length - 1));
      const frame = nearestFrame(target);
      if (frame && frame !== drawn) {
        drawImageOnCanvas(context, frame);
        drawn = frame;
      }
    };

    // Paint at most once per screen refresh, and only when the scroll moved or a new frame arrived.
    // Once the scroll settles, the canvas does no work at all
    const scheduleDraw = () => {
      if (!raf) raf = requestAnimationFrame(draw);
    };

    // Handle Resize
    const handleResize = () => {
      const dpr = window.devicePixelRatio || 1;
      // Set the CSS Display Size
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;

      // Set the internal canvas resolution (this also clears it, so repaint straight away)
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      drawn = null;
      draw();
    };
    handleResize();
    window.addEventListener("resize", handleResize);

    const stopFollowingScroll = smoothProgress.on("change", scheduleDraw);
    const stopFollowingFrames = sequence.subscribe(scheduleDraw);

    return () => {
      window.removeEventListener("resize", handleResize);
      stopFollowingScroll();
      stopFollowingFrames();
      cancelAnimationFrame(raf);
    };
  }, [sequence, smoothProgress]);

  return (
    <div className="sticky top-0 h-[100svh] md:h-screen w-full overflow-hidden bg-[#050505]">
      {/* One image, picked by screen size, so a phone never downloads the desktop's first frame */}
      <picture>
        <source media="(max-width: 767px)" srcSet={phonePoster} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={poster} alt="" fetchPriority="high" decoding="async" className="absolute inset-0 w-full h-full object-cover" />
      </picture>
      <canvas ref={canvasRef} className="relative w-full h-full hidden md:block" />
      {/* Dark overlay to make text pop more against the bright dessert */}
      <div className="absolute inset-0 bg-black/30 pointer-events-none mix-blend-multiply" />
    </div>
  );
}
