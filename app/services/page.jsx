// src/components/Services.jsx
import React from 'react';
import {
  FaWater,
  FaLeaf,
  FaClinicMedical,
  FaBook,
  FaHandHoldingHeart,
} from 'react-icons/fa';

const services = [
  {
    title: 'Clean Water Supply',
    icon: <FaWater className="text-white text-2xl" />,
    desc: 'Regular maintenance of water tanks and pipelines for 24/7 water availability.',
  },
  {
    title: 'Sanitation & Cleanliness',
    icon: <FaLeaf className="text-white text-2xl" />,
    desc: 'Weekly cleanliness drives under Swachh Bharat Abhiyan and waste management.',
  },
  {
    title: 'Health Checkups',
    icon: <FaClinicMedical className="text-white text-2xl" />,
    desc: 'Monthly health camps and mobile clinics organized by local PHC.',
  },
  {
    title: 'Education Support',
    icon: <FaBook className="text-white text-2xl" />,
    desc: 'Scholarships and free study materials to support rural students.',
  },
  {
    title: 'Welfare Schemes',
    icon: <FaHandHoldingHeart className="text-white text-2xl" />,
    desc: 'Assistance for widows, senior citizens, and BPL families via state/national schemes.',
  },
];

const Services = () => {
  return (
    <section id="services" className="pt-35 md:py-28 px-4 bg-gradient-to-br from-gray-800 via-slate-400 to-sky-200">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-14">🌟 Our Services</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {services.map((s, i) => (
            <div
              key={i}
              className="group bg-white/30 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 p-8 text-center border border-gray-400 hover:border-orange-500"
            >
              <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center rounded-full bg-orange-500 group-hover:scale-110 transition-transform duration-300">
                {s.icon}
              </div>

              <h3 className="text-xl font-semibold text-gray-800 mb-3">{s.title}</h3>
              <p className="text-gray-600 leading-relaxed text-sm">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
