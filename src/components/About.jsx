import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import userIcon from "../assets/img/user.svg";
import emailIcon from "../assets/img/email.svg";
import phoneIcon from "../assets/img/phone.svg";
import messageIcon from "../assets/img/message.svg";
import arrowIcon from "../assets/img/arrow.svg";

const ContactForm = () => {
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  return (
    <section
      className="bg-[#0B131A] text-white py-20 px-6 flex justify-center items-center"
      data-aos="fade-up"
    >
      <div className="w-full max-w-2xl">
        {/* Sarlavha */}
        <h2 className="text-4xl md:text-5xl font-bold mb-10 leading-tight text-center">
          <span className="text-[#00AEEF]">Tell us</span> about your
          <br /> amazing project
        </h2>

        {/* Forma */}
        <form className="space-y-6">
          {/* Name */}
          <div className="relative border-b border-gray-700">
            <input
              type="text"
              placeholder="NAME"
              className="bg-transparent w-full py-3 text-sm tracking-wider placeholder-gray-400 focus:outline-none"
            />
            <img
              src={userIcon}
              alt="user"
              className="absolute right-2 top-3 w-4 h-4 opacity-70"
            />
          </div>

          {/* Email va Phone */}
          <div className="flex flex-col md:flex-row gap-6">
            <div className="relative flex-1 border-b border-gray-700">
              <input
                type="email"
                placeholder="EMAIL"
                className="bg-transparent w-full py-3 text-sm tracking-wider placeholder-gray-400 focus:outline-none"
              />
              <img
                src={emailIcon}
                alt="email"
                className="absolute right-2 top-3 w-4 h-4 opacity-70"
              />
            </div>
            <div className="relative flex-1 border-b border-gray-700">
              <input
                type="tel"
                placeholder="PHONE"
                className="bg-transparent w-full py-3 text-sm tracking-wider placeholder-gray-400 focus:outline-none"
              />
              <img
                src={phoneIcon}
                alt="phone"
                className="absolute right-2 top-3 w-4 h-4 opacity-70"
              />
            </div>
          </div>

          {/* Message */}
          <div className="relative border-b border-gray-700">
            <textarea
              placeholder="MESSAGE"
              className="bg-transparent w-full py-3 text-sm tracking-wider placeholder-gray-400 focus:outline-none resize-none h-20"
            ></textarea>
            <img
              src={messageIcon}
              alt="message"
              className="absolute right-2 top-3 w-4 h-4 opacity-70"
            />
          </div>

          {/* Privacy va attach */}
          <div className="flex items-center justify-between text-xs text-gray-400">
            <label className="flex items-center space-x-2">
              <input type="checkbox" className="accent-[#00AEEF]" />
              <span>
                I agree to the{" "}
                <a href="#" className="underline text-[#00AEEF]">
                  Privacy Policy
                </a>
              </span>
            </label>
            <a href="#" className="text-[#00AEEF] hover:underline">
              ATTACH FILES
            </a>
          </div>

          {/* Submit tugma */}
          <div className="pt-6">
            <button
              type="submit"
              className="bg-[#00AEEF] hover:bg-[#0095d4] transition-all text-white font-semibold w-full md:w-auto px-8 py-4 rounded-lg flex items-center justify-center space-x-2 mx-auto"
            >
              <span>Get a free consultation</span>
              <img src={arrowIcon} alt="arrow" className="w-4 h-4" />
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default ContactForm;
