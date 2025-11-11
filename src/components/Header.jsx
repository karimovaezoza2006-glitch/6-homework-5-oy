import React from "react";

const Header = () => {
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-[#0b1016] border-t border-sky-500 shadow-sm ">
      <div className="container mx-auto px-8 py-3 flex items-center justify-between">
        {/* LOGO */}
        <div className="flex items-center gap-1 text-white font-semibold text-[22px] tracking-wide select-none">
          <span className="text-white">IRON</span>
          <span className="text-sky-400">SOFT</span>
        </div>

        {/* NAVIGATION */}
        <nav className="hidden md:flex items-center text-sm text-gray-300 font-medium gap-5">
          <a
            href="#services"
            className="no-underline font-normal text-xl leading-[1.3] text-white hover:text-sky-400 transition"
          >
            Services
          </a>
          <a
            href="#works"
            className="no-underline font-normal text-xl leading-[1.3] text-white hover:text-sky-400 transition"
          >
            Our works
          </a>
          <a
            href="#about"
            className="no-underline font-normal text-xl leading-[1.3] text-white hover:text-sky-400 transition"
          >
            About us
          </a>
          <a
            href="#contact"
            className="no-underline font-normal text-xl leading-[1.3] text-white hover:text-sky-400 transition"
          >
            Contact us
          </a>
        </nav>

        {/* BUTTON */}
        <button className="bg-[#018abe] from-sky-500 to-cyan-600 text-white text-[12px] font-semibold px-6 py-2 rounded-full shadow-md hover:brightness-110 transition-all duration-200">
          GET STARTED
        </button>
      </div>
    </header>
  );
};

export default Header;
