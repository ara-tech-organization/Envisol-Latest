import React from "react";
import { motion } from "framer-motion";
import { AiOutlineClose } from "react-icons/ai"; // Close icon from react-icons
import { Link } from "react-router-dom";

const PopupModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.8 }}
        className="relative bg-white p-10 rounded-2xl shadow-2xl max-w-lg w-full text-center"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-600 hover:text-gray-900"
        >
          <AiOutlineClose size={24} />
        </button>

        {/* Logo */}
        <img
          src="https://envisolbioplast.com/favicon.png"
          alt="Logo"
          className="mx-auto w-28 mb-4"
        />

        {/* Text */}
        <h2 className="text-xl font-semibold mb-4 text-gray-800">
          We are certified with CPCB
        </h2>

        {/* CTA */}
        <Link
          to="/certificate"
          rel="noopener noreferrer"
          className="inline-block bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition duration-300"
        >
          View Certificate
        </Link>
      </motion.div>
    </div>
  );
};

export default PopupModal;
