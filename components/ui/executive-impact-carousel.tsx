"use client";

import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface Product {
  id: string;
  title: string;
  price: string;
  oldPrice?: string;
  prodImg: string;
  modelImg: string;
}

const PRODUCTS: Product[] = [
  {
    id: "1",
    title: "Midnight Chocolate Madness",
    price: "$12.00",
    prodImg: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=800&q=80",
    modelImg: "https://images.unsplash.com/photo-1550617931-e17a7b70dce2?w=800&q=80",
  },
  {
    id: "2",
    title: "Berry Blast Sundae",
    price: "$14.00",
    prodImg: "https://images.unsplash.com/photo-1472555694391-399616d2b38e?w=800&q=80",
    modelImg: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=800&q=80",
  },
  {
    id: "3",
    title: "Caramel Crunch Overload",
    price: "$15.00",
    prodImg: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=800&q=80",
    modelImg: "https://images.unsplash.com/photo-1515037893149-de7f840978e2?w=800&q=80",
  },
  {
    id: "4",
    title: "Matcha Symphony",
    price: "$16.00",
    prodImg: "https://images.unsplash.com/photo-1579954115563-e72bf1a814bd?w=800&q=80",
    modelImg: "https://images.unsplash.com/photo-1505252870183-eceeafad76e0?w=800&q=80",
  },
  {
    id: "5",
    title: "Tropical Coconut Oasis",
    price: "$13.00",
    prodImg: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=800&q=80",
    modelImg: "https://images.unsplash.com/photo-1495147466023-ac5c588e2e94?w=800&q=80",
  },
  {
    id: "6",
    title: "Pistachio Dream",
    price: "$15.00",
    prodImg: "https://images.unsplash.com/photo-1464305795204-6f5bbfc7fb81?w=800&q=80",
    modelImg: "https://images.unsplash.com/photo-1514849302-984523450e18?w=800&q=80",
  },
  {
    id: "7",
    title: "Strawberry Velvet",
    price: "$14.00",
    prodImg: "https://images.unsplash.com/photo-1472555694391-399616d2b38e?w=800&q=80",
    modelImg: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=800&q=80",
  },
  {
    id: "8",
    title: "Espresso Infusion",
    price: "$12.00",
    prodImg: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=800&q=80",
    modelImg: "https://images.unsplash.com/photo-1550617931-e17a7b70dce2?w=800&q=80",
  },
  {
    id: "9",
    title: "Vanilla Bean Classic",
    price: "$10.00",
    prodImg: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=800&q=80",
    modelImg: "https://images.unsplash.com/photo-1515037893149-de7f840978e2?w=800&q=80",
  },
  {
    id: "10",
    title: "Dark Chocolate Lava",
    price: "$16.00",
    prodImg: "https://images.unsplash.com/photo-1579954115563-e72bf1a814bd?w=800&q=80",
    modelImg: "https://images.unsplash.com/photo-1505252870183-eceeafad76e0?w=800&q=80",
  },
  {
    id: "11",
    title: "Mango Tajin Float",
    price: "$13.00",
    prodImg: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=800&q=80",
    modelImg: "https://images.unsplash.com/photo-1495147466023-ac5c588e2e94?w=800&q=80",
  },
  {
    id: "12",
    title: "Toffee Peanut Crunch",
    price: "$15.00",
    prodImg: "https://images.unsplash.com/photo-1464305795204-6f5bbfc7fb81?w=800&q=80",
    modelImg: "https://images.unsplash.com/photo-1514849302-984523450e18?w=800&q=80",
  },
  {
    id: "13",
    title: "Raspberry Rose",
    price: "$14.00",
    prodImg: "https://images.unsplash.com/photo-1472555694391-399616d2b38e?w=800&q=80",
    modelImg: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=800&q=80",
  },
  {
    id: "14",
    title: "Hazelnut Praline",
    price: "$16.00",
    prodImg: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=800&q=80",
    modelImg: "https://images.unsplash.com/photo-1550617931-e17a7b70dce2?w=800&q=80",
  },
  {
    id: "15",
    title: "Cotton Candy Swirl",
    price: "$12.00",
    prodImg: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=800&q=80",
    modelImg: "https://images.unsplash.com/photo-1515037893149-de7f840978e2?w=800&q=80",
  }
];

