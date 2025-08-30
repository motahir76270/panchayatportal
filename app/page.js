
"use client"
import About from "@/components/About";
import Footer from "@/components/Footer";
import Gallery from "@/components/Gallery";
import Hero from "@/components/Hero";
import Members from "@/components/Members";
import News from "@/components/News";
import Contact from "@/components/Contact";
import GramPanchayatWebsite from "@/components/demo";



export default function Home() {
  return (
    <>
    <div className="pt-30  px-5 bg-gradient-to-br from-gray-800 via-slate-400 to-sky-200"> 
      <Hero />
      <Gallery />
      <Members />
      <Contact />
     </div>
    </>
  );
}
