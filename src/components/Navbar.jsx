import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
import logo from '/src/assets/logo.png'

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="relative">
      <div className="flex justify-between items-center py-2 px-6 md:px-10 bg-[#1A1A1A] text-white">
        
        {/* Logo */}
        <div className="flex items-center gap-2">
          <img src={logo} alt="" className="w-12 h-12" />
          <h1 className="h1 text-xl">Estatein</h1>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-3xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>

        {/* Links */}
        <div 
          className={`flex-col md:flex-row md:flex items-center gap-1 h1 absolute md:static left-0 right-0 top-[68px] bg-[#1A1A1A] md:bg-transparent 
          px-6 md:px-0 transition-all duration-300 overflow-hidden 
          ${menuOpen ? "max-h-72 py-4" : "max-h-0 md:max-h-none"} 
        `}
        >
          {["/", "about", "properties", "services"].map((path, index) => (
            <NavLink
              key={path}
              to={path}
              className={({ isActive }) =>
                `px-5 py-2 rounded-md transition-all duration-300 ${
                  isActive
                    ? "bg-[#141414] border border-gray-800"
                    : "hover:bg-[#202020]"
                }`
              }
            >
              {path === "/" ? "Home" : 
               path === "about" ? "About Us" : 
               path === "properties" ? "Properties" : 
               "Services"}
            </NavLink>
          ))}
        </div>

        {/* Contact Button */}
        <div className="hidden md:block">
          <button 
            className="bg-[#141414] h1 cursor-pointer duration-300 py-3 border border-gray-800 rounded-md px-5 hover:shadow-[0_0_10px_2px_rgba(200,200,200,0.6)] transition-all"
          >
            <NavLink to="">Contact Us</NavLink>
          </button>
        </div>

      </div>

      {/* Mobile Menu Sliding from Right - Wider */}
      <div 
        className={`fixed top-0 right-0 h-full w-96 bg-[#1A1A1A] text-white transform transition-transform duration-300 z-50 ${
          menuOpen ? 'translate-x-0' : 'translate-x-full'
        } md:hidden`}
      >
        {/* Close Button */}
        <button 
          className="absolute top-4 right-4 text-2xl"
          onClick={() => setMenuOpen(false)}
        >
          ✕
        </button>

        {/* Menu Links - Top Left with Gray Spaces */}
        <div className="flex flex-col space-y-4 pt-16 pl-6">
          {["/", "about", "properties", "services"].map((path, index) => (
            <div key={path}>
              <NavLink
                to={path}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `px-5 py-2 rounded-md transition-all duration-300 text-lg ${
                    isActive
                      ? "bg-[#141414] border border-gray-800"
                      : "hover:bg-[#202020]"
                  }`
                }
              >
                {path === "/" ? "Home" : 
                 path === "about" ? "About Us" : 
                 path === "properties" ? "Properties" : 
                 "Services"}
              </NavLink>
              {/* Gray Divider */}
              {index < 3 && <div className="w-full h-px bg-gray-600 mt-4"></div>}
            </div>
          ))}

          {/* Gray Space */}
          <div className="h-8"></div>

          {/* Contact Button */}
          <button 
            className="bg-[#141414] h1 cursor-pointer duration-300 py-3 border border-gray-800 rounded-md px-5 hover:shadow-[0_0_10px_2px_rgba(200,200,200,0.6)] transition-all"
          >
            <NavLink to="" onClick={() => setMenuOpen(false)}>Contact Us</NavLink>
          </button>
        </div>

        {/* Copyright */}
        <div className="absolute bottom-4 left-4 right-4 text-center text-gray-400 text-sm">
          © 2023 Estatein. All rights reserved.
        </div>
      </div>

    </div>
  );
};

export default Navbar;
