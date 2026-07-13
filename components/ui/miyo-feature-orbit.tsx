"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { cn } from "@/lib/utils";
import { Badge } from "./badge";
import { Button } from "./button";
import { Card, CardContent } from "./card";
import { 
  Zap, 
  IceCream, 
  Sparkles, 
  Layers, 
  ShoppingBag,
  ArrowRight
} from "lucide-react";

interface Feature {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
  tag: string;
}

const features: Feature[] = [
  {
    id: 1,
    title: "Artisan Gelato",
    description: "Handcrafted in small batches using traditional Italian techniques and the finest organic ingredients.",
    icon: <IceCream className="w-6 h-6" />,
    tag: "Premium",
  },
  {
    id: 2,
    title: "Infinite Toppings",
    description: "From honeycomb to gold leaf, our 100+ toppings allow you to create your perfect masterpiece.",
    icon: <Layers className="w-6 h-6" />,
    tag: "Customizable",
  },
  {
    id: 3,
    title: "Flash Freeze",
    description: "Our proprietary liquid nitrogen process ensures a perfectly smooth texture in seconds.",
    icon: <Zap className="w-6 h-6" />,
    tag: "Tech",
  },
  {
    id: 4,
    title: "Eco-Friendly",
    description: "100% compostable packaging and a commitment to zero-waste production in every bar.",
    icon: <ShoppingBag className="w-6 h-6" />,
    tag: "Sustainable",
  },
  {
    id: 5,
    title: "Visual Magic",
    description: "Experience the theater of dessert making with our open-kitchen cinematic bar.",
    icon: <Sparkles className="w-6 h-6" />,
    tag: "Experience",
  },
];

export function MiyoFeatureOrbit() {
  const containerRef = useRef<HTMLDivElement>(null);
  const orbitRef = useRef<HTMLDivElement>(null);
  const cupRef = useRef<HTMLDivElement>(null);
  const [activeFeature, setActiveFeature] = useState<Feature>(features[0]);
  const [isHovering, setIsHovering] = useState(false);
  const [radius, setRadius] = useState(300);

  useEffect(() => {
    const updateRadius = () => {
      setRadius(window.innerWidth < 768 ? 225 : 300);
    };
    updateRadius();
    window.addEventListener("resize", updateRadius);
    return () => window.removeEventListener("resize", updateRadius);
  }, []);

  useEffect(() => {
    // Initial floating animation for the cup
    gsap.to(cupRef.current, {
      y: -20,
      rotation: 5,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: "power1.inOut",
    });

    // Orbital rotation animation
    const orbitTl = gsap.to(orbitRef.current, {
      rotation: 360,
      duration: 30,
      repeat: -1,
      ease: "none",
    });

    // Pause orbit on hover
    if (isHovering) {
      orbitTl.pause();
    } else {
      orbitTl.play();
    }

    return () => {
      orbitTl.kill();
    };
  }, [isHovering]);

  const handleFeatureClick = (feature: Feature) => {
    setActiveFeature(feature);
    
    // Animate the detail card reveal
    gsap.fromTo(
      ".feature-card",
      { opacity: 0, y: 30, scale: 0.9 },
      { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: "back.out(1.7)" }
    );
  };

  return (
    <div 
      ref={containerRef}
      className="relative w-full min-h-[800px] flex flex-col items-center justify-center py-20 overflow-hidden bg-[#050505]"
    >
      {/* Background Gradients */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-purple-900/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-900/10 rounded-full blur-[100px] pointer-events-none" />

      {/* Orbit Section */}
      <div 
        className="relative w-full max-w-4xl h-[600px] flex items-center justify-center"
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
      >
        {/* The Rotating Orbit */}
        <div 
          ref={orbitRef}
          className="absolute w-[450px] md:w-[600px] h-[450px] md:h-[600px] rounded-full border border-white/5"
        >
          {features.map((feature, index) => {
            const angle = (index / features.length) * (2 * Math.PI);
            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * radius;

            return (
              <button
                key={feature.id}
                onClick={() => handleFeatureClick(feature)}
                className={cn(
                  "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full flex items-center justify-center transition-all duration-500",
                  "border bg-black/80 backdrop-blur-xl group hover:scale-125 hover:z-50",
                  activeFeature.id === feature.id 
                    ? "border-white/40 ring-4 ring-white/10 shadow-[0_0_20px_rgba(255,255,255,0.2)]" 
                    : "border-white/10"
                )}
                style={{
                  transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
                }}
              >
                {/* Counter-rotate the icon so it stays upright */}
                <div 
                  className={cn(
                    "transition-transform duration-500",
                    activeFeature.id === feature.id ? "text-white" : "text-white/40 group-hover:text-white"
                  )}
                  style={{ transform: `rotate(${-((index / features.length) * 360)}deg)` }}
                >
                  {feature.icon}
                </div>
                
                {/* Orbital Path Trace */}
                <div className="absolute inset-0 rounded-full bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
            );
          })}
        </div>

        {/* Center Cup Asset */}
        <div 
          ref={cupRef}
          className="relative z-20 w-64 h-64 md:w-80 md:h-80 drop-shadow-[0_20px_50px_rgba(0,0,0,0.8)] pointer-events-none"
        >
          <div className="absolute inset-0 bg-white/5 rounded-full blur-2xl scale-75 animate-pulse" />
          <Image
            src="/miyo-cup.png"
            alt="Miyo Cup"
            fill
            className="object-contain"
            priority
          />
        </div>
      </div>

      {/* Feature Detail Card */}
      <div className="relative z-30 mt-12 max-w-lg w-full px-6">
        <Card className="feature-card border-white/10 bg-white/[0.02] backdrop-blur-2xl overflow-hidden">
          <CardContent className="pt-8 pb-8 px-8">
            <div className="flex items-center gap-3 mb-4">
              <Badge variant="outline" className="border-white/20 text-white/60 font-light">
                {activeFeature.tag}
              </Badge>
              <div className="h-px flex-1 bg-white/10" />
            </div>
            
            <h4 className="text-3xl font-bold text-white mb-3">
              {activeFeature.title}
            </h4>
            <p className="text-white/50 text-lg leading-relaxed mb-6">
              {activeFeature.description}
            </p>
            
            <Button 
              variant="outline" 
              className="group border-white/20 hover:bg-white hover:text-black transition-all duration-300"
            >
              Explore Collection
              <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Subtle Bottom Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[120%] h-32 bg-gradient-to-t from-white/5 to-transparent blur-3xl pointer-events-none" />
    </div>
  );
}
