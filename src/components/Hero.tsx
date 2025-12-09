"use client";

import { motion } from 'framer-motion';
import { ChevronRight, Crosshair, Map, ShieldAlert, Wifi } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative w-full h-screen min-h-[800px] overflow-hidden bg-black text-white flex items-center justify-center">
      {/* Background Image / Simulation */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/60 z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black z-10" />
        
        {/* Placeholder for Cinematic Soldier Image */}
        {/* In a real project, this would be a high-res image or video */}
        <video 
          className="absolute inset-0 w-full h-full object-cover opacity-80 grayscale contrast-125"
          autoPlay 
          loop 
          muted 
          playsInline
        >
           <source src="/images/videos.mp4" type="video/mp4" />
        </video>
        
        {/* AR HUD Overlay */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          {/* Grid */}
          <div className="w-full h-full bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:50px_50px]" />
          
          {/* Animated Scanning Line */}
          <motion.div 
            initial={{ top: "0%" }}
            animate={{ top: "100%" }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            className="absolute left-0 w-full h-[1px] bg-cyan-500/30 shadow-[0_0_15px_rgba(6,182,212,0.5)]"
          />

          {/* HUD Elements */}
          <motion.div 
            className="absolute top-[20%] right-[15%] p-2 border-l border-cyan-500/50 text-cyan-500/80 text-[10px] uppercase tracking-widest font-mono hidden md:block"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <div className="flex items-center gap-2 mb-1"><Crosshair size={12}/> Target Lock: Acquired</div>
            <div>Dist: 142m // Wind: 4m/s NW</div>
          </motion.div>

          <motion.div 
            className="absolute bottom-[30%] left-[10%] p-2 border-r border-red-500/50 text-red-500/80 text-[10px] uppercase tracking-widest font-mono hidden md:block"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 4, repeat: Infinity, delay: 1 }}
          >
            <div className="flex items-center gap-2 mb-1"><ShieldAlert size={12}/> Threat Detected</div>
            <div>Probability: 89% // Sector 4</div>
          </motion.div>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-20 container mx-auto px-6 text-center mt-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="inline-block mb-4 border border-white/20 bg-white/5 backdrop-blur-sm px-4 py-1 rounded-full"
        >
          <span className="text-[10px] md:text-xs font-bold tracking-[0.2em] uppercase text-white">Operational View: Real Usage Preview</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="text-5xl md:text-8xl font-medium tracking-tighter text-white mb-6"
        >
          See Beyond The <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40">Battlespace</span>
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto font-light tracking-wide mb-10"
        >
          AI-Enhanced Military Vision for Threat Prediction, Navigation, and Tactical Advantage.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <button className="w-full sm:w-auto px-8 py-4 bg-[#1a1a1a] text-white border border-gray-700 font-bold uppercase tracking-widest text-sm hover:bg-gray-800 transition-all flex items-center justify-center gap-3 group">
            Deploy Demo
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-cyan-400" />
          </button>
          
           <button className="w-full sm:w-auto px-8 py-4 border border-white/30 text-white font-bold uppercase tracking-widest text-sm hover:bg-white/10 transition-all backdrop-blur-sm">
            Technical Specifications
          </button>
        </motion.div>
      </div>
      
      {/* Decorative Bottom Fade */}
      <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-black via-black/80 to-transparent z-20" />
    </section>
  );
}
