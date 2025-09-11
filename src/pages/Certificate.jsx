import React from "react";
import { Helmet } from "react-helmet-async";
import certificate from "../assets/cer.jpg";

const CertificateSection = () => {
  return (
    <>
      <Helmet>
        <title>Certificate - Envisol Bio</title>
        <meta
          name="description"
          content="Explore the certifications and standards that validate our eco-friendly products."
        />
      </Helmet>

      <section className="py-16 px-6 md:px-16 lg:px-24 bg-gray-50 mt-10">
        <div className="max-w-4xl mx-auto flex justify-center items-center">
          <img
            src={certificate}
            alt="CPCB Certificate"
            className="w-full h-auto  object-contain rounded-xl"
          />
        </div>
      </section>
    </>
  );
};

export default CertificateSection;
