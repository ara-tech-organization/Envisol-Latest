import { useState } from "react";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import { Helmet } from "react-helmet-async";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    fullName: "",
    EmailorphoneNo: "",
    CompanyName: "",
    Message: "",
  });

  const [loading, setLoading] = useState(false);

  // Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await axios.post(
        "https://schoolcommunication-gmdtekepd3g3ffb9.canadacentral-01.azurewebsites.net/api/postMSMSForm/bioPlastic01",
        formData,
        {
          headers: {
            Authorization: `Bearer 123`,
            "Content-Type": "application/json",
          },
        }
      );

      if (response.status === 200 || response.status === 201) {
        toast.success("Message sent successfully 🎉");
        setFormData({
          fullName: "",
          EmailorphoneNo: "",
          CompanyName: "",
          Message: "",
        });
      } else {
        toast.error("Something went wrong, please try again ❌");
      }
    } catch (error) {
      toast.error("Failed to send message 🚨");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Contact Us - Envisol Bio</title>
        <meta
          name="description"
          content="Get in touch with Envisol Bio for eco-friendly packaging solutions."
        />
      </Helmet>

      {/* Toaster for notifications */}
      <Toaster position="top-center" reverseOrder={false} />

      <section
        id="contact"
        className="py-20 px-6 md:px-16 lg:px-24 bg-green-50 relative"
      >
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          {/* Left Side - Contact Info + Map */}
          <div className="space-y-8">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
              Contact Us
            </h2>
            <p className="text-lg text-gray-700">
              Let’s Build a Greener Future Together 🌿
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-3 text-gray-700">
                <FaMapMarkerAlt className="text-green-600 text-xl" />
                <span>
                  Envisol bioplast Pvt
                  <br />
                  Shed No2, Sidco industrial estate, NK road
                  <br />
                  Thanjavur - 613006
                </span>
              </div>

              <div className="flex items-center gap-3 text-gray-700">
                <FaPhoneAlt className="text-green-600 text-xl" />
                <div className="flex flex-col">
                  <a href="tel:+919345751819" className="hover:text-green-600">
                    +91 9345751819
                  </a>
                  <a href="tel:+917339285437" className="hover:text-green-600">
                    +91 7339285437
                  </a>
                  <a href="tel:+916369159374" className="hover:text-green-600">
                    +91 6369159374
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3 text-gray-700">
                <FaEnvelope className="text-green-600 text-xl" />
                <a
                  href="mailto:envisolbioplast@gmail.com"
                  className="hover:text-green-600"
                >
                  envisolbioplast@gmail.com
                </a>
              </div>
            </div>

            {/* Map */}
            <div className="w-full h-64 rounded-lg overflow-hidden shadow-lg">
              <iframe
                title="Google Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3912.5537612147325!2d79.1333!3d10.7867!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3baab9c90f0f!2sThanjavur!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
              ></iframe>
            </div>
          </div>

          {/* Right Side - Form */}
          <div className="bg-white shadow-lg rounded-2xl p-8">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Contact Form
            </h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Looking for eco-friendly packaging or bulk solutions? Get in touch
              with us today.
            </p>

            <form className="space-y-4" onSubmit={handleSubmit}>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Name"
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500"
              />
              <input
                type="text"
                name="EmailorphoneNo"
                value={formData.EmailorphoneNo}
                onChange={handleChange}
                placeholder="Email or Phone"
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500"
              />
              <input
                type="text"
                name="CompanyName"
                value={formData.CompanyName}
                onChange={handleChange}
                placeholder="Company Name"
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500"
              />
              <textarea
                rows="4"
                name="Message"
                value={formData.Message}
                onChange={handleChange}
                placeholder="Message"
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500"
              ></textarea>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-green-600 text-white py-3 rounded-lg font-medium hover:bg-green-700 transition duration-300 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {loading ? "Sending..." : "Send"}
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
