"use client";

import Image from 'next/image';

const partners = [
  { name: "DARPA", src: "/images/1200px-DARPA_Logo.png" },
  { name: "Lockheed Martin", src: "/images/Lockheed_Martin_logo_(2011–2022).svg.png" },
  { name: "Northrop Grumman", src: "/images/Northrop_Grumman_logo_blue-on-clear_2020.svg.png" },
  { name: "NVIDIA Defense", src: "/images/NVIDIA_logo.png" },
  { name: "US Army Research Lab", src: "/images/Mark_of_the_United_States_Army.svg.png" },
  { name: "NATO Innovation Hub", src: "/images/Flag_of_NATO.svg" }
];

export default function Partners() {
  return (
    <section className="py-20 bg-black border-t border-white/10">
      <div className="container mx-auto px-6 text-center">
        <p className="text-xs font-mono text-gray-500 uppercase tracking-[0.2em] mb-12">Trusted By Defense Leaders</p>
        
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24">
           {partners.map((partner, idx) => (
             <div key={idx} className="relative w-32 h-16 md:w-40 md:h-20 opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-500 flex items-center justify-center">
               <Image 
                 src={partner.src} 
                 alt={partner.name}
                 fill
                 className="object-contain"
               />
             </div>
           ))}
        </div>
      </div>
    </section>
  );
}
