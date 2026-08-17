"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ExploreItem from "./ExploreItem";

const Explore = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Entrance animation
    if (sectionRef.current) {
      gsap.fromTo(
        sectionRef.current,
        { y: 100, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        }
      );
    }

    // Parallax effect for the image
    if (imageRef.current) {
      gsap.fromTo(
        imageRef.current,
        { y: -30 },
        {
          y: 30,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    }
  }, []);

  return (
    <section ref={sectionRef} className="py-12 xl:py-0 xl:h-[90vh] xl:w-screen">
      <div className="container mx-auto xl:w-full xl:h-full flex xl:justify-center xl:items-center">
        {/* Three-column layout: Left | Center | Right */}
        <div className="w-full flex flex-col lg:flex-row gap-12 xl:gap-20">
          {/* Left Column - First 2 items, right-aligned on desktop */}
          <div className="flex-1 flex flex-col justify-around items-end text-center xl:text-left gap-12 xl:gap-0 max-w-[400px] mx-auto xl:max-w-none xl:mx-0">
            {/* Item 1: Rich Espresso Blends */}
            <ExploreItem
              itemCSS="xl:text-right xl:items-end" // Right-align on desktop
              icon="coffee-1.svg"
              text={{
                title: "Blends Ricos de Espresso",
                description:
                  "Entregue-se aos sabores profundos e robustos dos nossos blends de espresso preparados por especialistas. Perfeito para dar aquela energia rápida ou para curtir uma tarde tranquila.",
              }}
            />
            {/* Item 2: Classic Drip Coffee */}
            <ExploreItem
              itemCSS="xl:text-right xl:items-end"
              icon="coffee-2.svg"
              text={{
                title: "Clássico Café Coado",
                description:
                  "Aproveite o sabor reconfortante do nosso clássico café coado, preparado com perfeição. Uma escolha atemporal para os apaixonados por café que valorizam a simplicidade.",
              }}
            />
          </div>
          
          {/* Center Column - Coffee cup image with parallax effect (desktop only) */}
          <div className="hidden xl:flex justify-center">
            <div ref={imageRef} className="relative w-[322px] h-[580px]">
              <Image
                src="/assets/explore/cup.png"
                fill
                alt=""
                className="object-cover"
                quality={100}
                priority // Priority loading for above-the-fold image
              />
            </div>
          </div>
          {/* Right Column - Last 2 items, left-aligned on desktop */}
          <div className="flex-1  flex flex-col justify-around text-center xl:text-left gap-12 xl:gap-0 max-w-[400px] mx-auto xl:max-w-none xl:mx-0">
            {/* Item 3: Smooth Cold Brews */}
            <ExploreItem
              itemCSS="xl:text-left items-start" // Left-align on desktop
              icon="coffee-3.svg"
              text={{
                title: "Cold Brews Suaves",
                description:
                  "Refresque-se com as nossas opções suaves e revigorantes de cold brew. Ideal para aqueles dias quentes quando você precisa de um up refrescante com cafeína.",
              }}
            />
            {/* Item 4: Flavorful Latte Varieties */}
            <ExploreItem
              itemCSS="xl:text-left items-start"
              icon="coffee-4.svg"
              text={{
                title: "Variedade de Lattes Saborosos",
                description:
                  "Experimente os sabores ricos e cremosos da nossa seleção diversificada de lattes. Da baunilha ao caramelo, temos um latte que combina com todos os gostos.",
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Explore;
