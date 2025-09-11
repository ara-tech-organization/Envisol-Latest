import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import size1 from "../assets/01-size-cover.jpg";
import size2 from "../assets/02-size-cover.jpg";
import size3 from "../assets/03-size-cover.jpg";
import size4 from "../assets/04-size-cover.jpg";
import size5 from "../assets/05-size-cover.jpg";
import size6 from "../assets/06-size-cover.jpg";
// import size7 from "../assets/07-size-cover.jpg";
// import size8 from "../assets/08-size-cover.jpg";

const bagSizes = [
  { size: "10x12", img: size1 },
  { size: "11x13", img: size2 },
  { size: "12x14", img: size3 },
  { size: "13x16", img: size4 },
  { size: "14x16", img: size5 },
  { size: "16x20", img: size6 },
  // { size: "17x20", img: size7 },
  // { size: "20x24", img: size8 },
];


const products = [
  {
    title: "Biodegradable Carry Bags",
    desc: "Strong, reusable, and 100% compostable – the perfect replacement for harmful plastic bags.",
    img: "https://images.jdmagicbox.com/quickquotes/images_main/-ovj7n0fr.jpg",
  },
  {
    title: "Compostable Food Packaging",
    desc: "Cups, plates, trays, and boxes designed for the food & beverage industry. Safe, hygienic, and eco-friendly.",
    img: "https://images.jdmagicbox.com/quickquotes/images_main/-ovj7n0fr.jpg",
  },
  {
    title: "Eco-Friendly Cutlery & Straws",
    desc: "Durable alternatives to single-use plastic cutlery. Ideal for restaurants, events, and catering.",
    img: "https://images.jdmagicbox.com/quickquotes/images_main/-ovj7n0fr.jpg",
  },
  {
    title: "Agricultural Films",
    desc: "Bio-based mulch films that enhance farming productivity while reducing plastic waste.",
    img: "https://images.jdmagicbox.com/quickquotes/images_main/-ovj7n0fr.jpg",
  },
  {
    title: "Custom Bio-Plastic Solutions",
    desc: "Tailor-made products for businesses that want eco-friendly alternatives for packaging and branding.",
    img: "https://images.jdmagicbox.com/quickquotes/images_main/-ovj7n0fr.jpg",
  },
];

const Products = () => {
  const navigate = useNavigate();

  const handleEnquire = (productTitle) => {
    // Navigate to enquiry page with selected product as query param
    navigate(`/enquire?product=${encodeURIComponent(productTitle)}`);
  };

  return (
    <>
      <Helmet>
        <title>Products - Envisol Bio</title>
        <meta
          name="description"
          content="Explore our range of eco-friendly and sustainable products."
        />
      </Helmet>
      <section className="relative py-16 bg-gray-50">
        <div className="container mx-auto px-6 md:px-12 lg:px-20 text-center">
          {/* Heading */}
          <motion.h2
            className="text-3xl md:text-4xl font-bold text-gray-800"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Our Products
          </motion.h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            At Envisol Bio Plast, we offer a wide range of biodegradable and
            compostable solutions tailored for different industries.
          </p>

          {/* Products Grid */}
          <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((item, index) => (
              <motion.div
                key={index}
                className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden flex flex-col"
                whileHover={{ scale: 1.03 }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                {/* Image */}
                <div className="w-full aspect-square overflow-hidden">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-lg font-semibold text-gray-800">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-gray-600 text-sm flex-1">
                    {item.desc}
                  </p>

                  {/* Enquire Now Button */}
                  <button
                    onClick={() => handleEnquire(item.title)}
                    className="mt-6 bg-green-600 text-white px-5 py-2 rounded-lg font-medium shadow hover:bg-green-700 transition"
                  >
                    Enquire Now
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <section className="relative py-16 bg-gray-100">
        <div className="container mx-auto px-6 md:px-12 lg:px-20 text-center">
          {/* Heading */}
          <motion.h2
            className="text-3xl md:text-4xl font-bold text-gray-800"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Bag Sizes
          </motion.h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Choose the perfect bag size for your needs.
          </p>

          {/* Bag Sizes Grid */}
          <div className="mt-12 grid gap-10 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {bagSizes.map((item, index) => (
              <motion.div
                key={index}
                className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden flex flex-col items-center p-6"
                whileHover={{ scale: 1.05 }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                {/* Image */}
                <div className="w-32 h-32 mb-4">
                  <img
                    src={item.img}
                    alt={`Bag ${item.size}`}
                    className="w-full h-full object-contain"
                  />
                </div>

                {/* Size Name */}
                <h3 className="text-lg font-semibold text-gray-800">
                  {item.size}
                </h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Products;
