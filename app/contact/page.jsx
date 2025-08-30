"use client" 

// src/components/Contact.jsx
import React from 'react';
import { FaPhoneAlt, FaEnvelope, FaMapMarkedAlt } from 'react-icons/fa';

const page = () => {
  return (
    <section id="contact" className="py-20 px-4 bg-gradient-to-br from-gray-800 via-slate-400 to-sky-200">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl font-extrabold text-gray-800 mb-12">📞 Contact Us</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {/* Phone */}
          <div className="bg-white/40 p-6 rounded-xl shadow hover:shadow-lg transition">
            <FaPhoneAlt className="text-orange-500 text-3xl mx-auto mb-3" />
            <h3 className="text-lg font-semibold mb-1">Phone</h3>
            <p className="text-gray-600">+91-1281789492</p>
          </div>

          {/* Email */}
          <div className="bg-white/40 p-6 rounded-xl shadow hover:shadow-lg transition">
            <FaEnvelope className="text-orange-500 text-3xl mx-auto mb-3" />
            <h3 className="text-lg font-semibold mb-1">Email</h3>
            <p className="text-gray-600">rampura.panchayat@gov.in</p>
          </div>

          {/* Location */}
          <div className="bg-white/40 p-6 rounded-xl shadow hover:shadow-lg transition">
            <FaMapMarkedAlt className="text-orange-500 text-3xl mx-auto mb-3" />
            <h3 className="text-lg font-semibold mb-1">Location</h3>
            <p className="text-gray-600">Longwala, Hanumangarh, Rajasthan</p>
          </div>
        </div>

        {/* Map Embed */}
        <div className="w-full h-80 rounded-xl overflow-hidden shadow-lg">
          <iframe
            title="Location Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3493.2803211506397!2d74.5921090751221!3d29.648133975128622!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39116f573ee155fb%3A0xe42dd3a7c7bb648e!2sLongwala%2C%20Rajasthan%20335103!5e0!3m2!1sen!2sin!4v1693992738761!5m2!1sen!2sin"
            width="100%"
            height="100%"
            allowFullScreen=""
            loading="lazy"
            className="border-0"
          ></iframe>
        </div>
      </div>
    </section>
  );
};

export default page;
