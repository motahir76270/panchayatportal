// src/components/About.jsx
import React from 'react';
import { FaUsers, FaAward, FaGlobeAsia, FaRecycle } from 'react-icons/fa';
import Image from 'next/image';
import pic from '../../assets/images/pic1.jpg'

const page = () => {
  return (
    <section id="about" className="pt-40 px-6 py-10 md:pt-25 md:px-4 lg:py-35 lg:px-20 bg-gradient-to-br from-gray-800 via-slate-400 to-sky-200">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* Text Content */}
        <div>
          <h2 className="text-4xl font-extrabold text-orange-500 mb-6 leading-tight">
            About Gram Panchayat Longwala
          </h2>

          <article className="text-gray-900 space-y-5 text-lg">
            <p>
              Located in the Pilibanga Tehsil of Hanumangarh, Rajasthan, <strong>Longwala</strong> is a
              model Gram Panchayat known for its forward-thinking development, citizen-focused services,
              and transparent governance.
            </p>

            <p>
              With a population of approximately 1,100 residents, the Panchayat has been recognized
              nationally for its digital transformation, public sanitation efforts, and successful
              implementation of welfare schemes.
            </p>

            <p>
              The Panchayat is committed to sustainable rural development by promoting education,
              healthcare, women empowerment, and eco-friendly infrastructure for future generations.
            </p>
          </article>

          {/* Key Highlights / Achievements */}
          <div className="mt-8 grid grid-cols-2 gap-6">
            <div className="flex items-center space-x-3">
              <FaUsers className="text-orange-500 text-2xl" />
              <span className="text-gray-800 font-semibold">1,100+ Residents</span>
            </div>
            <div className="flex items-center space-x-3">
              <FaAward className="text-orange-500 text-2xl" />
              <span className="text-gray-800 font-semibold">Nationally Recognized</span>
            </div>
            <div className="flex items-center space-x-3">
              <FaGlobeAsia className="text-orange-500 text-2xl" />
              <span className="text-gray-800 font-semibold">100% Digitally Enabled</span>
            </div>
            <div className="flex items-center space-x-3">
              <FaRecycle className="text-orange-500 text-2xl" />
              <span className="text-gray-800 font-semibold">Eco-Friendly Initiatives</span>
            </div>
          </div>
        </div>

        {/* Image / Visual */}
        <div className="relative group">
          <Image
            src={pic}
            alt="Gram Panchayat Longwala"
            className="rounded-xl shadow-xl w-full max-w-md object-cover ring-4 ring-orange-200 transition-transform duration-300 group-hover:scale-105"
          />
          {/* Optional overlay or badge */}
          <div className="absolute top-4 left-4 bg-orange-500 text-white text-xs px-3 py-1 rounded-full shadow-md">
            Since 1952
          </div>
        </div>
      </div>
    </section>
  );
};

export default page;
