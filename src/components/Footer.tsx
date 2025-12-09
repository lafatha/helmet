"use client";

import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="py-12 bg-black border-t border-white/10 text-white">
      <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-6">
        
        {/* Left: Logo */}
        <div className="text-lg font-light tracking-widest uppercase">
          AegisVision <span className="font-bold">Systems</span>
        </div>
        
        {/* Middle: Links */}
        <div className="flex gap-8 text-xs font-mono text-gray-500 uppercase tracking-wider">
           <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
           <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
           <Link href="#" className="hover:text-white transition-colors">Security Compliance</Link>
        </div>
        
        {/* Right: Copyright */}
        <div className="text-xs text-gray-600 font-mono">
           © 2025 AegisVision Systems. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
