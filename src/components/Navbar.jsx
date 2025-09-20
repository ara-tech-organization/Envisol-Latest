import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { assets } from "../assets/assets";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  // Function to check if current path is active
  const isActive = (path) => location.pathname === path;

  // Link style with active check
  const linkClasses = (path) =>
    `cursor-pointer transition-colors duration-300 ${
      isActive(path)
        ? "text-green-400 font-semibold"
        : "text-white hover:text-gray-400"
    }`;

  return (
    <>
      <div className="w-full fixed top-0 left-0 z-50 bg-black shadow-md">
        <div className="container mx-auto flex justify-between items-center py-4 px-6 md:px-20 lg:px-32">
          <Link to="/">
            <img src="/envisolbio-logo.png" alt="Envisol Bio" width={70} />
          </Link>

          <ul className="hidden md:flex gap-7 font-medium">
            <Link to="/" className={linkClasses("/")}>
              Home
            </Link>
            <Link to="/about" className={linkClasses("/about")}>
              About Us
            </Link>
            <Link to="/products" className={linkClasses("/products")}>
              Products
            </Link>
            <Link to="/certificate" className={linkClasses("/certificate")}>
              Certificate
            </Link>
            <Link to="/segment" className={linkClasses("/segment")}>
              Segment
            </Link>
            <Link
              to="/sustainability"
              className={linkClasses("/sustainability")}
            >
              Sustainability
            </Link>
            <Link to="/contact" className={linkClasses("/contact")}>
              Contact Us
            </Link>
          </ul>

          <Link to="/enquire" className="cursor-pointer">
            <button className="hidden md:block bg-white px-8 py-2 rounded-full">
              Enquire Now
            </button>
          </Link>

          <img
            src={assets.menu_icon}
            alt="menu"
            className="md:hidden w-7 cursor-pointer"
            onClick={() => setMenuOpen(true)}
          />
        </div>
      </div>

      {/* Mobile Menu */}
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
          <Link
            to="/"
            className={linkClasses("/")}
            onClick={() => setMenuOpen(false)}
          >
            Home
          </Link>
          <Link
            to="/about"
            className={linkClasses("/about")}
            onClick={() => setMenuOpen(false)}
          >
            About Us
          </Link>
          <Link
            to="/products"
            className={linkClasses("/products")}
            onClick={() => setMenuOpen(false)}
          >
            Products
          </Link>
          <Link
            to="/certificate"
            className={linkClasses("/certificate")}
            onClick={() => setMenuOpen(false)}
          >
            Certificate
          </Link>
          <Link
            to="/segment"
            className={linkClasses("/segment")}
            onClick={() => setMenuOpen(false)}
          >
            Segment
          </Link>
          <Link
            to="/sustainability"
            className={linkClasses("/sustainability")}
            onClick={() => setMenuOpen(false)}
          >
            Sustainability
          </Link>
          <Link
            to="/contact"
            className={linkClasses("/contact")}
            onClick={() => setMenuOpen(false)}
          >
            Contact Us
          </Link>
        </ul>
      </div>

      <div className="h-20 md:h-20"></div>
    </>
  );
};

export default Navbar;
