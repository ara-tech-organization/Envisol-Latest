import React from "react";
import { motion } from "framer-motion";
import { FaLeaf, FaHandshake, FaLightbulb, FaGlobe } from "react-icons/fa";
import { Helmet } from "react-helmet-async";

const About = () => {
  return (
    <>
      <Helmet>
        <title>About Us - Envisol Bio</title>
        <meta
          name="description"
          content="Learn more about Envisol Bio and our commitment to sustainable solutions."
        />
      </Helmet>
      <section id="about" className="py-20 px-6 md:px-16 lg:px-24">
        <div className="relative rounded-3xl overflow-hidden shadow-2xl">
          {/* Background Image */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage:
                "url('https://img.freepik.com/free-photo/dishes-detergent-with-leaves_23-2148576712.jpg')",
            }}
          ></div>

          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-black/60"></div>

          {/* Content */}
          <motion.div
            className="relative z-10 text-center text-white px-6 py-20 md:py-28"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
              Who We Are
            </h2>
            <p className="text-base sm:text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
              Envisol Bio Plast was founded with one purpose – to replace
              harmful plastics with safe, sustainable, and biodegradable
              alternatives. By combining science with sustainability, we deliver
              products that decompose naturally and leave behind no toxic trace.
            </p>
          </motion.div>
        </div>
      </section>
      <section id="about" className="relative py-20 bg-green-50">
        <div className="container mx-auto px-6 md:px-16 lg:px-24">
          {/* Vision & Mission */}
          <div className="mt-12 grid md:grid-cols-2 gap-10">
            <motion.div
              className="bg-white shadow-lg rounded-2xl p-8 text-center border border-gray-100 hover:shadow-2xl transition"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h3 className="text-2xl font-semibold text-green-600">
                🌍 Our Vision
              </h3>
              <p className="mt-4 text-gray-600">
                To lead the world in sustainable plastic alternatives and
                contribute to a cleaner, healthier planet.
              </p>
            </motion.div>

            <motion.div
              className="bg-white shadow-lg rounded-2xl p-8 text-center border border-gray-100 hover:shadow-2xl transition"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <h3 className="text-2xl font-semibold text-green-600">
                💡 Our Mission
              </h3>
              <p className="mt-4 text-gray-600">
                To design, manufacture, and deliver eco-friendly plastic
                solutions that are practical, affordable, and accessible for
                businesses and individuals worldwide.
              </p>
            </motion.div>
          </div>

          {/* Values Section */}
          <motion.div
            className="mt-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
          >
            <h3 className="text-3xl font-semibold text-center text-green-700">
              Our Values
            </h3>

            <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {/* Sustainability */}
              <div className="flex flex-col items-center bg-white shadow-md p-6 rounded-xl hover:shadow-xl transition">
                <FaLeaf className="text-green-500 text-4xl mb-3" />
                <h4 className="font-semibold text-lg text-gray-800">
                  Sustainability First
                </h4>
                <p className="text-gray-600 text-center mt-2 text-sm">
                  Every product is designed to protect nature.
                </p>
              </div>

              {/* Trust */}
              <div className="flex flex-col items-center bg-white shadow-md p-6 rounded-xl hover:shadow-xl transition">
                <FaHandshake className="text-green-500 text-4xl mb-3" />
                <h4 className="font-semibold text-lg text-gray-800">
                  Trust & Transparency
                </h4>
                <p className="text-gray-600 text-center mt-2 text-sm">
                  Certified products you can rely on.
                </p>
              </div>

              {/* Innovation */}
              <div className="flex flex-col items-center bg-white shadow-md p-6 rounded-xl hover:shadow-xl transition">
                <FaLightbulb className="text-green-500 text-4xl mb-3" />
                <h4 className="font-semibold text-lg text-gray-800">
                  Innovation with Purpose
                </h4>
                <p className="text-gray-600 text-center mt-2 text-sm">
                  Solutions that balance strength with biodegradability.
                </p>
              </div>

              {/* Responsibility */}
              <div className="flex flex-col items-center bg-white shadow-md p-6 rounded-xl hover:shadow-xl transition">
                <FaGlobe className="text-green-500 text-4xl mb-3" />
                <h4 className="font-semibold text-lg text-gray-800">
                  Global Responsibility
                </h4>
                <p className="text-gray-600 text-center mt-2 text-sm">
                  Reducing pollution, one product at a time.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
      <section id="why-us" className="py-20 bg-gray-50">
        <div className="container mx-auto px-6 md:px-16 lg:px-24">
          <motion.div
            className="grid md:grid-cols-2 items-center gap-10"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            {/* Left Side: Content */}
            <div>
              <h3 className="text-3xl font-semibold text-green-700 mb-6">
                Why Businesses Choose Us
              </h3>
              <ul className="space-y-4 text-gray-700 text-lg">
                <li className="flex items-start gap-3">
                  <span className="text-green-600 text-xl">✔️</span>
                  <span>Industry-standard certifications</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-600 text-xl">✔️</span>
                  <span>Scalable solutions for B2B supply</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-600 text-xl">✔️</span>
                  <span>Customized designs for brands</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-600 text-xl">✔️</span>
                  <span>Reliable quality and delivery timelines</span>
                </li>
              </ul>
            </div>

            {/* Right Side: Image */}
            <motion.div
              className="w-full rounded-3xl overflow-hidden shadow-2xl"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
            >
              <img
                src="https://img.freepik.com/free-photo/business-team-working-office_1150-12320.jpg"
                alt="Business Collaboration"
                className="w-full h-full object-cover rounded-3xl"
              />
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default About;
