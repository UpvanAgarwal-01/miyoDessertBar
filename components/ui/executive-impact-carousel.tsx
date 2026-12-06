"use client";

import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { HandNote, StepLabel, VISIT } from "@/components/miyo/ui";

gsap.registerPlugin(ScrollTrigger);

interface Product {
  id: string;
  title: string;
  /** Short label under the title, e.g. the kind of night it was */
  tag: string;
  prodImg: string;
  modelImg: string;
}

const PRODUCTS: Product[] = [
  {
    id: "1",
    title: "House Rave",
    tag: "Rave night",
    prodImg: "/instagram/vibe/house-rave.jpg",
    modelImg: "/instagram/vibe/house-rave-2.jpg",
  },
  {
    id: "2",
    title: "Friday Nights",
    tag: "Bandra West",
    prodImg: "/instagram/vibe/friday-nights.jpg",
    modelImg: "/instagram/vibe/friday-nights-2.jpg",
  },
  {
    id: "3",
    title: "Dessert Runs",
    tag: "With the crew",
    prodImg: "/instagram/vibe/dessert-runs.jpg",
    modelImg: "/instagram/vibe/dessert-runs-2.jpg",
  },
  {
    id: "4",
    title: "6PM at a Dessert Bar",
    tag: "Rave night",
    prodImg: "/instagram/vibe/six-pm.jpg",
    modelImg: "/instagram/vibe/six-pm-2.jpg",
  },
  {
    id: "5",
    title: "Stay for the Drop",
    tag: "House party",
    prodImg: "/instagram/vibe/stay-for-the-drop.jpg",
    modelImg: "/instagram/vibe/stay-for-the-drop-2.jpg",
  },
  {
    id: "6",
    title: "MIYOCHELLA",
    tag: "Event night",
    prodImg: "/instagram/vibe/miyochella.jpg",
    modelImg: "/instagram/vibe/miyochella-2.jpg",
  },
  {
    id: "7",
    title: "Golden Hour Rave",
    tag: "Rave night",
    prodImg: "/instagram/vibe/golden-hour.jpg",
    modelImg: "/instagram/vibe/golden-hour-2.jpg",
  },
  {
    id: "8",
    title: "Loud & Sweet",
    tag: "Nights out",
    prodImg: "/instagram/vibe/loud-and-sweet.jpg",
    modelImg: "/instagram/vibe/loud-and-sweet-2.jpg",
  },
  {
    id: "9",
    title: "Good Company",
    tag: "Regulars",
    prodImg: "/instagram/vibe/good-company.jpg",
    modelImg: "/instagram/vibe/good-company-2.jpg",
  },
  {
    id: "10",
    title: "Scoop & Chill",
    tag: "Bandra West",
    prodImg: "/instagram/vibe/scoop-and-chill.jpg",
    modelImg: "/instagram/vibe/scoop-and-chill-2.jpg",
  },
  {
    id: "11",
    title: "The Cooler Kind of Bar",
    tag: "The bar",
    prodImg: "/instagram/vibe/cooler-kind-of-bar.jpg",
    modelImg: "/instagram/vibe/cooler-kind-of-bar-2.jpg",
  },
  {
    id: "12",
    title: "Build It Your Way",
    tag: "At the bar",
    prodImg: "/instagram/vibe/build-it.jpg",
    modelImg: "/instagram/vibe/build-it-2.jpg",
  },
  {
    id: "13",
    title: "Matcha Is Back",
    tag: "Drop day",
    prodImg: "/instagram/vibe/matcha-is-back.jpg",
    modelImg: "/instagram/vibe/matcha-is-back-2.jpg",
  },
  {
    id: "14",
    title: "Real Reactions",
    tag: "First-timers",
    prodImg: "/instagram/vibe/real-reactions.jpg",
    modelImg: "/instagram/vibe/real-reactions-2.jpg",
  },
  {
    id: "15",
    title: "The MIYO Crew",
    tag: "Team MIYO",
    prodImg: "/instagram/vibe/miyo-crew.jpg",
    modelImg: "/instagram/vibe/miyo-crew-2.jpg",
  },
];

// Split products into 3 chunks for the 3 columns
const COL_1_PRODUCTS = PRODUCTS.slice(0, 5);
const COL_2_PRODUCTS = PRODUCTS.slice(5, 10);
const COL_3_PRODUCTS = PRODUCTS.slice(10, 15);

