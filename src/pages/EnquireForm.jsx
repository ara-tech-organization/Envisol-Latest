import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";

export default function EnquireForm() {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const selectedProduct = queryParams.get("product") || "";

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phoneNumber: "",
    product: selectedProduct,
    message: "",
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setFormData((prev) => ({ ...prev, product: selectedProduct }));
  }, [selectedProduct]);

  // handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // submit form
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await axios.post(
        "https://schoolcommunication-gmdtekepd3g3ffb9.canadacentral-01.azurewebsites.net/api/postMSMSForm/bioPlastic02",
        {
          fullName: formData.fullName,
          phoneNumber: formData.phoneNumber,
          email: formData.email,
          Product: formData.product,
          Message: formData.message,
        },
        {
          headers: {
            Authorization: "Bearer 123",
            "Content-Type": "application/json",
          },
        }
      );

      toast.success("Enquiry submitted successfully!");
      setFormData({
        fullName: "",
        email: "",
        phoneNumber: "",
        product: "",
        message: "",
      });
    } catch (err) {
      console.error(err);
      toast.error("Failed to send enquiry. Try again!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Toaster for notifications */}
      <Toaster position="top-center" reverseOrder={false} />
      <section
        id="enquiry"
        className="py-20 px-6 md:px-16 lg:px-24 bg-green-50"
      >
        <div className="max-w-2xl mx-auto bg-white shadow-xl rounded-2xl p-8 md:p-10">
          <h2 className="text-2xl font-bold text-gray-900">Enquiry Form</h2>
          <p className="text-gray-600 mt-2 text-sm md:text-base">
            Looking for eco-friendly packaging or bulk solutions? Get in touch
            with us today.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Name"
              required
              className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email"
              required
              className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <input
              type="tel"
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleChange}
              placeholder="Phone Number"
              required
              className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
            />

            {/* Product Dropdown */}
            <select
              name="product"
              value={formData.product}
              onChange={handleChange}
              required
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
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows="4"
              placeholder="Message"
              className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 resize-none"
            ></textarea>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center bg-green-600 text-white font-semibold py-3 rounded-lg shadow-md hover:bg-green-700 transition disabled:opacity-60"
            >
              {loading ? (
                <span className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></span>
              ) : (
                "Send"
              )}
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
