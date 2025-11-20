import React, { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules'; // For Swiper v9+
import 'swiper/css';
import 'swiper/css/navigation';
import { motion, useInView } from 'framer-motion';
import p1 from '/src/assets/p1.png';
import p2 from '/src/assets/p2.png';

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
  const headerRef = useRef(null);
  const swiperContainerRef = useRef(null);

  // Use useInView for scroll-triggered animations
  const isContainerInView = useInView(containerRef, { once: true, margin: "-100px" });
  const isHeaderInView = useInView(headerRef, { once: true, margin: "-50px" });
  const isSwiperInView = useInView(swiperContainerRef, { once: true, margin: "-100px" });

  // Animation variants for cinematic effects
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2,
      },
    },
  };

  const headerVariants = {
    hidden: { opacity: 0, y: -50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  const swiperVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 1,
        ease: "easeOut",
        staggerChildren: 0.2,
        delayChildren: 0.5,
      },
    },
  };

  const slideVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  const buttonVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  return (
    <motion.div
      ref={containerRef}
      className="bg-[#121212] text-white max-w-7xl mx-auto mt-5 px-3 sm:px-10 rounded-md relative"
      variants={containerVariants}
      initial="hidden"
      animate={isContainerInView ? "visible" : "hidden"}
    >
      {/* Header */}
      <motion.div
        ref={headerRef}
        className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4"
        variants={headerVariants}
        initial="hidden"
        animate={isHeaderInView ? "visible" : "hidden"}
      >
        <div>
          <motion.h2 className="text-3xl h1 mb-2" variants={headerVariants}>
            Featured Properties
          </motion.h2>
          <motion.p
            className="text-gray-400 max-w-xl leading-relaxed sm:leading-normal"
            variants={headerVariants}
          >
            Explore our handpicked selection of featured properties. Each listing offers a glimpse into exceptional homes and investments available through Estatein. Click "View Details" for more information.
          </motion.p>
        </div>
        <motion.button
          onClick={() => (window.location.href = '/properties')}
          className="bg-[#212121] hover:bg-[#6C42F9] transition text-sm font-semibold py-2 px-5 rounded-md whitespace-nowrap"
          variants={buttonVariants}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          initial="hidden"
          animate={isHeaderInView ? "visible" : "hidden"}
        >
          View All Properties
        </motion.button>
      </motion.div>

      {/* Swiper slider */}
      <motion.div
        ref={swiperContainerRef}
        variants={swiperVariants}
        initial="hidden"
        animate={isSwiperInView ? "visible" : "hidden"}
      >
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
          {properties.map((property, idx) => (
            <SwiperSlide key={idx}>
              <motion.div
                className="bg-[#1A1A1A] rounded-xl overflow-hidden shadow-lg flex flex-col h-full transition hover:shadow-purple-600/50"
                variants={slideVariants}
                whileHover={{ scale: 1.02, y: -5 }}
                transition={{ duration: 0.3 }}
              >
                <motion.img
                  src={property.img}
                  alt={property.title}
                  className="w-full h-56 object-cover rounded-t-xl"
                  loading="lazy"
                  initial={{ opacity: 0 }}
                  animate={isSwiperInView ? { opacity: 1 } : { opacity: 0 }}
                  transition={{ duration: 0.8, delay: idx * 0.1 }}
                />
                <div className="p-5 flex flex-col">
                  <motion.h3
                    className="text-xl font-semibold mb-2"
                    initial={{ opacity: 0, x: -20 }}
                    animate={isSwiperInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                    transition={{ duration: 0.6, delay: 0.2 + idx * 0.1 }}
                  >
                    {property.title}
                  </motion.h3>
                  <motion.p
                    className="text-gray-400 text-sm mb-4 line-clamp-3"
                    initial={{ opacity: 0 }}
                    animate={isSwiperInView ? { opacity: 1 } : { opacity: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 + idx * 0.1 }}
                  >
                    {property.description}{' '}
                    <span className="text-purple-500 cursor-pointer underline">Read More</span>
                  </motion.p>

                  <motion.div
                    className="flex flex-wrap gap-3 mb-5"
                    initial={{ opacity: 0, y: 20 }}
                    animate={isSwiperInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    transition={{ duration: 0.6, delay: 0.6 + idx * 0.1 }}
                  >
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
                  </motion.div>

                  <motion.div
                    className="mt-auto"
                    initial={{ opacity: 0, y: 20 }}
                    animate={isSwiperInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    transition={{ duration: 0.6, delay: 0.8 + idx * 0.1 }}
                  >
                    <p className="text-xs text-gray-400 mb-1">Price</p>
                    <p className="text-lg font-bold mb-4">{property.price}</p>
                    <motion.button
                      onClick={() => (window.location.href = '/properties')}
                      className="bg-[#6C42F9] hover:bg-purple-700 text-white rounded-lg py-2 w-full font-semibold transition"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      View Property Details
                    </motion.button>
                  </motion.div>
                </div>
              </motion.div>
            </SwiperSlide>
          ))}

          {/* Custom Navigation Buttons */}
          <motion.div
            className="swiper-button-prev-custom absolute bottom-3 left-6 z-20 cursor-pointer w-10 h-10 bg-[#262626] rounded-full flex items-center justify-center hover:bg-purple-700 transition"
            variants={buttonVariants}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            initial="hidden"
            animate={isSwiperInView ? "visible" : "hidden"}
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
          </motion.div>
          <motion.div
            className="swiper-button-next-custom absolute bottom-3 right-6 z-20 cursor-pointer w-10 h-10 bg-[#262626] rounded-full flex items-center justify-center hover:bg-purple-700 transition"
            variants={buttonVariants}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            initial="hidden"
            animate={isSwiperInView ? "visible" : "hidden"}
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
          </motion.div>
        </Swiper>
      </motion.div>

      {/* Pagination note */}
      <motion.div
        className="text-gray-500 text-xs mt-4 select-none"
        variants={buttonVariants}
        initial="hidden"
        animate={isContainerInView ? "visible" : "hidden"}
      >
        01 of 60
      </motion.div>
    </motion.div>
  );
};

export default Properties2;
