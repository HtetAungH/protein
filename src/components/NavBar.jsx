import React from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const NavBar = () => {
  useGSAP(() => {
    gsap.from("nav", {
      y: -100,
      opacity: 0,
      duration: 1,
      ease: "power4.out",
      delay: 0.5,
    });
  });

  return (
    <nav className="fixed top-5 left-1/2 -translate-x-1/2 z-50 w-[90%] md:w-auto">
      <div className="flex items-center justify-between gap-10 px-6 py-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 shadow-lg shadow-black/5">
        {/* Logo */}
        <img
          src="/images/nav-logo.svg"
          alt="nav-logo"
          className="w-16 md:w-20 hover:scale-105 transition-transform duration-300"
        />

        {/* Added Navigation Links for better UI utility */}
        <div className="hidden md:flex items-center gap-8 text-black font-medium text-sm tracking-wide">
          {["Flavors", "Benefits", "Chug Club"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="relative group overflow-hidden"
            >
              <span className="group-hover:-translate-y-full block transition-transform duration-300">
                {item}
              </span>
              <span className="absolute top-0 left-0 translate-y-full group-hover:translate-y-0 block transition-transform duration-300 text-yellow-300">
                {item}
              </span>
            </a>
          ))}
        </div>

        {/* CTA Button */}
        <button className="bg-white text-black px-5 py-2 rounded-full font-bold text-xs md:text-sm hover:bg-yellow-300 transition-colors duration-300 uppercase tracking-wider">
          Shop Now
        </button>
      </div>
    </nav>
  );
};

export default NavBar;