// CSS Styles for the 3-column alternating scroll gallery
const styles = `
  .products-carousel {
    color: #ffffff;
    font-family: var(--font-sans), sans-serif;
    margin: 0;
    overflow: hidden;
    position: relative;
    z-index: 10;
  }

  .col-scroll {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 2vw;
    align-items: start;
    width: 90vw;
    max-width: 1400px;
    margin: 0 auto;
    box-sizing: border-box;
  }

  /* Phones keep the same three staggered columns, just smaller, so the wall is about a screen tall */
  @media (max-width: 768px) {
    .col-scroll {
      width: 94vw;
    }
  }

  .col-scroll__box {
    display: flex;
    flex-direction: column;
    overflow: visible;
  }

  .col-scroll__box--odd {
    /* Offset odd columns so they start lower for visual variety */
    margin-top: 8vh;
  }


  .col-scroll__list {
    display: flex;
    flex-direction: column;
    will-change: transform;
    gap: 2.5vw;
  }

  @media (max-width: 768px) {
    .col-scroll__list {
      gap: 2vw;
    }
  }

  .product-card {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    margin: 0;
    padding: 0;
    width: 100%;
    background: transparent;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
  }

  .col-scroll__img-wrapper {
    position: relative;
    aspect-ratio: 0.75;
    width: 100%;
    overflow: hidden;
    border: 1px solid rgba(255, 255, 255, 0.12);
    background: #0a0a0a;
    box-shadow: 0 4px 40px rgba(0, 0, 0, 0.6);
    display: flex;
    justify-content: center;
    align-items: center;
    border-radius: 12px;
  }
  
  .col-scroll__img-wrapper img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: opacity 0.5s ease-in-out;
    border-radius: 12px;
  }

  .product-img {
    z-index: 1;
    opacity: 1;
  }

  .model-img {
    z-index: 2;
    opacity: 0;
  }

  .product-card:hover .product-img,
  .product-card:active .product-img {
    opacity: 0;
  }

  .product-card:hover .model-img,
  .product-card:active .model-img {
    opacity: 1;
  }

  .product-card__info::before {
    content: "";
    position: absolute;
    inset: -4rem 0 -1.5rem;
    z-index: -1;
    background: linear-gradient(to top, rgba(0, 0, 0, 0.75), transparent);
  }

  .product-card__info {
    position: absolute;
    bottom: 1.5rem;
    left: 0;
    width: 100%;
    text-align: center;
    z-index: 3;
    padding: 0 1.25rem;
    box-sizing: border-box;
    transition: opacity 0.4s ease, transform 0.4s ease;
  }
  
  .product-card:hover .product-card__info,
  .product-card:active .product-card__info {
    opacity: 0;
    transform: translateY(10px);
  }

  .product-card__title {
    margin: 0 0 0.5rem;
    font-family: var(--font-display), sans-serif;
    font-weight: 400;
    text-transform: uppercase;
    letter-spacing: 0.02em;
    font-size: 1.9rem;
    line-height: 0.95;
    color: #ffffff;
    text-shadow: 0 2px 14px rgba(0, 0, 0, 0.9);
  }

  .product-card__price {
    display: inline-block;
    transform: rotate(-2deg);
    background: #B71815;
    color: #fff;
    padding: 0.25rem 0.55rem;
    font-weight: 800;
    font-stretch: 125%;
    font-size: 0.65rem;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    text-shadow: none;
  }

  .product-card__price-wrapper {
    font-size: 0.95rem;
    letter-spacing: 0.5px;
    color: #ffffff;
    text-shadow: 0 1px 5px rgba(0, 0, 0, 0.5);
  }

  .product-card__price--old {
    text-decoration: line-through;
    opacity: 0.5;
    margin-right: 0.5rem;
  }

  .product-card__btn {
    position: absolute;
    bottom: 1.5rem;
    left: 50%;
    transform: translateX(-50%) translateY(20px);
    z-index: 4;
    opacity: 0;
    background: #ffffff;
    border: 1px solid #ffffff;
    padding: 0.75rem 1.5rem;
    text-transform: uppercase;
    letter-spacing: 1.5px;
    font-size: 0.72rem;
    font-weight: 800;
    font-stretch: 125%;
    text-decoration: none;
    cursor: pointer;
    transition: all 0.4s ease;
    white-space: nowrap;
    color: #050505;
    border-radius: 4px;
  }

  .product-card:hover .product-card__btn,
  .product-card:active .product-card__btn {
    opacity: 1;
    transform: translateX(-50%) translateY(0);
  }

  .product-card__btn:hover {
    background: #B71815;
    border-color: #B71815;
    color: #ffffff;
  }

  @media (max-width: 768px) {
    .col-scroll__img-wrapper,
    .col-scroll__img-wrapper img {
      border-radius: 8px;
    }
    .product-card__info {
      bottom: 0.6rem;
      padding: 0 0.35rem;
    }
    .product-card__info::before {
      inset: -2.5rem 0 -0.6rem;
    }
    .product-card__title {
      font-size: 0.85rem;
      margin-bottom: 0.3rem;
    }
    .product-card__price {
      font-size: 0.45rem;
      letter-spacing: 0.1em;
      padding: 0.15rem 0.35rem;
    }
    /* Too narrow for the Instagram button; a tap still flips to the second photo */
    .product-card__btn {
      display: none;
    }
  }
`;

