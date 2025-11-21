import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import icon from "/src/assets/Abstract Design.png";
import Swiper from "./Swiper";

const containerVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      staggerChildren: 0.3,
      delayChildren: 0.1,
      duration: 0.8,
      ease: "easeOut",
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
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
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

const Faq = () => {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={containerRef}
      className="text-white py-10 px-5 sm:px-10 max-w-7xl mx-auto"
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
    >
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-10 gap-6">
        <motion.div
          className="flex flex-col items-start text-left"
          variants={itemVariants}
        >
          <img src={icon} alt="Abstract Design" className="w-20 h-auto mb-4" />
          <h1 className="h1 text-3xl sm:text-4xl mt-0 mb-4 font-semibold">
            What Our Clients Say
          </h1>
          <p className="max-w-md text-gray-400 leading-relaxed text-sm sm:text-base">
            Read the success stories and heartfelt testimonials from our valued
            clients. Discover why they chose Estatein for their real estate needs.
          </p>
        </motion.div>

        <motion.div variants={buttonVariants}>
          <button className="bg-[#262626] py-3 px-6 rounded-md border border-gray-700 hover:bg-gray-700 transition text-sm sm:text-base font-semibold whitespace-nowrap">
            View All Testimonials
          </button>
        </motion.div>
      </div>

      <motion.div variants={itemVariants}>
        <Swiper />
      </motion.div>
    </motion.div>
  );
};

export default Faq;
