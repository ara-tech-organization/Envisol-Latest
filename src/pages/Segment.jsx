import React from "react";
import {
  FaBoxOpen,
  FaUtensils,
  FaSeedling,
  FaLeaf,
  FaMedkit,
  FaTrashAlt,
} from "react-icons/fa";

const segments = [
  {
    title: "Packaging",
    description:
      "Biodegradable bags offer eco-friendly packaging solutions, reducing plastic waste and promoting sustainability.",
    icon: <FaBoxOpen size={30} />,
  },
  {
    title: "Food Service",
    description:
      "Biodegradable cutlery and food packaging bags & films provide a sustainable alternative to single-use plastics in restaurants and catering services.",
    icon: <FaUtensils size={30} />,
  },
  {
    title: "Agriculture",
    description:
      "Biodegradable mulch films help control weed growth, conserve soil moisture, and improve crop yields, while minimizing environmental impact.",
    icon: <FaSeedling size={30} />,
  },
  {
    title: "Horticulture",
    description:
      "Biodegradable nursery bags promote sustainable gardening practices, reducing plastic waste and supporting plant growth.",
    icon: <FaLeaf size={30} />,
  },
  {
    title: "Medical",
    description:
      "Biodegradable autoclave biohazard bags are an eco-friendly alternative to traditional plastic, reducing waste and contributing to a sustainable future.",
    icon: <FaMedkit size={30} />,
  },
  {
    title: "Waste Management",
    description:
      "Biodegradable waste bags and compostable bins help facilitate proper waste disposal, encouraging composting and reducing landfill waste.",
    icon: <FaTrashAlt size={30} />,
  },
  {
    title: "Disposable Cutlery",
    description:
      "Biodegradable forks, spoons, and knives offer eco-friendly alternatives to single-use plastic utensils.",
    icon: <FaUtensils size={30} />, // ✅ replaced FaCutlery with FaUtensils
  },
];

const Segment = () => {
  return (
    <div className="container mx-auto px-6 md:px-20 lg:px-32 py-16">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800">
        Our Segments
      </h2>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {segments.map((seg, index) => (
          <div
            key={index}
            className="bg-white border rounded-xl shadow-md p-6 flex flex-col items-start gap-3 
                       transition-all duration-300 hover:shadow-lg hover:scale-105 hover:bg-green-50"
          >
            <div className="p-3 rounded-full bg-green-100 text-green-600">
              {seg.icon}
            </div>
            <h3 className="text-lg font-semibold text-gray-800">{seg.title}</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              {seg.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Segment;
