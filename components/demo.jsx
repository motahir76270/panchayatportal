import React, { useState } from 'react';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaUser, FaCalendarAlt, FaFacebook, FaTwitter, FaInstagram, FaYoutube } from 'react-icons/fa';

const GramPanchayatWebsite = () => {
  // Sample data for the website
  const [panchayatInfo] = useState({
    name: "Gram Panchayat Longwala",
    about: "Gram Panchayat Longwala is a progressive village council dedicated to the development and welfare of our community. We focus on digital initiatives, infrastructure development, and social welfare programs to improve the quality of life for all residents.",
    contact: {
      phone1: "+91 82081 30631",
      phone2: "+91 82101 30631",
      email: "info@longwalapanchayat.gov.in",
      address: "Longwala Village, Rajasthan, India"
    },
    socialMedia: {
      facebook: "https://facebook.com/longwalapanchayat",
      twitter: "https://twitter.com/longwalapanchayat",
      instagram: "https://instagram.com/longwalapanchayat",
      youtube: "https://youtube.com/longwalapanchayat"
    }
  });

  const [gallery] = useState([
    { id: 1, src: "https://images.unsplash.com/photo-1581578021517-5d87abfc52c1?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80", alt: "Village Development" },
    { id: 2, src: "https://images.unsplash.com/photo-1599006500244-5b95e397202e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80", alt: "Community Meeting" },
    { id: 3, src: "https://images.unsplash.com/photo-1591699237309-40b4de100f91?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80", alt: "Village Landscape" },
    { id: 4, src: "https://images.unsplash.com/photo-1581578021517-5d87abfc52c1?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80", alt: "Digital Initiative" },
    { id: 5, src: "https://images.unsplash.com/photo-1599006500244-5b95e397202e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80", alt: "Children's Program" }
  ]);

  const [news] = useState([
    {
      id: 1,
      title: "Digital Literacy Program Launch",
      date: "December 15, 2024",
      content: "Gram Panchayat Longwala has launched a new digital literacy program to empower villagers with technology skills. The program will run every weekend at the community center."
    },
    {
      id: 2,
      title: "Clean Water Initiative Completed",
      date: "November 28, 2024",
      content: "The new water purification plant is now operational, providing clean drinking water to all households in Longwala. This marks a significant milestone in our village development."
    }
  ]);

  const [members] = useState([
    { id: 1, name: "Shri Sunil Kumar Kranti", position: "Sarpanch", phone: "+91 98765 43210", honor: "Best Sarpanch of Rajasthan, Honored by President" },
    { id: 2, name: "Smt. Rajeshwari Devi", position: "Up-Sarpanch", phone: "+91 97654 32109" },
    { id: 3, name: "Shri Mohan Lal", position: "Panchayat Member", phone: "+91 96543 21098" },
    { id: 4, name: "Smt. Geeta Sharma", position: "Panchayat Member", phone: "+91 95432 10987" },
    { id: 5, name: "Shri Ramesh Kumar", position: "Panchayat Member", phone: "+91 94321 09876" }
  ]);

  const [beforeAfter] = useState({
    before: "https://images.unsplash.com/photo-1548013142-9dd4281f5233?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
    after: "https://images.unsplash.com/photo-1581578021517-5d87abfc52c1?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80"
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-amber-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-green-600 to-green-800 text-white py-4 px-6 shadow-md">
        <div className="container mx-auto flex flex-col md:flex-row justify-between items-center">
          <h1 className="text-2xl md:text-3xl font-bold mb-2 md:mb-0">{panchayatInfo.name}</h1>
          <div className="flex items-center space-x-4">
            <span className="text-sm md:text-md">Digital Initiative</span>
            <div className="bg-white text-green-700 px-3 py-1 rounded-full text-sm font-semibold">
              Digital Mahima
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-12 px-6 bg-gradient-to-r from-green-600 to-green-800 text-white">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Welcome to {panchayatInfo.name}</h2>
          <p className="text-xl max-w-3xl mx-auto">Transforming rural India through digital innovation and community development</p>
          <div className="mt-6 flex flex-col md:flex-row justify-center items-center space-y-4 md:space-y-0 md:space-x-6">
            <div className="flex items-center">
              <FaPhone className="mr-2" />
              <span>{panchayatInfo.contact.phone1}</span>
            </div>
            <div className="flex items-center">
              <FaPhone className="mr-2" />
              <span>{panchayatInfo.contact.phone2}</span>
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-8">
        {/* About Section */}
        <section className="mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-green-800 mb-6 text-center">About Our Panchayat</h2>
          <div className="bg-white rounded-lg shadow-md p-6">
            <p className="text-gray-700 text-lg">{panchayatInfo.about}</p>
          </div>
        </section>

        {/* Before/After Section */}
        <section className="mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-green-800 mb-6 text-center">Transformation</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="text-center">
              <h3 className="text-xl font-semibold text-red-600 mb-4">BEFORE</h3>
              <img src={beforeAfter.before} alt="Before development" className="w-full h-64 object-cover rounded-lg shadow-md" />
              <p className="mt-2 text-gray-600">Our village before development initiatives</p>
            </div>
            <div className="text-center">
              <h3 className="text-xl font-semibold text-green-600 mb-4">AFTER</h3>
              <img src={beforeAfter.after} alt="After development" className="w-full h-64 object-cover rounded-lg shadow-md" />
              <p className="mt-2 text-gray-600">Our village after development initiatives</p>
            </div>
          </div>
        </section>

        {/* Photo Gallery */}
        <section className="mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-green-800 mb-6 text-center">Photo Gallery</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {gallery.map((image) => (
              <div key={image.id} className="overflow-hidden rounded-lg shadow-md transition-transform duration-300 hover:scale-105">
                <img 
                  src={image.src} 
                  alt={image.alt} 
                  className="w-full h-64 object-cover"
                />
                <div className="p-4 bg-white">
                  <p className="text-gray-700 text-center">{image.alt}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* News & Updates */}
        <section className="mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-green-800 mb-6 text-center">News & Updates</h2>
          <div className="space-y-6">
            {news.map((item) => (
              <div key={item.id} className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-xl font-semibold text-green-700 mb-2">{item.title}</h3>
                <div className="flex items-center text-gray-500 mb-3">
                  <FaCalendarAlt className="mr-2" />
                  <span>{item.date}</span>
                </div>
                <p className="text-gray-700">{item.content}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Panchayat Members */}
        <section className="mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-green-800 mb-6 text-center">Panchayat Members</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {members.map((member) => (
              <div key={member.id} className="bg-white rounded-lg shadow-md p-6 text-center">
                <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-green-200 flex items-center justify-center">
                  <FaUser className="text-4xl text-green-700" />
                </div>
                <h3 className="text-xl font-semibold text-green-700">{member.name}</h3>
                <p className="text-gray-600 mb-2">{member.position}</p>
                <p className="text-gray-500">{member.phone}</p>
                {member.honor && (
                  <div className="mt-3 p-2 bg-yellow-100 rounded-lg">
                    <p className="text-sm text-yellow-800">{member.honor}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Contact Information */}
        <section className="mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-green-800 mb-6 text-center">Contact Us</h2>
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col items-center text-center">
                <FaPhone className="text-3xl text-green-700 mb-3" />
                <h3 className="text-lg font-semibold mb-2">Phone Numbers</h3>
                <p className="text-gray-700">{panchayatInfo.contact.phone1}</p>
                <p className="text-gray-700">{panchayatInfo.contact.phone2}</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <FaEnvelope className="text-3xl text-green-700 mb-3" />
                <h3 className="text-lg font-semibold mb-2">Email</h3>
                <p className="text-gray-700">{panchayatInfo.contact.email}</p>
              </div>
              <div className="flex flex-col items-center text-center md:col-span-2">
                <FaMapMarkerAlt className="text-3xl text-green-700 mb-3" />
                <h3 className="text-lg font-semibold mb-2">Address</h3>
                <p className="text-gray-700">{panchayatInfo.contact.address}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Social Media Links */}
        <section className="mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-green-800 mb-6 text-center">Follow Us</h2>
          <div className="flex justify-center space-x-8">
            <a href={panchayatInfo.socialMedia.facebook} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 transition-colors">
              <FaFacebook className="text-4xl" />
            </a>
            <a href={panchayatInfo.socialMedia.twitter} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-600 transition-colors">
              <FaTwitter className="text-4xl" />
            </a>
            <a href={panchayatInfo.socialMedia.instagram} target="_blank" rel="noopener noreferrer" className="text-pink-600 hover:text-pink-800 transition-colors">
              <FaInstagram className="text-4xl" />
            </a>
            <a href={panchayatInfo.socialMedia.youtube} target="_blank" rel="noopener noreferrer" className="text-red-600 hover:text-red-800 transition-colors">
              <FaYoutube className="text-4xl" />
            </a>
          </div>
          <p className="text-center mt-4 text-gray-600">Follow our digital initiatives and stay updated with village development</p>
        </section>
      </div>

      {/* Footer */}
      <footer className="bg-green-800 text-white py-8 px-6">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <h3 className="text-xl font-bold">{panchayatInfo.name}</h3>
              <p className="text-green-200">Digital Mahima Initiative</p>
            </div>
            <div className="flex space-x-4">
              <a href={panchayatInfo.socialMedia.facebook} target="_blank" rel="noopener noreferrer" className="text-white hover:text-green-200 transition-colors">
                <FaFacebook className="text-2xl" />
              </a>
              <a href={panchayatInfo.socialMedia.twitter} target="_blank" rel="noopener noreferrer" className="text-white hover:text-green-200 transition-colors">
                <FaTwitter className="text-2xl" />
              </a>
              <a href={panchayatInfo.socialMedia.instagram} target="_blank" rel="noopener noreferrer" className="text-white hover:text-green-200 transition-colors">
                <FaInstagram className="text-2xl" />
              </a>
              <a href={panchayatInfo.socialMedia.youtube} target="_blank" rel="noopener noreferrer" className="text-white hover:text-green-200 transition-colors">
                <FaYoutube className="text-2xl" />
              </a>
            </div>
          </div>
          <div className="mt-6 pt-6 border-t border-green-700 text-center text-sm text-green-200">
            <p>&copy; {new Date().getFullYear()} {panchayatInfo.name}. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default GramPanchayatWebsite;