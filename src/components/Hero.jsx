import React, { useRef, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { gsap } from "gsap";
import { useCountUp } from "react-countup";
import img from "/src/assets/Image.png";
import CircularText from "./CircularText"; // Adjust import path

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
  const h1Ref = useRef(null);
  const pRef = useRef(null);
  const buttonsRef = useRef(null);
  const imageRef = useRef(null);
  const statsRef = useRef(null);
  const featuresRef = useRef(null); // Ref for features section

  const countUpRef1 = useRef(null);
  const countUp1 = useCountUp({
    ref: countUpRef1,
    end: 200,
    duration: 2,
    suffix: "+",
  });

  const countUpRef2 = useRef(null);
  const countUp2 = useCountUp({
    ref: countUpRef2,
    end: 10000,
    duration: 2,
    suffix: "+",
  });

  const countUpRef3 = useRef(null);
  const countUp3 = useCountUp({
    ref: countUpRef3,
    end: 16,
    duration: 2,
    suffix: "+",
  });

  useEffect(() => {
    // Always run animations, but initial positions differ by screen size
    const isLargeScreen = window.innerWidth >= 1024;

    // Clear any previous GSAP effects to avoid conflicts if component re-mounts
    gsap.killTweensOf([
      h1Ref.current,
      pRef.current,
      buttonsRef.current,
      imageRef.current,
      ...statsRef.current.children,
      ...featuresRef.current.children,
    ]);

    // Set initial state
    gsap.set(h1Ref.current, { opacity: 0, x: isLargeScreen ? -50 : 0, y: !isLargeScreen ? 20 : 0 });
    gsap.set(pRef.current, { opacity: 0, x: isLargeScreen ? -50 : 0, y: !isLargeScreen ? 20 : 0 });
    gsap.set(buttonsRef.current, { opacity: 0, x: isLargeScreen ? -50 : 0, y: !isLargeScreen ? 20 : 0 });
    gsap.set(imageRef.current, { opacity: 0, x: isLargeScreen ? 50 : 0, y: !isLargeScreen ? 20 : 0 });
    gsap.set(statsRef.current.children, { opacity: 0, y: 30 });
    gsap.set(featuresRef.current.children, { opacity: 0, y: 50 });

    const tl = gsap.timeline();

    tl.to(
      [h1Ref.current, pRef.current, buttonsRef.current],
      {
        opacity: 1,
        x: 0,
        y: 0,
        duration: 1,
        ease: "power3.out",
        stagger: 0.2,
      }
    )
      .to(
        imageRef.current,
        {
          opacity: 1,
          x: 0,
          y: 0,
          duration: 1,
          ease: "power3.out",
        },
        "<" // start at same time as previous ends
      )
      .to(
        statsRef.current.children,
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: "power3.out",
          onComplete: () => {
            countUp1.start();
            countUp2.start();
            countUp3.start();
          },
        },
        "-=0.7"
      )
      .to(
        featuresRef.current.children,
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: "power3.out",
        },
        "-=0.7"
      );
  }, []);

  return (
    <div className="">
      <section className="bg-[#141414] text-white h1 flex flex-col lg:flex-row items-center gap-10 lg:gap-20 overflow-x-hidden px-3 sm:p-0">
        <div className="w-full lg:w-1/2 text-left">
          {/* Mobile image + circular overlay */}
          <div className="relative mb-8 lg:hidden">
            <img src={img} alt="Property" className="w-full rounded-lg object-cover" />
            <CircularText />
          </div>

          <div className="lg:ml-10">
            <h1 ref={h1Ref} className="text-3xl md:text-5xl h1 mb-4">
              Discover Your Dream <br /> Property with Estatein
            </h1>
            <p ref={pRef} className="text-gray-400 text-sm md:text-base mb-7 leading-relaxed">
              Your journey to finding the perfect property begins here. Explore our listings to
              find the home that matches your dreams.
            </p>
          </div>

          <div
            ref={buttonsRef}
            className="space-y-4 lg:ml-10 sm:space-y-0 sm:flex sm:gap-4 mb-8"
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
          </div>

          <div
            ref={statsRef}
            className="grid grid-cols-2 lg:ml-10 sm:grid-cols-3 gap-4 mt-6"
          >
            <div className="bg-[#1A1A1A] p-5 rounded-md text-center border border-gray-700">
              <h2 ref={countUpRef1} className="text-3xl font-semibold"></h2>
              <p className="text-gray-400 text-xs mt-1">Happy Customers</p>
            </div>
            <div className="bg-[#1A1A1A] p-5 rounded-md text-center border border-gray-700">
              <h2 ref={countUpRef2} className="text-3xl font-semibold"></h2>
              <p className="text-gray-400 text-xs mt-1">Properties For Clients</p>
            </div>
            <div className="bg-[#1A1A1A] p-5 rounded-md text-center border border-gray-700 col-span-2 sm:col-span-1">
              <h2 ref={countUpRef3} className="text-3xl font-semibold"></h2>
              <p className="text-gray-400 text-xs mt-1">Years of Experience</p>
            </div>
          </div>
        </div>

        <div
          ref={imageRef}
          className="hidden lg:flex w-full lg:w-1/2 justify-end"
        >
          <img
            src={img}
            alt="Hero"
            className="w-full max-w-[450px] lg:max-w-[650px] rounded-lg"
          />
        </div>
      </section>

      {/* Responsive Features Section with animation */}
      <div className="px-3 sm:px-0 sm:py-0 py-5">
        <div
          ref={featuresRef} // Ref for features container
          className="grid grid-cols-2 px-2 border-3 sm:border-3 py-2 rounded-md border-[#262626] sm:grid-cols-4 gap-2 text-white text-center max-w-7xl mx-auto justify-items-center"
        >
          {features.map(({ icon, title }, idx) => (
            <div
              key={idx}
              className="w-full border-2 border-[#262626] rounded-lg py-5 px-6 flex flex-col items-center transition-transform duration-300 hover:scale-105"
            >
              <div className="mb-4">
                <img src={icon} alt={title} className="mx-auto h-12 w-12 object-contain" />
              </div>
              <h1 className="h1 text-sm sm:text-[15px]">{title}</h1>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Hero;
