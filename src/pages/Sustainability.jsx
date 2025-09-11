import React from "react";
import { motion } from "framer-motion";
import { FaGlobe, FaRecycle, FaLeaf } from "react-icons/fa";
import { GiFactory } from "react-icons/gi";
import { MdVerified } from "react-icons/md";
import { Helmet } from "react-helmet-async";

const Sustainability = () => {
  return (
    <>
    <Helmet>
      <title>Sustainability - Envisol Bio</title>
      <meta
        name="description"
        content="Discover Envisol Bio's commitment to sustainability and eco-friendly practices."
      />
    </Helmet>
    <section className="relative py-20 px-6 md:px-16 lg:px-24 bg-white">
      <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Side - Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <h3 className="text-2xl font-semibold text-gray-800">
            Our Commitment to the Planet
          </h3>
          <p className="text-gray-600 leading-relaxed">
            Every year, millions of tons of plastic waste end up in oceans and
            landfills. At{" "}
            <span className="font-semibold">Envisol Bio Plast</span>, we are
            changing that story with products that safely return to the earth.
          </p>

          {/* Why Choose Bioplastics */}
          <div>
            <h4 className="text-xl font-semibold text-green-600 mb-4">
              Why Choose Bioplastics?
            </h4>
            <div className="grid sm:grid-cols-2 gap-4">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-3 p-4 bg-green-50 rounded-xl shadow-sm"
              >
                <FaGlobe className="text-green-600 text-xl" />
                <span>Reduces dependency on petroleum-based plastics</span>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-3 p-4 bg-green-50 rounded-xl shadow-sm"
              >
                <FaRecycle className="text-green-600 text-xl" />
                <span>100% biodegradable and compostable</span>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-3 p-4 bg-green-50 rounded-xl shadow-sm"
              >
                <GiFactory className="text-green-600 text-xl" />
                <span>Lower greenhouse gas emissions</span>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-3 p-4 bg-green-50 rounded-xl shadow-sm"
              >
                <FaLeaf className="text-green-600 text-xl" />
                <span>Safe for soil, water, and wildlife</span>
              </motion.div>
            </div>
          </div>

          {/* Impact Highlights */}
          <div>
            <h4 className="text-xl font-semibold text-green-600 mb-4">
              Impact Highlights
            </h4>
            <div className="space-y-3">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg"
              >
                <MdVerified className="text-green-600 text-xl" />
                <span>
                  Biodegrades within 180 days under composting conditions
                </span>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg"
              >
                <MdVerified className="text-green-600 text-xl" />
                <span>Made from renewable plant-based materials</span>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg"
              >
                <MdVerified className="text-green-600 text-xl" />
                <span>Contributes to a circular economy</span>
              </motion.div>
            </div>
          </div>

          {/* Educational Note */}
          <div className="bg-green-100 p-5 rounded-lg">
            <h4 className="text-lg font-semibold text-green-700 mb-2">
              Educational Note
            </h4>
            <p className="text-gray-700">
              <strong>Biodegradable</strong> means breaking down naturally.{" "}
              <strong>Compostable</strong> means turning into nutrient-rich
              compost that benefits the soil. At{" "}
              <span className="font-semibold">Envisol</span>, our products are
              both biodegradable & compostable.
            </p>
          </div>
        </motion.div>

        {/* Right Side - Image */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center"
        >
          <img
            src="https://img.freepik.com/free-photo/top-view-plastic-items-arrangement_23-2149439667.jpg?semt=ais_hybrid&w=740&q=80"
            alt="Sustainability"
            className="rounded-2xl shadow-lg max-w-md lg:max-w-full"
          />
        </motion.div>
      </div>
    </section>
    </>
  );
};

export default Sustainability;
