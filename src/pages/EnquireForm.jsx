import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

export default function EnquireForm() {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const selectedProduct = queryParams.get("product") || "";

  const [product, setProduct] = useState(selectedProduct);

  useEffect(() => {
    setProduct(selectedProduct);
  }, [selectedProduct]);

  return (
    <section id="enquiry" className="py-20 px-6 md:px-16 lg:px-24 bg-green-50">
      <div className="max-w-2xl mx-auto bg-white shadow-xl rounded-2xl p-8 md:p-10">
        <h2 className="text-2xl font-bold text-gray-900">Enquiry Form</h2>
        <p className="text-gray-600 mt-2 text-sm md:text-base">
          Looking for eco-friendly packaging or bulk solutions? Get in touch
          with us today.
        </p>

        <form className="mt-6 space-y-5">
          <input
            type="text"
            placeholder="Name"
            className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          <input
            type="email"
            placeholder="Email"
            className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          <input
            type="tel"
            placeholder="Phone Number"
            className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
          />

          {/* Product Dropdown */}
          <select
            value={product}
            onChange={(e) => setProduct(e.target.value)}
            className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 appearance-none"
          >
            <option value="">Select Product</option>
            <option value="Biodegradable Carry Bags">
              Biodegradable Carry Bags
            </option>
            <option value="Compostable Food Packaging">
              Compostable Food Packaging
            </option>
            <option value="Eco-Friendly Cutlery & Straws">
              Eco-Friendly Cutlery & Straws
            </option>
            <option value="Agricultural Films">Agricultural Films</option>
            <option value="Custom Bio-Plastic Solutions">
              Custom Bio-Plastic Solutions
            </option>
          </select>

          <textarea
            rows="4"
            placeholder="Message"
            className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 resize-none"
          ></textarea>

          <button
            type="submit"
            className="w-full bg-green-600 text-white font-semibold py-3 rounded-lg shadow-md hover:bg-green-700 transition"
          >
            Send
          </button>
        </form>
      </div>
    </section>
  );
}
