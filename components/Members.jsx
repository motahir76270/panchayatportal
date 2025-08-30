import React from 'react';
import Image from 'next/image';


const members = [
  {
    name: "Smt. Rekha Devi",
    role: "Sarpanch",
    photo: "https://randomuser.me/api/portraits/women/68.jpg",
  },
  {
    name: "Sh. Ramesh Kumar",
    role: "Deputy Sarpanch",
    photo: "https://randomuser.me/api/portraits/men/45.jpg",
  },
  {
    name: "Sh. Lakhan Lal",
    role: "Ward Member",
    photo: "https://randomuser.me/api/portraits/men/52.jpg",
  },
  {
    name: "Smt. Kamla Bai",
    role: "Ward Member",
    photo: "https://randomuser.me/api/portraits/women/39.jpg",
  },
  {
    name: "Sh. Harish Singh",
    role: "Ward Member",
    photo: "https://randomuser.me/api/portraits/men/33.jpg",
  },
];


const Members = () => {
  return (
    <section id="members" className="py-20 px-4 bg-none border-t-1 border-gray-400 rounded-sm ">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-extrabold text-center text-gray-800 mb-14">
          👥 Panchayat Members
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {members.map((member, index) => (
            <div
              key={index}
              className="bg-white/30 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 p-6 text-center border border-gray-100"
            >
              <img
                src={member.photo}
                alt={member.name}
                className="w-28 h-28 mx-auto mb-4 object-cover rounded-full border-4 border-sky-700 hover:scale-105 transition-transform duration-300"
              />
              <h3 className="text-xl font-semibold text-gray-800">{member.name}</h3>
              <p className="text-sm text-gray-500 mt-1">{member.role}</p>
              {/* Optional Badge */}
              {member.role === 'Sarpanch' && (
                <span className="mt-3 inline-block px-3 py-1 text-xs bg-orange-100 text-orange-600 rounded-full font-medium">
                  Chief Representative
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

   
   
    </section>
  );
};

export default Members;
