// src/components/News.jsx
import React from 'react';
import { FaCalendarAlt } from 'react-icons/fa';

const newsList = [
  {
    title: "Swachh Bharat Abhiyan Drive",
    date: "25 August 2025",
    description: "A village-wide cleanliness campaign was successfully conducted involving school children and community volunteers.",
  },
  {
    title: "Free Health Camp Organized",
    date: "20 August 2025",
    description: "Over 200 villagers received free health check-ups and medicines at the government school ground.",
  },
  {
    title: "Rainwater Harvesting System Installed",
    date: "18 August 2025",
    description: "A new rainwater harvesting system has been installed at the Panchayat Bhavan to promote water conservation.",
  },
  {
    title: "Village Library Inaugurated",
    date: "15 August 2025",
    description: "A public library with over 1,000 books was inaugurated on Independence Day to promote reading habits among youth.",
  },
  {
    title: "Tree Plantation Drive Conducted",
    date: "12 August 2025",
    description: "Over 500 saplings were planted across the village to support green initiatives and combat climate change.",
  },
  {
    title: "Women’s Self-Help Group Workshop Held",
    date: "10 August 2025",
    description: "Local women attended a skill development workshop focusing on handicrafts and micro-business opportunities.",
  },
  {
    title: "Solar Street Lights Installed",
    date: "08 August 2025",
    description: "20 new solar-powered street lights were installed, improving safety and energy efficiency.",
  },
  {
    title: "Blood Donation Camp At Community Hall",
    date: "05 August 2025",
    description: "A voluntary blood donation camp collected over 80 units for the district hospital.",
  },
  {
    title: "Computer Literacy Program Launched",
    date: "01 August 2025",
    description: "A month-long training program for digital literacy has started for village youth and seniors.",
  },
  {
    title: "Mobile Medical Van Visits Weekly",
    date: "29 July 2025",
    description: "A government medical van now visits the village every Monday, providing basic health checkups.",
  },
  {
    title: "Farmers Attend Organic Farming Training",
    date: "26 July 2025",
    description: "Local farmers participated in a workshop on organic and sustainable farming practices.",
  },
  {
    title: "Water Tank Cleaning Drive Completed",
    date: "24 July 2025",
    description: "All public water storage tanks were cleaned and disinfected to ensure safe drinking water.",
  },
  {
    title: "New Anganwadi Center Opened",
    date: "20 July 2025",
    description: "A new Anganwadi center has been opened to provide nutrition and early education to children under 6.",
  },
  {
    title: "Village Market Renovated",
    date: "18 July 2025",
    description: "The local market has been upgraded with new stalls, roofing, and sanitation facilities.",
  },
  {
    title: "Yoga Day Celebrated with Enthusiasm",
    date: "21 June 2025",
    description: "Over 150 villagers participated in group yoga sessions on International Yoga Day.",
  },
  {
    title: "Drinking Water Pipeline Extended",
    date: "15 June 2025",
    description: "The drinking water supply network was expanded to cover the newly inhabited areas of the village.",
  },
  {
    title: "Educational Scholarship Announced",
    date: "10 June 2025",
    description: "Top-performing students from the government school will receive scholarships from a local NGO.",
  },
];

const page = () => {
  return (
    <section id="news" className="pt-30 py-16 md:pt-25 px-4 bg-gradient-to-br from-gray-800 via-slate-400 to-sky-200">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">📰 Latest News & Updates</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {newsList.map((item, idx) => (
            <div
              key={idx}
              className="bg-white/30 p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 border border-gray-400"
            >
              <h3 className="text-2xl font-semibold text-gray-800 mb-3">{item.title}</h3>

              <div className="flex items-center text-sm text-gray-500 mb-4">
                <FaCalendarAlt className="mr-2 text-blue-500" />
                <span>{item.date}</span>
              </div>

              <p className="text-gray-700 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default page;
