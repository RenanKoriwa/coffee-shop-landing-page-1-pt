"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Separator from "../Separator";
import MenuItem from "./MenuItem";

const menuItems = [
  { imgSrc: "/assets/menu/coffee-1.png", name: "Espresso", description: "Dose rica e encorpada de café", price: 3.3 },
  { imgSrc: "/assets/menu/coffee-2.png", name: "Cappuccino", description: "Espresso com leite vaporizado e espuma", price: 4.5 },
  { imgSrc: "/assets/menu/coffee-3.png", name: "Latte", description: "Espresso com leite vaporizado", price: 4.2 },
  { imgSrc: "/assets/menu/coffee-4.png", name: "Americano", description: "Espresso com água quente", price: 3.5 },
  { imgSrc: "/assets/menu/coffee-5.png", name: "Mocha", description: "Espresso com chocolate e leite vaporizado", price: 5.4 },
  { imgSrc: "/assets/menu/coffee-1.png", name: "Macchiato", description: "Espresso com um toque de espuma", price: 3.75 },
  { imgSrc: "/assets/menu/coffee-2.png", name: "Flat White", description: "Espresso com microespuma de leite", price: 4.25 },
  { imgSrc: "/assets/menu/coffee-3.png", name: "Café Gelado", description: "Café gelado com cubos de gelo", price: 3.75 },
  { imgSrc: "/assets/menu/coffee-4.png", name: "Affogato", description: "Dose de espresso sobre sorvete de baunilha", price: 5.5 },
  { imgSrc: "/assets/menu/coffee-5.png", name: "Café Irlandês", description: "Café com uísque irlandês e creme", price: 6.5 },
] as const;

const Menu = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const itemsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    if (sectionRef.current) {
      gsap.fromTo(
        sectionRef.current,
        { y: 50, opacity: 0 },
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
  }, []);

  return (
    <section ref={sectionRef} className="pt-12 pb-16 xl:pt-16 xl:pb-36">
      <div className="container mx-auto">
        <div className="flex flex-col gap-4 mb-12 xl:mb-24">
          <h2 className="h2 text-center">Nosso Cardápio</h2>
          <div className="mb-4">
            <Separator bg="accent" />
          </div>
          <p className="text-center max-w-[620px] mx-auto">
            Explore a nossa seleção cuidadosamente elaborada de cafés, onde cada bebida é preparada com maestria para despertar seus sentidos.
          </p>
        </div>
        
        <div className="flex flex-col items-center gap-12 xl:gap-24">
          <div ref={itemsRef} className="w-full grid grid-cols-1 xl:grid-cols-2 gap-y-8 gap-x-16 place-content-center">
            {menuItems.map((item, index) => (
              <MenuItem
                key={index}
                name={item.name}
                description={item.description}
                price={item.price}
                imgSrc={item.imgSrc}
              />
            ))}
          </div>
          <button className="btn">Ver cardápio completo</button>
        </div>
      </div>
    </section>
  );
};

export default Menu;
