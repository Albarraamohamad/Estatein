import React, { useRef } from "react";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";
// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";

export default function App() {
  const swiperRef = useRef(null);

  return (
    <>
      <div className="relative bg-[#141414] py-8  max-w-7xl mx-auto">
        <Swiper
          ref={swiperRef}
          watchSlidesProgress={true}
          slidesPerView={1}
          spaceBetween={20}
          modules={[Navigation]}
          navigation={{
            nextEl: ".swiper-button-next-custom",
            prevEl: ".swiper-button-prev-custom",
          }}
          breakpoints={{
            640: { slidesPerView: 2, spaceBetween: 20 },
            768: { slidesPerView: 3, spaceBetween: 30 },
          }}
          className="mySwiper"
        >
          {[
            {
              question: "How do I search for properties on Estatein?",
              answer:
                "Learn how to use our user-friendly search tools to find properties that match your criteria.",
            },
            {
              question: "What documents do I need to sell my property through Estatein?",
              answer:
                "Find out about the necessary documentation for listing your property with us.",
            },
            {
              question: "How can I contact an Estatein agent?",
              answer:
                "Discover the different ways you can get in touch with our experienced agents.",
            },
            {
              question: "What types of properties do you list?",
              answer:
                "We list a wide range of properties including villas, apartments, and commercial spaces.",
            },
            {
              question: "How does the buying process work?",
              answer:
                "Learn about the step-by-step buying process to help you purchase your dream home with confidence.",
            },
              {
              question: "How do I search for properties on Estatein?",
              answer:
                "Learn how to use our user-friendly search tools to find properties that match your criteria.",
            },
               {
              question: "What documents do I need to sell my property through Estatein?",
              answer:
                "Find out about the necessary documentation for listing your property with us.",
            },
             {
              question: "How can I contact an Estatein agent?",
              answer:
                "Discover the different ways you can get in touch with our experienced agents.",
            },
          ].map(({ question, answer }, idx) => (
            <SwiperSlide key={idx}>
              <div className="bg-[#1A1A1A] rounded-lg p-6 flex flex-col h-[250px] border border-[#262626]">
                <h1 className="text-white h1 text-lg mb-4">{question}</h1>
                <p className="text-gray-400  leading-relaxed">{answer}</p>
                <button className="mt-auto bg-transparent border border-gray-600 text-gray-400 px-4 py-2 rounded hover:border-gray-400 hover:text-white transition text-sm">
                  Read More
                </button>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Custom Navigation Arrows */}
        <button
          className="swiper-button-prev-custom absolute bottom-4 left-3 z-10 cursor-pointer w-10 h-10 bg-[#262626] rounded-full flex items-center justify-center hover:bg-purple-700 transition"
          aria-label="Previous Slide"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button
          className="swiper-button-next-custom absolute bottom-4 right-3 z-10 cursor-pointer w-10 h-10 bg-[#262626] rounded-full flex items-center justify-center hover:bg-purple-700 transition"
          aria-label="Next Slide"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </button>

        {/* Pagination */}
        <div className="text-white text-sm absolute bottom-4 left-1/2 transform -translate-x-1/2 select-none">
          01 of 10
        </div>
      </div>
    </>
  );
}
