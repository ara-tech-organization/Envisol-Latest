import React,{ useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  FaLeaf,
  FaGlobe,
  FaShoppingBag,
  FaRecycle,
  FaUtensils,
} from "react-icons/fa";
import { Helmet } from "react-helmet-async";
import FeaturedProducts from "../components/FeaturedProducts";
import { Link } from "react-router-dom";
import PopupModal from "../components/PopupModal";



// Key Highlights Data
const highlights = [
  {
    icon: <span className="text-4xl mb-4">🌱</span>,
    title: "100% Biodegradable & Compostable Products",
  },
  {
    icon: <span className="text-4xl mb-4">✅</span>,
    title: "Certified & Environmentally Safe",
  },
  {
    icon: <span className="text-4xl mb-4">🛒</span>,
    title: "Wide Applications: Retail, Food, Agriculture, Events & More",
  },
  {
    icon: <span className="text-4xl mb-4">♻️</span>,
    title: "Helping Companies Lower Their Carbon Footprint",
  },
  {
    icon: <span className="text-4xl mb-4">🌍</span>,
    title: "Supporting CSR & Green Business Practices",
  },
];


// Product Highlights Data
const productsHighlights = [
  { icon: <FaShoppingBag />, text: "Biodegradable Carry Bags" },
  { icon: <FaUtensils />, text: "Compostable Food Packaging" },
  { icon: <FaLeaf />, text: "Eco Cutlery & Straws" },
];

