// src/components/Gallery.jsx
import React from 'react';
import Image from 'next/image';
import pic1 from '../assets/images/pic1.jpg'
import pic2 from '../assets/images/pic2.jpg'
import pic3 from '../assets/images/pic3.jpeg'
import pic4 from '../assets/images/pic4.webp'
import pic5 from '../assets/images/pic5.jpeg'
import pic6 from '../assets/images/pic6.avif'
import pic7 from '../assets/images/pic7.jpg'



const images = [
   pic1,
   pic2,
   pic3,
   pic4,
   pic5,
   pic6,
   pic7,
];

const Gallery = () => {
  return (
    <section id="gallery" className="py-12 px-4">
      <h2 className="text-3xl font-bold text-center mb-8">Photo Gallery</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-6xl mx-auto">
        {images.map((src, i) => (
          <Image key={i} src={src} alt={`Gallery ${i}`} className="rounded-md shadow-3xl w-80 h-60 object-cover hover:scale-110 hover:cursor-pointer mt-2" />
        ))}
      </div>
    </section>
  );
};

export default Gallery;