export default function ProductsCarousel() {
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!containerRef.current) return;

    // The columns drift in opposite directions as you scroll. On phones the columns are about a
    // screen tall, so they drift a fixed, gentler amount
    const mm = gsap.matchMedia();

    mm.add({ desktop: "(min-width: 769px)", phone: "(max-width: 768px)" }, (context) => {
      const phone = !!context.conditions?.phone;
      const ctx = gsap.context(() => {
        // Animate odd columns: they translate upward as the user scrolls down,
        // creating the classic alternating-direction masonry effect.
        const oddLists = gsap.utils.toArray<HTMLElement>(".col-scroll__box--odd .col-scroll__list");

        oddLists.forEach((list) => {
          gsap.to(list, {
            y: () => (phone ? -window.innerHeight * 0.06 : -Math.max(0, list.offsetHeight - window.innerHeight) * 0.3),
            ease: "none",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.5,
            },
          });
        });

        // Animate even columns: they translate downward slightly
        const evenLists = gsap.utils.toArray<HTMLElement>(".col-scroll__box:not(.col-scroll__box--odd) .col-scroll__list");

        evenLists.forEach((list) => {
          gsap.to(list, {
            y: () => (phone ? window.innerHeight * 0.03 : Math.max(0, list.offsetHeight - window.innerHeight) * 0.15),
            ease: "none",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.5,
            },
          });
        });
      }, containerRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: styles }} />
      <section id="vibe" className="products-carousel tile-grid pt-28 pb-20 md:pt-36 md:pb-28">
        <div className="max-w-7xl mx-auto px-6 md:px-10 mb-14 md:mb-20 grid md:grid-cols-12 gap-8 items-end">
          <div className="md:col-span-7">
            <StepLabel n={4}>Find the vibe</StepLabel>
            <h3 className="mt-6 font-display uppercase text-white text-6xl md:text-7xl lg:text-8xl xl:text-[8.5rem] leading-[0.86] tracking-wide">
              Grab a <span className="neon neon-pink">table.</span>
            </h3>
          </div>
          <div className="md:col-span-5 md:pb-3">
            <HandNote className="block text-miyo-yellow text-2xl md:text-3xl -rotate-2 mb-3">music up, phones out</HandNote>
            <p className="text-white/75 text-base md:text-lg leading-relaxed">
              <strong className="text-white font-bold">Raves, Friday nights and dessert runs with the crew.</strong>{" "}
              Straight from our Instagram, this is what a night at the cooler kind of a bar looks like.
            </p>
          </div>
        </div>

        <div ref={containerRef} className="col-scroll">
          {/* Column 1 (Odd - scrolls up) */}
          <div className="col-scroll__box col-scroll__box--odd">
            <div className="col-scroll__list">
              {COL_1_PRODUCTS.map((prod) => (
                <ProductCard key={prod.id} product={prod} />
              ))}
            </div>
          </div>

          {/* Column 2 (Even - scrolls down) */}
          <div className="col-scroll__box">
            <div className="col-scroll__list">
              {COL_2_PRODUCTS.map((prod) => (
                <ProductCard key={prod.id} product={prod} />
              ))}
            </div>
          </div>

          {/* Column 3 (Odd - scrolls up) */}
          <div className="col-scroll__box col-scroll__box--odd">
            <div className="col-scroll__list">
              {COL_3_PRODUCTS.map((prod) => (
                <ProductCard key={prod.id} product={prod} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

// Three columns across 90vw (capped at 1400px) on desktop and 94vw on phones
const CARD_SIZES = "(max-width: 768px) 31vw, min(30vw, 460px)";

function ProductCard({ product }: { product: Product }) {
  return (
    <figure className="product-card">
      <div className="col-scroll__img-wrapper">
        {/* Served resized and as WebP/AVIF, loaded as the card comes near */}
        <Image className="product-img" src={product.prodImg} alt={product.title} fill sizes={CARD_SIZES} />
        <Image className="model-img" src={product.modelImg} alt={`Variation of ${product.title}`} fill sizes={CARD_SIZES} />
        
        <div className="product-card__info">
          <h3 className="product-card__title">{product.title}</h3>
          <div className="product-card__price-wrapper">
            <span className="product-card__price">{product.tag}</span>
          </div>
        </div>

        <a className="product-card__btn" href={VISIT.instagram} target="_blank" rel="noopener noreferrer">
          See more on Instagram ↗
        </a>
      </div>
    </figure>
  );
}
