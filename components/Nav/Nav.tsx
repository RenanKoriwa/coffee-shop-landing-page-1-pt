import { useEffect, useRef } from "react";
import gsap from "gsap";
import NavList from "./NavList";

const Nav = ({ navActive }: { navActive: boolean }) => {
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (navActive) {
      gsap.to(navRef.current, {
        height: "85vh",
        duration: 1,
        ease: "power2.out",
      });
    } else {
      gsap.to(navRef.current, {
        height: 0,
        duration: 1,
        ease: "power2.out",
      });
    }
  }, [navActive]);

  return (
    <nav
      ref={navRef}
      className="bg-primary overflow-hidden absolute z-[50] -top-full w-full h-0"
    >
      <div className="container mx-auto h-full flex items-center justify-center">
        <NavList />
      </div>
    </nav>
  );
};

export default Nav;