const Home = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Show popup automatically after 2 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsModalOpen(true);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);
  return (
    <>
      <Helmet>
        <title>🌍 Envisol Bio Plast – Eco Innovation in Action</title>
        <meta
          name="description"
          content="From packaging to daily-use products, Envisol Bio Plast creates safe, sustainable, and innovative bioplastic solutions that protect both people and the planet."
        />
      </Helmet>

      {/* HERO SECTION */}
      <section
        id="header"
        className="relative min-h-screen flex items-center justify-center w-full overflow-hidden bg-cover bg-center"
        style={{ backgroundImage: "url('/header.jpg')" }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/10"></div>

        {/* Content */}
        <div className="relative container mx-auto px-6 md:px-16 lg:px-24 text-center text-white">
          <motion.h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-[82px] font-bold leading-tight max-w-4xl mx-auto"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            Plastics Reimagined. Nature Restored.
          </motion.h1>

          <motion.p
            className="mt-6 text-base sm:text-lg md:text-xl lg:text-2xl max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
          >
            At Envisol Bio Plast, we create next-generation biodegradable and
            compostable plastics that protect nature without sacrificing
            durability.
          </motion.p>
          {/* Tagline (Smaller Font) */}
          <motion.p
            className="mt-4 text-sm sm:text-base md:text-lg text-green-200"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.2, ease: "easeOut" }}
          >
            Safe for the planet. Smart for your business.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="mt-10 flex flex-wrap justify-center gap-6"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
          >
            <Link
              to="/products"
              className="border border-white px-8 py-3 rounded-lg hover:bg-white hover:text-black transition duration-300"
            >
              Explore Products
            </Link>

            <Link
              to="/contact"
              className="bg-white text-black px-8 py-3 rounded-lg hover:bg-gray-200 transition duration-300"
            >
              Contact Us
            </Link>
          </motion.div>
        </div>

        {/* Floating Shapes */}
        <motion.div
          className="absolute top-16 left-20 w-16 h-16 bg-green-400 rounded-full opacity-30"
          animate={{ y: [0, 40, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-24 right-32 w-20 h-20 bg-green-500 rounded-full opacity-25"
          animate={{ y: [0, -50, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute top-1/3 right-1/4 w-12 h-12 bg-green-300 rounded-full opacity-40"
          animate={{ x: [0, 30, 0], y: [0, 20, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-10 left-10 w-24 h-24 bg-green-600 rounded-full opacity-20 blur-xl"
          animate={{ y: [0, -30, 0], x: [0, 25, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
      </section>

      {/* ABOUT SECTION */}
      <section
        id="about"
        className="py-20 px-6 md:px-16 lg:px-24 bg-gray-50 overflow-hidden"
      >
        <div className="container mx-auto flex flex-col md:flex-row items-center gap-12">
          {/* Left Image */}
          <motion.div
            className="md:w-1/2"
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <img
              src="https://img.freepik.com/free-photo/ecological-bag-grass_23-2148576673.jpg"
              alt="About Envisol Bio Plast"
              className="rounded-2xl shadow-lg w-full object-cover"
            />
          </motion.div>

          {/* Right Content */}
          <motion.div
            className="md:w-1/2 text-center md:text-left"
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800">
              About Snapshot
            </h2>

            <motion.div
              className="w-20 h-1 bg-green-600 my-6 mx-auto md:mx-0 rounded"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
              viewport={{ once: true }}
            ></motion.div>

            <motion.p
              className="text-base sm:text-lg md:text-xl text-gray-600 leading-relaxed"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
              viewport={{ once: true }}
            >
              We are committed to reshaping the future of plastics. Our products
              are designed to replace single-use plastic, reduce waste, and
              empower businesses to meet sustainability goals. With certified
              eco-friendly solutions, we help communities and industries make
              the shift to a cleaner, greener tomorrow.
            </motion.p>

            {/* CTA */}
            <motion.div
              className="mt-8"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
              viewport={{ once: true }}
            >
              <Link
                to="/about"
                className="inline-block bg-green-600 text-white px-6 py-3 rounded-lg shadow-md hover:bg-green-700 transition duration-300"
              >
                Learn More
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* HIGHLIGHTS SECTION */}
      <section
        id="highlights"
        className="py-20 px-6 md:px-16 lg:px-24 bg-green-50"
      >
        <div className="container mx-auto">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900">
            Key Highlights
          </h2>
          <div className="w-20 h-1 bg-green-600 my-6 rounded"></div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 mt-12">
            {highlights.map((item, index) => (
              <div
                key={index}
                className="group bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition duration-300 transform hover:-translate-y-2 flex flex-col items-center text-center"
              >
                {item.icon}
                <p className="text-base sm:text-lg font-medium text-gray-800 leading-snug">
                  {item.title}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCTS SECTION */}
      <section id="products" className="py-20 px-6 md:px-16 lg:px-24 bg-white">
        <div className="container mx-auto flex flex-col lg:flex-row items-center gap-12">
          {/* Right Image */}
          <motion.div
            className="lg:w-1/2"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            viewport={{ once: true }}
          >
            <img
              src="https://img.freepik.com/free-photo/ecology-bag-with-copy-space_23-2148576728.jpg"
              alt="Eco-friendly products"
              className="rounded-2xl shadow-lg w-full object-cover"
            />
          </motion.div>

          {/* Left Content */}
          <div className="lg:w-1/2">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900">
              Product Highlights
            </h2>
            <div className="w-20 h-1 bg-green-600 my-6 rounded"></div>

            <ul className="space-y-6 mt-8">
              {productsHighlights.map((item, index) => (
                <motion.li
                  key={index}
                  className="flex items-center gap-4 text-lg text-gray-700"
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  viewport={{ once: true }}
                >
                  <span className="flex items-center justify-center w-12 h-12 rounded-full bg-green-100 text-green-600 text-xl shadow-md">
                    {item.icon}
                  </span>
                  {item.text}
                </motion.li>
              ))}
            </ul>

            <motion.div
              className="mt-10"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              viewport={{ once: true }}
            >
              <Link
                to="/products"
                className="inline-block bg-green-600 text-white px-8 py-3 rounded-lg shadow-md hover:bg-green-700 transition duration-300"
              >
                👉 Explore All Products
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      <FeaturedProducts />

      {/* CTA SECTION */}
      <section
        id="cta"
        className="py-20 px-6 md:px-16 lg:px-24 bg-green-50 relative overflow-hidden"
      >
        {/* Floating background shapes */}
        <div className="absolute -top-10 -left-10 w-40 h-40 bg-green-200 rounded-full opacity-30 animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-56 h-56 bg-green-300 rounded-full opacity-20 animate-bounce"></div>

        <div className="relative container mx-auto text-center">
          <motion.h2
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            Join the movement towards a plastic-free future.
          </motion.h2>

          <motion.p
            className="mt-6 text-lg sm:text-xl text-gray-700 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Switch to{" "}
            <span className="font-semibold text-green-700">
              Envisol Bio Plast
            </span>{" "}
            today.
          </motion.p>

          <motion.div
            className="mt-10"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <Link
              to="/enquire"
              className="inline-block bg-green-600 text-white px-8 py-3 rounded-lg shadow-md hover:bg-green-700 transition duration-300"
            >
              Get Started
            </Link>
          </motion.div>
        </div>
      </section>
      <PopupModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
};

export default Home;
