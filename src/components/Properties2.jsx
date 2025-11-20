import React, { useRef, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules'; // For Swiper v9+
import 'swiper/css';
import 'swiper/css/navigation';
import p1 from '/src/assets/p1.png';
import p2 from '/src/assets/p2.png';
import { gsap } from 'gsap';

const properties = [
  {
    img: p1,
    title: 'Seaside Serenity Villa',
    description:
      'A stunning 4-bedroom, 3-bathroom villa in a peaceful suburban neighborhood...',
    bedrooms: 4,
    bathrooms: 3,
    type: 'Villa',
    price: '$550,000',
  },
  {
    img: p2,
    title: 'Metropolitan Haven',
    description:
      'A chic and fully-furnished 2-bedroom apartment with panoramic city views...',
    bedrooms: 2,
    bathrooms: 2,
    type: 'Villa',
    price: '$550,000',
  },
  {
    img: 'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=800&q=80',
    title: 'Rustic Retreat Cottage',
    description:
      'An elegant 3-bedroom, 2.5-bathroom townhouse in a gated community...',
    bedrooms: 3,
    bathrooms: 3,
    type: 'Villa',
    price: '$550,000',
  },
  {
    img: 'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=800&q=80',
    title: 'Rustic Retreat Cottage',
    description:
      'An elegant 3-bedroom, 2.5-bathroom townhouse in a gated community...',
    bedrooms: 3,
    bathrooms: 3,
    type: 'Villa',
    price: '$550,000',
  },
  {
    img: p2,
    title: 'Metropolitan Haven',
    description:
      'A chic and fully-furnished 2-bedroom apartment with panoramic city views...',
    bedrooms: 2,
    bathrooms: 2,
    type: 'Villa',
    price: '$550,000',
  },
  {
    img: p1,
    title: 'Seaside Serenity Villa',
    description:
      'A stunning 4-bedroom, 3-bathroom villa in a peaceful suburban neighborhood...',
    bedrooms: 4,
    bathrooms: 3,
    type: 'Villa',
    price: '$550,000',
  },
];

// SVG icons (bedroom, bathroom, villa)
const BedIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="inline-block w-4 h-4 mr-1"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M3 21h18M4 10v11M20 10v11" />
  </svg>
);
const BathIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="inline-block w-4 h-4 mr-1"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M17 13H7v-2h10v2zM7 13v6m10-6v6M7 3h10v4H7V3z" />
  </svg>
);
const VillaIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="inline-block w-4 h-4 mr-1"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 21v-7l8-5 8 5v7M5 10v11h14V10" />
  </svg>
);

const Properties2 = () => {
  const swiperRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Initial setup: elements start hidden and shifted down
    gsap.set(containerRef.current.children, { opacity: 0, y: 30 });

    // Animate the cards in with stagger
    gsap.to(containerRef.current.children, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      stagger: 0.15,
      ease: 'power3.out',
    });
  }, []);

  return (
    <div className="bg-[#121212] text-white max-w-7xl mx-auto p-3 rounded-md relative">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h2 className="text-3xl h1 mb-2">Featured Properties</h2>
          <p className="text-gray-400 max-w-xl leading-relaxed sm:leading-normal">
            Explore our handpicked selection of featured properties. Each listing offers a glimpse into exceptional homes and investments available through Estatein. Click "View Details" for more information.
          </p>
        </div>
        <button
          onClick={() => (window.location.href = '/properties')}
          className="bg-[#212121] hover:bg-[#6C42F9] transition text-sm font-semibold py-2 px-5 rounded-md whitespace-nowrap"
        >
          View All Properties
        </button>
      </div>

      {/* Swiper slider */}
      <Swiper
        modules={[Navigation]}
        slidesPerView={1}
        spaceBetween={24}
        onSwiper={(swiper) => (swiperRef.current = swiper)}
        navigation={{
          nextEl: '.swiper-button-next-custom',
          prevEl: '.swiper-button-prev-custom',
        }}
        breakpoints={{
          640: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
        className="pb-12"
      >
        {/* Container ref wraps the slides for animation */}
        <div ref={containerRef}>
          {properties.map((property, idx) => (
            <SwiperSlide key={idx}>
              <div className="bg-[#1A1A1A] rounded-xl overflow-hidden shadow-lg flex flex-col h-full transition hover:shadow-purple-600/50">
                <img
                  src={property.img}
                  alt={property.title}
                  className="w-full h-56 object-cover rounded-t-xl"
                  loading="lazy"
                />
                <div className="p-5 flex flex-col ">
                  <h3 className="text-xl font-semibold mb-2">{property.title}</h3>
                  <p className="text-gray-400 text-sm mb-4 line-clamp-3">
                    {property.description}{' '}
                    <span className="text-purple-500 cursor-pointer underline">Read More</span>
                  </p>

                  <div className="flex flex-wrap gap-3 mb-5">
                    <span className="flex items-center bg-[#262626] px-3 py-1 rounded-full text-xs select-none">
                      <BedIcon />
                      {property.bedrooms}-Bedroom
                    </span>
                    <span className="flex items-center bg-[#262626] px-3 py-1 rounded-full text-xs select-none">
                      <BathIcon />
                      {property.bathrooms}-Bathroom
                    </span>
                    <span className="flex items-center bg-[#262626] px-3 py-1 rounded-full text-xs select-none">
                      <VillaIcon />
                      {property.type}
                    </span>
                  </div>

                  <div className="mt-auto">
                    <p className="text-xs text-gray-400 mb-1">Price</p>
                    <p className="text-lg font-bold mb-4">{property.price}</p>
                    <button
                      onClick={() => (window.location.href = '/properties')}
                      className="bg-[#6C42F9] hover:bg-purple-700 text-white rounded-lg py-2 w-full font-semibold transition"
                    >
                      View Property Details
                    </button>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </div>

        {/* Custom Navigation Buttons */}
        <div className="swiper-button-prev-custom absolute bottom-3 left-6 z-20 cursor-pointer w-10 h-10 bg-[#262626] rounded-full flex items-center justify-center hover:bg-purple-700 transition">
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
        </div>
        <div className="swiper-button-next-custom absolute bottom-3 right-6 z-20 cursor-pointer w-10 h-10 bg-[#262626] rounded-full flex items-center justify-center hover:bg-purple-700 transition">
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
        </div>
      </Swiper>

      {/* Pagination note */}
      <div className="text-gray-500 text-xs mt-4 select-none">01 of 60</div>
    </div>
  );
};

export default Properties2;
