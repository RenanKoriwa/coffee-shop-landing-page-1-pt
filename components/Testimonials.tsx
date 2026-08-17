"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation, Autoplay } from "swiper/modules";
import { IoMdQuote } from "react-icons/io";

const testimonials = [
  { message: "O café daqui é simplesmente sensacional! Os baristas mandam muito bem e o clima é perfeito tanto pra trabalhar quanto pra relaxar.", name: "Alice Johnson", profession: "Designer Gráfico" },
  { message: "Adoro vir nessa cafeteria. Os doces e pães estão sempre fresquinhos, e o pessoal é super gente boa. É meu ponto de encontro oficial pras reuniões.", name: "Michael Lee", profession: "Redator Freelancer" },
  { message: "Um achado! O ambiente é super aconchegante e o cardápio tem opções muito boas. O chai latte é imperdível!", name: "Samantha Green", profession: "Especialista em Marketing" },
];

const Testimonials = () => {
  const sectionRef = useRef<HTMLElement>(null);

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
    <section ref={sectionRef} className="h-[60vh] xl:h-[70vh]">
      <div className="container mx-auto h-full flex items-center">
        <Swiper
          navigation={true}
          modules={[Navigation, Autoplay]}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          className="h-[400px]"
        >
          {testimonials.map((person, index) => (
            <SwiperSlide key={index} className="w-full h-full">
              <div className="flex justify-center h-full xl:pt-14">
                <div className="max-w-[60%] text-primary">
                  <IoMdQuote className="text-6xl text-primary mb-12 mx-auto" />
                  <p className="text-2xl font-secondary text-center mb-8">
                    {person.message}
                  </p>
                  <div className="text-center">
                    <p className="text-xl font-bold mb-1">{person.name}</p>
                    <p className="text-secondary">{person.profession}</p>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default Testimonials;
