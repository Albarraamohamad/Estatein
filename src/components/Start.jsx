import React from 'react';
import { motion } from 'framer-motion';
import bg from '/src/assets/startbg.png';

const Start = () => {
  return (
    <motion.div
      className="bg-cover px-10 py-5 bg-center bg-no-repeat text-white flex flex-col md:flex-row justify-between items-center overflow-x-hidden"
      style={{ backgroundImage: `url(${bg})`, backgroundPosition: "center", backgroundSize: "cover" }}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: true }}
    >
      <motion.div
        className="mb-8 md:mb-0 md:mr-8"
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        <h1 className='h1 text-2xl md:text-4xl mb-2'>Start Your Real Estate Journey Today</h1>
        <p className='max-w-4xl text-sm md:text-base'>Your dream property is just a click away. Whether you're looking for a new home, a strategic investment, or expert real estate advice, Estatein is here to assist you every step of the way. Take the first step towards your real estate goals and explore our available properties or get in touch with our team for personalized assistance.</p>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        <button className='bg-[#703BF7] py-3 px-5 rounded-md hover:bg-[#5a2bd6] transition-colors'>Explore Properties</button>
      </motion.div>
    </motion.div>
  );
};

export default Start;
