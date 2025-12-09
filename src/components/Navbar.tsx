"use client";

import Link from 'next/link';
import { motion } from 'framer-motion';

export default function Navbar() {
  const navLinks = [
    { name: 'Helmet OS', href: '#helmet-os' },
    { name: 'Threat Vision', href: '#threat-vision' },
    { name: 'Tactical Mapping', href: '#tactical-mapping' },
    { name: 'Integration Suite', href: '#integration' },
    { name: 'Defense Partners', href: '#partners' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 md:px-12 bg-black/80 backdrop-blur-md border-b border-white/10"
    >
      <div className="flex items-center">
        <Link href="/" className="text-xl font-light tracking-widest text-white font-sans">
          AegisVision <span className="font-bold">Systems</span>
        </Link>
      </div>

      <div className="hidden lg:flex items-center space-x-8">
        {navLinks.map((link) => (
          <Link
            key={link.name}
            href={link.href}
            className="text-xs font-medium tracking-widest text-gray-400 uppercase hover:text-white transition-colors duration-200"
          >
            {link.name}
          </Link>
        ))}
      </div>
      
      <div className="flex items-center gap-4">
        <button className="hidden md:block px-6 py-2 border border-white/20 text-xs font-bold uppercase tracking-widest text-white hover:bg-white hover:text-black transition-all">
          Request Access
        </button>
        
        {/* Mobile Menu Button Placeholder */}
        <div className="lg:hidden text-white cursor-pointer">
          <span className="uppercase text-xs tracking-widest border border-white/20 px-3 py-1">Menu</span>
        </div>
      </div>
    </motion.nav>
  );
}
