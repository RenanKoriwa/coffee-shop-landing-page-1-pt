import { useEffect, useRef } from "react";
import gsap from "gsap";
import Link from "next/link";

const links = [
  { href: "/", name: "Início" },
  { href: "/", name: "Explorar" },
  { href: "/", name: "Sobre" },
  { href: "/", name: "Cardápio" },
  { href: "/", name: "Contato" },
] as const;

const NavList = () => {
  const containerRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const letters = containerRef.current?.querySelectorAll(".letter");
    if (letters) {
      gsap.fromTo(
        letters,
        { y: "100%", opacity: 0 },
        {
          y: "0%",
          opacity: 1,
          duration: 1,
          ease: "power2.out",
          stagger: 0.04,
        }
      );
    }
  }, []);

  const getLetter = (name: string) => {
    return name.split("").map((letter, index) => (
      <span key={index} className="letter inline-block">
        {letter === " " ? "\u00A0" : letter}
      </span>
    ));
  };

  return (
    <ul ref={containerRef} className="flex flex-col gap-8 font-primary text-4xl font-semibold text-accent items-center uppercase">
      {links.map((link, index) => (
        <li key={index} className="overflow-hidden">
          <Link
            href={link.href}
            className="flex hover:text-white transition-all"
          >
            {getLetter(link.name)}
          </Link>
        </li>
      ))}
    </ul>
  );
};

export default NavList;
