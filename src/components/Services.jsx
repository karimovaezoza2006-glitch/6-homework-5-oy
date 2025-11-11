import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";


import product from "../assets/img/product.png";
import code from "../assets/img/code.svg";

const Services = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <section className="py-16 bg-white" id="services">
      <div className="max-w-7xl mx-auto px-6">
        <h2
          className="text-4xl font-bold text-center text-gray-900 mb-3"
          data-aos="fade-down"
        >
          Our services
        </h2>
        <p
          className="text-center text-gray-600 mb-12"
          data-aos="fade-up"
        >
          Partners in every phase of the product lifecycle
        </p>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* CHAP TOMON */}
          <div className="space-y-6" data-aos="fade-right">
            {/* WEB DEVELOPMENT */}
            <div className="bg-blue-50 p-6 rounded-2xl flex items-center justify-between shadow hover:shadow-md transition">
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  WEB DEVELOPMENT
                </h3>
                <p className="text-gray-600 text-sm max-w-md">
                  The visualized product concept is being implemented and executed.
                  We will choose the technology that matches the requirements and is
                  sustainable to ensure future development potential.
                </p>
              </div>
             
            </div>

            {/* SEO OPTIMISATION */}
            <div className="bg-gray-50 p-6 rounded-2xl flex items-center justify-between shadow hover:shadow-md transition">
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  SEO OPTIMISATION
                </h3>
                <p className="text-gray-600 text-sm max-w-md">
                  The work on a digital project continues after deployment. We can
                  observe how real users interact with the product and identify
                  opportunities for optimization and performance improvement.
                </p>
              </div>
             
            </div>

            {/* PCC, SMM */}
            <div className="bg-gray-50 p-6 rounded-2xl flex items-center justify-between shadow hover:shadow-md transition">
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  PCC, SMM
                </h3>
                <p className="text-gray-600 text-sm max-w-md">
                  Our Paid Media efforts engage audiences when they are most receptive,
                  resulting in high-quality traffic and increased leads and revenue.
                  We help you target ads on Google, Facebook, and Instagram.
                </p>
              </div>
              
            </div>
          </div>

          {/* O‘NG TOMON */}
          <div
            className="space-y-6 bg-gray-50 p-8 rounded-3xl shadow-md"
            data-aos="fade-left"
          >
            {/* Product Design */}
            <div>
              <div className="flex items-center gap-4 mb-4">
                <img src={product} alt="Product Design" className="w-12 h-12" />
                <h3 className="text-xl font-bold text-gray-900">
                  Product Design
                </h3>
              </div>
              <p className="text-gray-600 text-sm mb-5">
                Product design is where we bring the idea to life with a functional
                and aesthetic touch. We use creative and technical skills to craft
                digital products that convert visitors into loyal users.
              </p>

              <div className="grid sm:grid-cols-2 gap-3 text-sm">
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">
                    USER EXPERIENCE DESIGN
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full">
                      USER FLOWS
                    </span>
                    <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full">
                      WIREFRAMING
                    </span>
                    <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full">
                      PROTOTYPING
                    </span>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">
                    USER INTERFACE DESIGN
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full">
                      RESPONSIVE DESIGN
                    </span>
                    <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full">
                      MICRO INTERACTIONS
                    </span>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">BRANDING</h4>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full">
                      STYLE GUIDE
                    </span>
                    <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full">
                      ANIMATIONS
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <hr className="my-6 border-gray-300" />

            {/* Web Development */}
            <div>
              <div className="flex items-center gap-4 mb-4">
                <img src={code} alt="Web Development" className="w-12 h-12" />
                <h3 className="text-xl font-bold text-gray-900">
                  Web Development
                </h3>
              </div>
              <p className="text-gray-600 text-sm mb-5">
                The goal of front-end development is to create an intuitive and
                enjoyable user experience. We ensure accurate layout alignment and
                responsive presentation on every device.
              </p>

              <div className="grid sm:grid-cols-2 gap-3 text-sm">
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">
                    FRONT-END DEVELOPMENT
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full">
                      REACT.JS
                    </span>
                    <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full">
                      NEXT.JS
                    </span>
                    <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full">
                      HTML/CSS/JS
                    </span>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">
                    BACK-END DEVELOPMENT
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full">
                      NODE.JS
                    </span>
                    <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full">
                      PHP
                    </span>
                    <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full">
                      API INTEGRATION
                    </span>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">
                    QUALITY ASSURANCE
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full">
                      MANUAL TESTS
                    </span>
                    <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full">
                      UNIT TESTS
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
