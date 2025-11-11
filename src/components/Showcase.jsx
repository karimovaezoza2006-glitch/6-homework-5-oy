import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import lg1 from "../assets/img/showcase1.png";
import lg2 from "../assets/img/showcase2.png";
import lg3 from "../assets/img/showcase3.png";
import iconDev from "../assets/img/icon-dev.svg";
import iconSeo from "../assets/img/icon-seo.svg";
import iconPpc from "../assets/img/icon-ppc.svg";
import logo1 from "../assets/img/logo1.svg";
import trust1 from "../assets/img/trust1.svg";
import trust2 from "../assets/img/trust2.svg";
import trust3 from "../assets/img/trust3.svg";
import trust4 from "../assets/img/trust4.svg";

export default function Showcase() {
  useEffect(() => {
    AOS.init({ duration: 700, easing: "ease-out-cubic", once: true });
  }, []);

  return (
    <section className="w-full bg-[#0c151c] text-slate-100 py-12">
      <div className="container mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start py-5">
        <div className="lg:col-span-4 flex flex-col gap-6" data-aos="fade-right">
          <div className="flex items-center gap-4">
            <img src={logo1} alt="brand" className="w-[136px] h-[134px]" />
            <h2 className="text-3xl lg:text-4xl font-semibold leading-tight">
              Your Website
              <br />
              <span className="text-2xl lg:text-3xl text-sky-400">good enough?</span>
            </h2>
          </div>

          <div>
            <button className="inline-flex items-center gap-3 bg-white text-slate-900 px-6 py-3 rounded-xl shadow-md hover:scale-[1.02] transition-transform">
              <span>Check this now!</span>
              <span className="w-8 h-8 rounded-full bg-sky-500 inline-flex items-center justify-center text-white">↗</span>
            </button>
          </div>

          <div className="mt-6">
            <h4 className="text-xs text-slate-400 tracking-wider mb-3">THEY TRUST US</h4>
            <div className="flex flex-wrap gap-4 items-center opacity-70">
              <img src={trust1} alt="trust1" className="w-20 h-8 object-contain" />
              <img src={trust2} alt="trust2" className="w-16 h-8 object-contain" />
              <img src={trust3} alt="trust3" className="w-24 h-8 object-contain" />
              <img src={trust4} alt="trust4" className="w-24 h-8 object-contain" />
            </div>
          </div>
        </div>

        <div className="lg:col-span-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <figure className="relative overflow-hidden rounded-sm border border-slate-800" data-aos="zoom-in">
              <img src={lg1} alt="showcase 1" className="w-full h-[360px] object-cover " />
            </figure>

            <figure className="relative overflow-hidden rounded-sm border border-slate-800" data-aos="zoom-in" data-aos-delay="80">
              <img src={lg2} alt="showcase 2" className="w-full h-[360px] object-cover " />
            </figure>

            <figure className="relative overflow-hidden rounded-sm border border-slate-800" data-aos="zoom-in" data-aos-delay="160">
              <img src={lg3} alt="showcase 3" className="w-full h-[360px] object-cover " />
            </figure>
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-slate-800 pt-4">
            <div data-aos="fade-up" className="flex items-center gap-4 py-4 px-2">
              <div className="w-10 h-10 flex items-center justify-center rounded border border-slate-700 bg-slate-900/50">
                <img src={iconDev} alt="dev" className="w-6 h-6" />
              </div>
              <div className="text-sm">
                <div className="font-medium">Web Development</div>
              </div>
            </div>

            <div data-aos="fade-up" data-aos-delay="80" className="flex items-center gap-4 py-4 px-2">
              <div className="w-10 h-10 flex items-center justify-center rounded border border-slate-700 bg-slate-900/50">
                <img src={iconSeo} alt="seo" className="w-6 h-6" />
              </div>
              <div className="text-sm">
                <div className="font-medium">SEOptimisation</div>
              </div>
            </div>

            <div data-aos="fade-up" data-aos-delay="160" className="flex items-center gap-4 py-4 px-2">
              <div className="w-10 h-10 flex items-center justify-center rounded border border-slate-700 bg-slate-900/50">
                <img src={iconPpc} alt="ppc" className="w-6 h-6" />
              </div>
              <div className="text-sm">
                <div className="font-medium">PPC and SMM</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
