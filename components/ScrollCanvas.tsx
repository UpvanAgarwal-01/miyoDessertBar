"use client";

import { useRef, useEffect } from "react";
import { useScroll, useSpring, MotionValue } from "framer-motion";
import { drawImageOnCanvas } from "@/utils/canvasDraw";

interface ScrollCanvasProps {
  images: HTMLImageElement[];
  progress?: MotionValue<number>;
}

export default function ScrollCanvas({ images, progress }: ScrollCanvasProps) {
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
    if (!canvas || images.length === 0) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    // Handle Resize
    const handleResize = () => {
      const dpr = window.devicePixelRatio || 1;
      // Set the CSS Display Size
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      
      // Set the internal canvas resolution
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;

      // Draw the first image or current frame immediately to avoid blank flash
      const frameIndex = Math.floor(smoothProgress.get() * (images.length - 1));
      if (images[frameIndex]) {
        drawImageOnCanvas(context, images[frameIndex]);
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);

    let animationFrameId: number;

    const render = () => {
      const progress = smoothProgress.get();
      const frameIndex = Math.floor(progress * (images.length - 1));

      const img = images[frameIndex];
      if (img) {
        drawImageOnCanvas(context, img);
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [images, smoothProgress]);

  return (
    <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#050505]">
      <canvas ref={canvasRef} className="w-full h-full block" />
      {/* Dark overlay to make text pop more against the bright dessert */}
      <div className="absolute inset-0 bg-black/30 pointer-events-none mix-blend-multiply" />
    </div>
  );
}