// Split products into 3 chunks for the 3 columns
const COL_1_PRODUCTS = PRODUCTS.slice(0, 5);
const COL_2_PRODUCTS = PRODUCTS.slice(5, 10);
const COL_3_PRODUCTS = PRODUCTS.slice(10, 15);

// CSS Styles for the 3-column alternating scroll gallery
const styles = `
  .products-carousel {
    background-color: #050505;
    color: #ffffff;
    font-family: var(--font-inter), sans-serif;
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

  @media (max-width: 768px) {
    .col-scroll {
      display: flex;
      flex-direction: column;
      width: 100%;
      padding: 0 1rem;
      gap: 3rem;
      align-items: center;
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

  @media (max-width: 768px) {
    .col-scroll__box--odd {
      margin-top: 0;
    }
    .col-scroll__box {
      width: 100%;
      align-items: center;
    }
  }

  .col-scroll__list {
    display: flex;
    flex-direction: column;
    will-change: transform;
    gap: 2.5vw;
  }

  @media (max-width: 768px) {
    .col-scroll__list {
      gap: 2rem;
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

  @media (max-width: 768px) {
    .product-card {
      width: 90vw;
    }
  }

  .col-scroll__img-wrapper {
    position: relative;
    aspect-ratio: 0.75;
    width: 100%;
    overflow: hidden;
    border: 1px solid rgba(255, 255, 255, 0.08);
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
    margin: 0 0 0.35rem;
    font-weight: 600;
    font-size: 1.1rem;
    line-height: 1.3;
    color: #ffffff;
    text-shadow: 0 2px 10px rgba(0, 0, 0, 0.9);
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
    background: rgba(255, 255, 255, 0.95);
    border: 1px solid #ffffff;
    padding: 0.75rem 1.5rem;
    text-transform: uppercase;
    letter-spacing: 2px;
    font-size: 0.75rem;
    font-weight: 600;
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
    background: #050505;
    color: #ffffff;
  }

  @media (max-width: 768px) {
    .product-card__title {
      font-size: 1rem;
    }
    .product-card__price-wrapper {
      font-size: 0.9rem;
    }
    .product-card__btn {
      padding: 0.6rem 1.2rem;
      font-size: 0.7rem;
    }
  }
`;

export default function ProductsCarousel() {
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!containerRef.current) return;

    // Only apply scroll animation on desktop
    const mm = gsap.matchMedia();

    mm.add("(min-width: 769px)", () => {
      const ctx = gsap.context(() => {
        // Animate odd columns: they translate upward as the user scrolls down,
        // creating the classic alternating-direction masonry effect.
        const oddLists = gsap.utils.toArray<HTMLElement>(".col-scroll__box--odd .col-scroll__list");

        oddLists.forEach((list) => {
          gsap.to(list, {
            y: () => -(list.offsetHeight - window.innerHeight) * 0.3,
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
            y: () => (list.offsetHeight - window.innerHeight) * 0.15,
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
      <section className="products-carousel py-16">
        <div className="max-w-7xl mx-auto px-6 mb-12 text-center md:text-left">
          <h3 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-4">
            Inspiration Gallery
          </h3>
          <p className="text-white/60 text-lg md:text-xl font-light max-w-2xl">
            A limitless collection of freestyle combinations built by creators just like you. Discover your next favorite craving.
          </p>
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

function ProductCard({ product }: { product: Product }) {
  return (
    <figure className="product-card">
      <div className="col-scroll__img-wrapper">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="product-img" src={product.prodImg} alt={product.title} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="model-img" src={product.modelImg} alt={`Variation of ${product.title}`} />
        
        <div className="product-card__info">
          <h3 className="product-card__title">{product.title}</h3>
          <div className="product-card__price-wrapper">
            {product.oldPrice && (
              <span className="product-card__price--old">{product.oldPrice}</span>
            )}
            <span className="product-card__price">{product.price}</span>
          </div>
        </div>

        <button className="product-card__btn">Replicate This +</button>
      </div>
    </figure>
  );
}
