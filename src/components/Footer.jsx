import React from 'react';
import { motion } from 'framer-motion';
import logo from '/src/assets/logo.png';

const Footer = () => {
  return (
    <motion.footer
      className="bg-[#1A1A1A] text-white py-10 px-6  md:px-10"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: true }}
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:justify-between gap-12 md:gap-0">
        {/* Logo & Newsletter */}
        <motion.div
          className="flex flex-col md:flex-1 md:max-w-sm gap-6"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <div className="flex items-center gap-2">
            <img src={logo} alt="Estatein Logo" className="w-10 h-10" />
            <h1 className="text-xl font-semibold">Estatein</h1>
          </div>
          <form className="flex">
            <input
              type="email"
              placeholder="Enter Your Email"
              className=" px-4 py-2 rounded-l-md mr-5"
              aria-label="Email"
              required
            />
            <button
              type="submit"
              className="bg-[#6a58f7] p-2 rounded-r-md hover:bg-[#523fd1] transition-colors"
              aria-label="Subscribe"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          </form>
        </motion.div>

        {/* Navigation Columns */}
        <motion.div
          className="flex flex-wrap justify-between flex-1 gap-8 md:gap-12"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          {/* Home */}
          <div>
            <h3 className="mb-4 font-semibold">Home</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><a href="#" className="hover:text-white">Hero Section</a></li>
              <li><a href="#" className="hover:text-white">Features</a></li>
              <li><a href="#" className="hover:text-white">Properties</a></li>
              <li><a href="#" className="hover:text-white">Testimonials</a></li>
              <li><a href="#" className="hover:text-white">FAQ's</a></li>
            </ul>
          </div>

          {/* About Us */}
          <div>
            <h3 className="mb-4 font-semibold">About Us</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><a href="#" className="hover:text-white">Our Story</a></li>
              <li><a href="#" className="hover:text-white">Our Works</a></li>
              <li><a href="#" className="hover:text-white">How It Works</a></li>
              <li><a href="#" className="hover:text-white">Our Team</a></li>
              <li><a href="#" className="hover:text-white">Our Clients</a></li>
            </ul>
          </div>

          {/* Properties */}
          <div>
            <h3 className="mb-4 font-semibold">Properties</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><a href="#" className="hover:text-white">Portfolio</a></li>
              <li><a href="#" className="hover:text-white">Categories</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-4 font-semibold">Services</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><a href="#" className="hover:text-white">Valuation Mastery</a></li>
              <li><a href="#" className="hover:text-white">Strategic Marketing</a></li>
              <li><a href="#" className="hover:text-white">Negotiation Wizardry</a></li>
              <li><a href="#" className="hover:text-white">Closing Success</a></li>
              <li><a href="#" className="hover:text-white">Property Management</a></li>
            </ul>
          </div>

          {/* Contact Us */}
          <div>
            <h3 className="mb-4 font-semibold">Contact Us</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><a href="#" className="hover:text-white">Contact Form</a></li>
              <li><a href="#" className="hover:text-white">Our Offices</a></li>
            </ul>
          </div>
        </motion.div>
      </div>

      {/* Bottom bar with copyright and social icons */}
      <motion.div
        className="mt-12 border-t border-gray-800 pt-6 flex flex-col md:flex-row justify-between items-center gap-4"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        <p className="text-xs text-gray-400">&copy; 2023 Estatein. All Rights Reserved. <a href="#" className="underline hover:text-white">Terms & Conditions</a></p>
        
        <div className="flex space-x-6">
          <a href="#" className="text-gray-400 hover:text-white" aria-label="Facebook" >
            {/* Facebook SVG */}
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M22 12.07C22 6.49 17.52 2 12 2S2 6.49 2 12.07c0 5 3.66 9.14 8.44 9.93v-7.03H7.9v-2.9h2.54v-2.2c0-2.5 1.5-3.88 3.78-3.88 1.1 0 2.24.2 2.24.2v2.48h-1.27c-1.25 0-1.64.78-1.64 1.57v1.83h2.8l-.45 2.9h-2.34v7.03C18.34 21.21 22 17.06 22 12.07z" />
            </svg>
          </a>

          <a href="#" className="text-gray-400 hover:text-white" aria-label="LinkedIn" >
            {/* LinkedIn SVG */}
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M4.98 3.5C3.34 3.5 2 4.79 2 6.4c0 1.5 1.15 2.88 2.93 2.88h.03A2.95 2.95 0 007 6.39c0-1.6-1.15-2.89-2.93-2.89zm.02 5.5H2v12h3v-12zm7.13-3.42c-1.75 0-2.89.88-3.39 1.5V6h-3v12h3v-7c0-1.3.08-3 2.5-3 2.4 0 2.5 2.2 2.5 3v7h3v-7.5c0-3.9-2.1-5.6-4.61-5.6z" />
            </svg>
          </a>

          <a href="#" className="text-gray-400 hover:text-white" aria-label="Twitter" >
            {/* Twitter SVG */}
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M22.46 6c-.77.35-1.5.59-2.29.7a4.1 4.1 0 001.8-2.26 8.2 8.2 0 01-2.6 1 4.1 4.1 0 00-7 3.74A11.65 11.65 0 013 4.9a4.1 4.1 0 001.27 5.47 4.1 4.1 0 01-1.88-.52v.05a4.1 4.1 0 003.29 4 4.1 4.1 0 01-1.87.07 4.1 4.1 0 003.83 2.85 8.21 8.21 0 01-5 1.73A8.35 8.35 0 012 18.14a11.6 11.6 0 006.29 1.84A11.5 11.5 0 0019.81 8c0-.17 0-.33-.01-.5A8.18 8.18 0 0022.46 6z" />
            </svg>
          </a>

          <a href="#" className="text-gray-400 hover:text-white" aria-label="YouTube" >
            {/* YouTube SVG */}
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M10 15l5.19-3L10 9v6zm11.2-2.82c-.13-1.1-.8-2-1.72-2.27C17.37 9 12 9 12 9s-5.38 0-7.48.91c-.92.26-1.58 1.17-1.72 2.27-.14 1.19-.14 3.43-.14 3.43s0 2.24.14 3.43c.13 1.1.8 2 1.72 2.27C6.63 21 12 21 12 21s5.38 0 7.48-.91c.92-.26 1.58-1.17 1.72-2.27.14-1.19.14-3.43.14-3.43s0-2.24-.14-3.43z" />
            </svg>
          </a>
        </div>
      </motion.div>
    </motion.footer>
  );
};

export default Footer;
