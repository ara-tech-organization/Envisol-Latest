import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { assets } from "../assets/assets";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const linkClasses = ({ isActive }) =>
    `cursor-pointer transition-colors duration-300 ${
      isActive
        ? "text-green-400 font-semibold"
        : "text-white hover:text-gray-400"
    }`;

  return (
    <>
      <div className="w-full fixed top-0 left-0 z-50 bg-black shadow-md">
        <div className="container mx-auto flex justify-between items-center py-4 px-6 md:px-20 lg:px-32">
          <a href="/">
            <img src="/envisolbio-logo.png" alt="Envisol Bio" width={70} />
          </a>

          <ul className="hidden md:flex gap-7 font-medium">
            <NavLink to="/" className={linkClasses}>
              Home
            </NavLink>
            <NavLink to="/about" className={linkClasses}>
              About Us
            </NavLink>
            <NavLink to="/products" className={linkClasses}>
              Products
            </NavLink>
            <NavLink to="/certificate" className={linkClasses}>
              Certificate
            </NavLink>
            <NavLink to="/sustainability" className={linkClasses}>
              Sustainability
            </NavLink>
            <NavLink to="/contact" className={linkClasses}>
              Contact Us
            </NavLink>
          </ul>

          <NavLink to="/enquire" className="cursor-pointer">
            <button className="hidden md:block bg-white px-8 py-2 rounded-full">
              Enquire Now
            </button>
          </NavLink>

          <img
            src={assets.menu_icon}
            alt="menu"
            className="md:hidden w-7 cursor-pointer"
            onClick={() => setMenuOpen(true)}
          />
        </div>
      </div>

      <div
        className={`md:hidden fixed top-0 right-0 w-full h-full bg-black transition-transform duration-300 z-50 ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div
          className="flex justify-end p-6 cursor-pointer"
          onClick={() => setMenuOpen(false)}
        >
          <img
            src={assets.cross_icon}
            className="w-6 invert"
            alt="close menu"
          />
        </div>

        <ul className="flex flex-col items-center gap-6 mt-5 px-5 text-lg font-medium text-white">
          <NavLink
            to="/"
            className={linkClasses}
            onClick={() => setMenuOpen(false)}
          >
            Home
          </NavLink>
          <NavLink
            to="/about"
            className={linkClasses}
            onClick={() => setMenuOpen(false)}
          >
            About Us
          </NavLink>
          <NavLink
            to="/products"
            className={linkClasses}
            onClick={() => setMenuOpen(false)}
          >
            Products
          </NavLink>
          <NavLink
            to="/certificate"
            className={linkClasses}
            onClick={() => setMenuOpen(false)}
          >
            Certificate
          </NavLink>
          <NavLink
            to="/sustainability"
            className={linkClasses}
            onClick={() => setMenuOpen(false)}
          >
            Sustainability
          </NavLink>
          <NavLink
            to="/contact"
            className={linkClasses}
            onClick={() => setMenuOpen(false)}
          >
            Contact Us
          </NavLink>
        </ul>
      </div>

      <div className="h-20 md:h-20"></div>
    </>
  );
};

export default Navbar;
