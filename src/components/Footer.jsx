import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import logo from "../assets/img/logo.svg";
import facebook from "../assets/img/facebook.svg";
import linkedin from "../assets/img/linkedin.svg";

const Footer = () => {
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  return (
    <footer className="bg-[#0B131A] text-white w-full" data-aos="fade-up">
      <div className="container max-w-[1400px] mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between space-y-6 md:space-y-0 border-b border-gray-800">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <img src={logo} alt="IRONSOFT" className="w-28 md:w-32" />
        </div>

        {/* Menu */}
        <ul className="flex flex-wrap justify-center space-x-8 text-sm text-gray-300">
          <li className="hover:text-white transition-colors duration-300 cursor-pointer font-normal text-xl leading-[1.3] text-white">
            Services
          </li>
          <li className="hover:text-white transition-colors duration-300 cursor-pointer font-normal text-xl leading-[1.3] text-white">
            Our works
          </li>
          <li className="hover:text-white transition-colors duration-300 cursor-pointer font-normal text-xl leading-[1.3] text-white">
            About us
          </li>
          <li className="hover:text-white transition-colors duration-300 cursor-pointer font-normal text-xl leading-[1.3] text-white">
            Contact us
          </li>
        </ul>

        {/* Button */}
        <button className="bg-white  text-xs  leading-[1.7] tracking-[-0.02em] uppercase text-center text-[#0189be] hover:bg-gray-200 transition-all border w-[163px] h-[57px] px-5 py-3 rounded-[20px] border-solid border-black">
          GET STARTED
        </button>
      </div>

      {/* Pastki qism */}
      <div className="container max-w-[1400px] mx-auto px-6 py-4 flex flex-col md:flex-row items-center justify-between text-gray-400 text-xs space-y-4 md:space-y-0">
        <p>© IRONSOFT, ALL RIGHTS RESERVED</p>

        {/* Ijtimoiy tarmoqlar */}
        <div className="flex space-x-4">
          <a href="#" className="hover:opacity-80 transition-opacity">
            <img src={facebook} alt="Facebook"  />
          </a>
          <a href="#" className="hover:opacity-80 transition-opacity">
            <img src={linkedin} alt="LinkedIn" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
