import React, { useRef, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { motion, useMotionValue, useTransform, animate, useInView } from "framer-motion";
import img from "/src/assets/Image.png";

// Import your icons
import icon1 from "/src/assets/icon1.png";
import icon2 from "/src/assets/icon2.png";
import icon3 from "/src/assets/icon3.png";
import icon4 from "/src/assets/icon4.png";

const features = [
  { icon: icon1, title: "Find Your Dream Home" },
  { icon: icon2, title: "Unlock Property Value" },
  { icon: icon3, title: "Effortless Property Management" },
  { icon: icon4, title: "Smart Investments, Informed " },
];

const Hero = () => {
  const statsRef = useRef(null);
  const isStatsInView = useInView(statsRef, { once: true, margin: "-100px" });

  // Motion values for count-up animations
  const count1 = useMotionValue(0);
  const count2 = useMotionValue(0);
  const count3 = useMotionValue(0);

  // Transform to format the numbers with suffixes
  const displayCount1 = useTransform(count1, (value) => {
    if (value >= 1000) return Math.floor(value / 1000) + "k+";
    return Math.floor(value) + "+";
  });
  const displayCount2 = useTransform(count2, (value) => {
    if (value >= 1000) return Math.floor(value / 1000) + "k+";
    return Math.floor(value) + "+";
  });
  const displayCount3 = useTransform(count3, (value) => {
    if (value >= 1000) return Math.floor(value / 1000) + "k+";
    return Math.floor(value) + "+";
  });

  useEffect(() => {
    if (isStatsInView) {
      // Animate count-ups when stats section comes into view
      animate(count1, 200, { duration: 2, ease: "easeOut" });
      animate(count2, 10000, { duration: 2, ease: "easeOut" });
      animate(count3, 16, { duration: 2, ease: "easeOut" });
    }
  }, [isStatsInView, count1, count2, count3]);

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

  const itemVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  const imageVariants = {
    hidden: { opacity: 0, x: 100, rotate: 10 },
    visible: {
      opacity: 1,
      x: 0,
      rotate: 0,
      transition: {
        duration: 1,
        ease: "easeOut",
      },
    },
  };

  const statsVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.5,
      },
    },
  };

  const featureVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.7,
      },
    },
  };

  return (
    <div className="">
      <motion.section
        className="bg-[#141414] overflow-y-hidden text-white h1 flex flex-col lg:flex-row items-center gap-10 lg:gap-20 overflow-x-hidden px-3 sm:p-0"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="w-full lg:w-1/2 text-left">
          {/* Mobile image + circular overlay */}
          <motion.div
            className="relative py-5 lg:hidden"
            variants={itemVariants}
          >
            <img src={img} alt="Property" className="w-full rounded-lg object-cover" />
          </motion.div>

          <div className="lg:ml-10">
            <motion.h1
              className="text-3xl md:text-5xl h1 mb-4"
              variants={itemVariants}
            >
              Discover Your Dream <br /> Property with Estatein
            </motion.h1>
            <motion.p
              className="text-gray-400 text-sm md:text-base mb-7 leading-relaxed"
              variants={itemVariants}
            >
              Your journey to finding the perfect property begins here. Explore our listings to
              find the home that matches your dreams.
            </motion.p>
          </div>

          <motion.div
            className="space-y-4 lg:ml-10 sm:space-y-0 sm:flex sm:gap-4 mb-8"
            variants={itemVariants}
          >
            <button className="border border-gray-800 py-3 px-5 rounded-md w-full sm:w-auto hover:bg-gray-800 transition">
              Learn More
            </button>
            <NavLink
              to="/properties"
              className="block text-center bg-[#703BF7] hover:bg-purple-700 transition py-3 px-5 rounded-md w-full sm:w-auto font-semibold"
            >
              Browse Properties
            </NavLink>
          </motion.div>

          <motion.div
            ref={statsRef}
            className="grid grid-cols-2 lg:ml-10 sm:grid-cols-3 gap-4 mt-6"
            variants={statsVariants}
            initial="hidden"
            animate={isStatsInView ? "visible" : "hidden"}
          >
            <motion.div
              className="bg-[#1A1A1A] p-5 rounded-md text-center border border-gray-700"
              variants={itemVariants}
            >
              <motion.h2 className="text-3xl font-semibold">{displayCount1}</motion.h2>
              <p className="text-gray-400 text-xs mt-1">Happy Customers</p>
            </motion.div>
            <motion.div
              className="bg-[#1A1A1A] p-5 rounded-md text-center border border-gray-700"
              variants={itemVariants}
            >
              <motion.h2 className="text-3xl font-semibold">{displayCount2}</motion.h2>
              <p className="text-gray-400 text-xs mt-1">Properties For Clients</p>
            </motion.div>
            <motion.div
              className="bg-[#1A1A1A] p-5 rounded-md text-center border border-gray-700 col-span-2 sm:col-span-1"
              variants={itemVariants}
            >
              <motion.h2 className="text-3xl font-semibold">{displayCount3}</motion.h2>
              <p className="text-gray-400 text-xs mt-1">Years of Experience</p>
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          className="hidden lg:flex w-full lg:w-1/2 justify-end"
          variants={imageVariants}
        >
          <img
            src={img}
            alt="Hero"
            className="w-full max-w-[450px] lg:max-w-[650px] rounded-lg"
          />
        </motion.div>
      </motion.section>

      {/* Responsive Features Section */}
      <motion.div
        className="px-3 sm:px-0 sm:py-0 py-5"
        variants={featureVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="grid grid-cols-2 px-2 border-3 sm:border-3 py-2 rounded-md border-[#262626] sm:grid-cols-4 gap-2 text-white text-center max-w-7xl mx-auto justify-items-center">
          {features.map(({ icon, title }, idx) => (
            <motion.div
              key={idx}
              className="w-full border-2 border-[#262626] rounded-lg py-5 px-6 flex flex-col items-center transition-transform duration-300 hover:scale-105"
              variants={itemVariants}
            >
              <div className="mb-4">
                <img src={icon} alt={title} className="mx-auto h-12 w-12 object-contain" />
              </div>
              <h1 className="h1 text-sm sm:text-[15px]">{title}</h1>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default Hero;
