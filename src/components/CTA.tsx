"use client";

import { ChevronRight } from 'lucide-react';

export default function CTA() {
  return (
    <section className="py-32 bg-gradient-to-b from-black to-zinc-900 text-center relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.03),transparent_70%)]" />
      
      <div className="container mx-auto px-6 relative z-10">
        <h2 className="text-4xl md:text-6xl font-bold tracking-tighter text-white mb-8">
          Field-Test the Future of <br />
          <span className="text-white">Battlefield Intelligence</span>
        </h2>
        
        <div className="flex flex-col items-center justify-center gap-6">
          <button className="px-10 py-5 bg-white text-black font-bold uppercase tracking-widest text-sm hover:bg-gray-200 transition-all flex items-center gap-3">
            Request Deployment Access
            <ChevronRight className="w-4 h-4" />
          </button>
          
          <p className="text-xs text-gray-500 font-mono uppercase tracking-widest">
            Restricted military technology. Verification required.
          </p>
        </div>
      </div>
    </section>
  );
}
