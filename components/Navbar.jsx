"use client"
// src/components/Navbar.jsx
import React ,{useState} from 'react';
import Link from 'next/link';

const Navbar = () => {
    const [activeTab,setActiveTab] = useState(false);
    const [mobileMenuOpen,setMobileMenuOpen] = useState(false);

    const item = [
      {name:'Home' ,tab:"/"},
      {name:'about' ,tab:"about"},
      {name:'contact' ,tab:"contact"},
      {name:'News/Update' ,tab:"/news"},
      {name:'projects' ,tab:"projects"},
      {name:'services' ,tab:"services"},
    ]

  return (
  
        <header className="fixed z-111 w-full bg-gradient-to-br from-sky-700 via-slate-600 to-sky-700 border-b-1 border-sky-600 shadow-2xl text-white ">
        <div className="container mx-auto px-4 md:py-2 flex justify-between items-center">
          <div className="flex items-center">
            <div className="bg-white p-2 rounded-full mr-3">
              <svg className="w-8 h-8 text-green-800" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                <path fillRule="evenodd" d="M4 4a2 2 0 00-2 2v4a2 2 0 002 2V6h10a2 2 0 00-2-2H4zm2 6a2 2 0 012-2h8a2 2 0 012 2v4a2 2 0 01-2 2H8a2 2 0 01-2-2v-4zm6 4a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"></path>
              </svg>
            </div>
            <div>
              <h1 className="text-sm md:text-xl font-bold">Gram Panchayat Longwala</h1>
              <p className="text-green-200 text-sm">Digital Mahima</p>
            </div>
          </div>
          
          {/* Mobile menu button */}
          <button 
            className="md:hidden  p-2 rounded-md text-white text-2xl focus:outline-none"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <svg className="wtab-13 h-13" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path>
            </svg>
          </button>
          

          <nav className="hidden md:flex space-x-2">
            { item.map((data , i) => (
              <button 
                key={i}
                className={`px-4 py-2 rounded-lg font-medium capitalize ${activeTab === data.name ? 'bg-sky-800' : 'hover:bg-sky-800'}`}
              >
                <Link href={data.tab} onClick={() => setActiveTab(data.name)}  > {data.name} </Link>
              </button>
            ))}
          </nav>
        </div>
        
      
        {mobileMenuOpen && (
          <nav className="md:hidden bg-white/30 px-4 py-2">
            <div className="flex flex-col space-y-2 justify-center items-center">
              { item.map((data , i) => (
                <button
                  key={i}
                  className={`px-4 py-2 rounded-lg font-medium text-left capitalize ${activeTab === data.tab ? 'bg-sky-800' : 'hover:bg-sky-800'}`}
                >
                   <Link href={data.tab}     onClick={() => {
                    setActiveTab(data.tab);
                    setMobileMenuOpen(false);
                  }} > {data.name} </Link>
                </button>
              ))}
            </div>
          </nav>
        )}
      </header>
 
  );
};

export default Navbar;
