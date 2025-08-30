
// src/components/Hero.jsx
import React from 'react';
import { FaDownload } from 'react-icons/fa';
import Image from 'next/image';
import people from "../assets/baner.png"

const Hero = () => {
  return (
    <section className="relative bg-white/30 border-1 border-gray-400 text-white py-20 px-6 md:px-16 rounded-3xl shadow-xl overflow-hidden">
      {/* Decorative background blob */}
      <div className="absolute -top-20 -right-20 w-96 h-96 bg-white opacity-10 blur-3xl rounded-full pointer-events-none z-0" />

      <div className="relative z-10 grid md:grid-cols-2 items-center gap-12">
        {/* Text Block */}
        <div>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight">
            Welcome to <span className="text-yellow-300">Longwala-Belance</span> Panchayat Portal
          </h1>
          <p className="text-lg md:text-xl mb-8 leading-relaxed text-green-100">
            Empowering rural communities through transparent governance, public engagement, and
            sustainable development initiatives.
          </p>
          <a
            href="https://drive.google.com/file/d/1lM8bT7WOizHtKScgcty3RARRpzzNfbNU/view?usp=sharing"
            download
            className="inline-flex items-center gap-3 bg-sky-600 text-green-900 font-semibold px-6 py-3 rounded-xl shadow-md hover:bg-yellow-600 transition duration-300"
          >
            <FaDownload className="text-lg" />
            Download Panchayat Details (PDF)
          </a>
        </div>

        <div>
          {/* <Image src={people} className='w-[20rem] md:w-140 h-100 rounded-xl object-cover ' /> */}
        </div>
      </div>
    </section>
  );
};

export default Hero;
