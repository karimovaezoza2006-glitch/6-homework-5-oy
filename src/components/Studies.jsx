import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import project1 from "../assets/img/project1.png";
import project2 from "../assets/img/project2.png";
import project3 from "../assets/img/project1.png";
import project4 from "../assets/img/project2.png";

const CaseStudies = () => {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  const projects = [
    {
      id: 1,
      image: project1,
      title: "Modern look for the software development company",
      tags: ["WORDPRESS", "PWA"],
    },
    {
      id: 2,
      image: project2,
      title: "Corporate website for an assemble modular houses enterprise",
      tags: ["BUILDING STYLE GUIDE", "REACT"],
    },
    {
      id: 3,
      image: project3,
      title: "Corporate website for houses enterprise",
      tags: ["WORDPRESS", "PWA"],
    },
    {
      id: 4,
      image: project4,
      title: "Another creative project design",
      tags: ["REACT", "UI/UX"],
    },
  ];

  return (
    <section className="bg-[#06172A] text-white py-16">
      <div className="text-center mb-10" data-aos="fade-up">
        <p className="text-sm uppercase text-gray-400 tracking-wide">Our Projects</p>
        <h2 className="text-4xl font-bold mt-2">Case Studies</h2>
        <p className="text-gray-400 max-w-xl mx-auto mt-2">
          When it comes to creating a high quality website and adjusting the marketing strategy,
          experience matters a lot. Explore our portfolio to view some of the projects we’ve successfully completed!
        </p>
      </div>

      {/* 4 ta kartani grid orqali joylashtiramiz */}
      <div
        className="container mx-auto grid gap-8 sm:grid-cols-2 lg:grid-cols-4"
        data-aos="fade-up"
      >
        {projects.map((p) => (
          <div
            key={p.id}
            className="bg-[#0A223A] p-6 rounded-xl shadow-lg text-center hover:scale-105 transition-transform"
          >
            <img
              src={p.image}
              alt={p.title}
              className="rounded-lg w-full mb-4 object-cover"
            />
            <div className="flex justify-center gap-2 mb-2 flex-wrap">
              {p.tags.map((tag, index) => (
                <span
                  key={index}
                  className="text-xs bg-gray-800 px-3 py-1 rounded-full uppercase text-gray-300"
                >
                  {tag}
                </span>
              ))}
            </div>
            <h3 className="text-lg font-semibold">{p.title}</h3>
          </div>
        ))}
      </div>

      <div className="flex justify-center mt-10" data-aos="zoom-in">
        <button className="bg-sky-500 hover:bg-sky-600 text-white px-6 py-2 rounded-full">
          See more →
        </button>
      </div>
    </section>
  );
};

export default CaseStudies;
