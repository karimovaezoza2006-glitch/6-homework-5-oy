import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import AOS from "aos";
import "aos/dist/aos.css";

import ikea from "../assets/img/blog1.png";
import ai from "../assets/img/blog2.png";
import car from "../assets/img/blog3.png";

const Blog = () => {
  React.useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const blogs = [
    {
      id: 1,
      img: ikea,
      title: "IKEA.com — the problems with static content",
      text: "Gustaf Nilsson Kotte in Flat Pack Tech",
      desc: "In my previous blog post, I wrote about the history of IKEA.com going from a monolithic e-commerce platform…",
      date: "12.08.23",
    },
    {
      id: 2,
      img: ai,
      title: "AI.com — the problems with static content",
      text: "Gustaf Nilsson Kotte in Flat Pack Tech",
      desc: "In my previous blog post, I wrote about the history of IKEA.com going from a monolithic e-commerce platform…",
      date: "12.08.23",
    },
    {
      id: 3,
      img: car,
      title: "Cars.com — the problems with static content",
      text: "Gustaf Nilsson Kotte in Flat Pack Tech",
      desc: "In my previous blog post, I wrote about the history of IKEA.com going from a monolithic e-commerce platform…",
      date: "12.08.23",
    },
    {
      id: 4,
      img: ai,
      title: "AI.com — innovation and challenges",
      text: "Gustaf Nilsson Kotte in Flat Pack Tech",
      desc: "Exploring modern AI tools for responsive design and e-commerce systems.",
      date: "12.08.23",
    },
  ];

  return (
    <section className="py-16 bg-white  rounded-[120px_120px_0_0]" id="blog">
      <div className="container mx-auto px-6">
        <h2
          className="text-3xl font-bold text-center mb-10 text-gray-900"
          data-aos="fade-down"
        >
          Blog
        </h2>

        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 3500, disableOnInteraction: false }}
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          data-aos="fade-up"
        >
          {blogs.map((item) => (
            <SwiperSlide key={item.id}>
              <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-56 object-cover"
                />
                <div className="p-5">
                  <h3 className="font-normal text-2xl leading-[1.16667] text-[#0c151c] py-4">
                    {item.title}
                  </h3>
                  <p className="font-bold text-xs leading-[1.7] tracking-[-0.02em] uppercase text-[#8baab7] py-2">{item.text}</p>
                  <p className="text-gray-600 text-sm mb-4">{item.desc}</p>
                  <span className="text-sm text-gray-500">{item.date}</span>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default Blog;
