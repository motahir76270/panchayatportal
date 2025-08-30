// src/components/Footer.jsx
import React from 'react';
import { FaFacebookF, FaTwitter, FaInstagram ,FaPinterest } from 'react-icons/fa';
import { FaLinkedinIn } from "react-icons/fa";

const Footer = () => {

    const aboutPanchayat = {
    name: "Gram Panchayat Longwala-Belance",
    description: "Longwala-Belance is a progressive gram panchayat located in Sri Ganganagar district of Rajasthan. Our panchayat serves a population of over 5,000 residents across 8 villages. We are committed to sustainable development, transparency in governance, and improving the quality of life for all our residents through various initiatives in education, healthcare, infrastructure, and agriculture.",
    established: "1962",
    villages: "8",
    population: "5,200+"
  };

  return (
        <footer className="bg-gradient-to-br from-gray-800 via-slate-900 to-sky-900 text-white py-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-4">{aboutPanchayat.name}</h3>
              <p className="text-green-200 mb-2">Village & Post: Longwala-Belance</p>
              <p className="text-green-200 mb-2">Tehsil: Sri Vijaynagar, District: Sri Ganganagar</p>
              <p className="text-green-200">Rajasthan - 335704</p>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li><a href="https://www.behance.net/about?tracking_source=footer_static_gallery" target='#' className="text-green-200 hover:text-white">About Behance</a></li>
                <li><a href="https://portfolio.adobe.com/" target='#' className="text-green-200 hover:text-white">Adobe Portfolio</a></li>
                <li><a href="#" target='#' className="text-green-200 hover:text-white">Download the App</a></li>
                <li><a href="https://www.behance.net/blog?tracking_source=footer_static_gallery" target='#' className="text-green-200 hover:text-white"> Blog </a></li>
                <li><a href="https://www.adobe.com/careers.html" target='#' className="text-green-200 hover:text-white"> Careers </a></li>
                <li><a href="https://help.behance.net/hc/en-us" target='#' className="text-green-200 hover:text-white"> Help Center </a></li>
                <li><a href="https://help.behance.net/hc/en-us/requests/new?ticket_form_id=4164" target='#' className="text-green-200 hover:text-white"> Contact Us </a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4">Connect With Us</h3>
              <div className="flex space-x-4 mb-4">
                <a href="https://www.facebook.com/Behance" target='#' className="bg-green-800 w-10 h-10 rounded-full flex items-center justify-center hover:bg-green-700">
                  <FaFacebookF />
                </a>
                <a href="https://x.com/behance" target='#' className="bg-green-800 w-10 h-10 rounded-full flex items-center justify-center hover:bg-green-700">
                  <FaTwitter />
                </a>
                <a href="https://www.instagram.com/behance" target='#' className="bg-green-800 w-10 h-10 rounded-full flex items-center justify-center hover:bg-green-700">
                 <FaInstagram />
                </a>
                <a href="/https://www.linkedin.com/company/behance-inc-/" target='#' className="bg-green-800 w-10 h-10 rounded-full flex items-center justify-center hover:bg-green-700">
                  <FaLinkedinIn />
                </a>
                <a href="https://in.pinterest.com/behance/" target='#' className="bg-green-800 w-10 h-10 rounded-full flex items-center justify-center hover:bg-green-700">
                  <FaPinterest />
                </a>

              </div>
              <p className="text-green-200">Email: longwala-belance.panchayat@rajasthan.gov.in</p>
            </div>
          </div>
          
          <div className="border-t border-green-800 mt-8 pt-6 text-center text-green-200">
            <p>© 2023 Gram Panchayat Longwala-Belance. All rights reserved.</p>
          </div>
        </div>
      </footer>
  );
};

export default Footer;
