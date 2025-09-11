import React from "react";
import { motion } from "framer-motion";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
} from "react-icons/fa";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-black text-gray-300">
      {/* Top Section */}
      <div className="container mx-auto px-6 md:px-20 lg:px-32 py-12 grid grid-cols-1 md:grid-cols-4 gap-10 text-center md:text-left">
        {/* Brand */}
        <div className="flex flex-col items-center md:items-start">
          <a href="/">
            <motion.img
              src="/favicon.png"
              alt="Envisol Bio"
              width={140}
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              whileHover={{ scale: 1.1, rotate: 3 }}
              whileTap={{ scale: 0.95 }}
            />
          </a>
          <p className="mt-4 text-sm leading-6 text-gray-400 max-w-xs">
            Innovating sustainable and eco-friendly solutions to create a
            cleaner and healthier tomorrow.
          </p>
        </div>

        {/* Links */}
        <div className="flex flex-col items-center md:items-start">
          <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
          <ul className="space-y-3">
            <li>
              <Link to="/" className="hover:text-green-400 transition">
                Home
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-green-400 transition">
                About Us
              </Link>
            </li>
            <li>
              <Link to="/products" className="hover:text-green-400 transition">
                Products
              </Link>
            </li>
            <li>
              <Link
                to="/sustainability"
                className="hover:text-green-400 transition"
              >
                Sustainability
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-green-400 transition">
                Contact Us
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <h3 className="text-lg font-semibold text-white mb-4">
            Get in Touch
          </h3>

          {/* Address */}
          <a
            href="https://maps.app.goo.gl/rMPwP7Fonpe4mwk4A"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-start gap-2 text-sm hover:text-green-400 transition mb-2"
          >
            <FaMapMarkerAlt className="mt-1 text-green-400 flex-shrink-0" />
            <span>
              Envisol bioplast Pvt <br />
              Shed No2, Sidco industrial estate, NK road <br />
              Thanjavur - 613006
            </span>
          </a>

          {/* Phone numbers */}
          <div className="flex flex-col mt-2 space-y-2">
            <a
              href="tel:+919345751819"
              className="flex items-center gap-2 text-sm hover:text-green-400 transition"
            >
              <FaPhoneAlt className="text-green-400 flex-shrink-0" /> +91
              9345751819
            </a>
            <a
              href="tel:+917339285437"
              className="flex items-center gap-2 text-sm hover:text-green-400 transition"
            >
              <FaPhoneAlt className="text-green-400 flex-shrink-0" /> +91
              7339285437
            </a>
            <a
              href="tel:+916369159374"
              className="flex items-center gap-2 text-sm hover:text-green-400 transition"
            >
              <FaPhoneAlt className="text-green-400 flex-shrink-0" /> +91
              6369159374
            </a>
          </div>

          {/* Email */}
          <a
            href="mailto:envisolbioplast@gmail.com"
            className="flex items-center gap-2 text-sm mt-2 hover:text-green-400 transition"
          >
            <FaEnvelope className="text-green-400 flex-shrink-0" />
            envisolbioplast@gmail.com
          </a>
        </div>

        {/* Social Links */}
        <div className="flex flex-col items-center md:items-start">
          <h3 className="text-lg font-semibold text-white mb-4">Follow Us</h3>
          <div className="flex gap-5 mt-2">
            <a href="#" className="hover:text-green-400 transition text-2xl">
              <FaFacebookF />
            </a>
            <a href="#" className="hover:text-green-400 transition text-2xl">
              <FaInstagram />
            </a>
            <a href="#" className="hover:text-green-400 transition text-2xl">
              <FaLinkedinIn />
            </a>
            <a href="#" className="hover:text-green-400 transition text-2xl">
              <FaTwitter />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700 text-center py-5 text-sm text-gray-400">
        © {new Date().getFullYear()}{" "}
        <span className="text-white font-medium">Envisol Bio</span>. All rights
        reserved.
      </div>
    </footer>
  );
};

export default Footer;
