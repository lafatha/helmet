"use client";

import { motion } from 'framer-motion';
import { Eye, Layers, Wifi, Zap } from 'lucide-react';

const cards = [
  {
    title: "Predictive Enemy Tracking",
    desc: "Occlusion-aware enemy prediction powered by multi-frame spatial inference.",
    icon: <Eye className="w-6 h-6 text-cyan-400" />,
    stats: "98% Accuracy"
  },
  {
    title: "Building Penetration Maps",
    desc: "Real-time environment reconstruction from thermal, acoustic, and inertial data.",
    icon: <Layers className="w-6 h-6 text-cyan-400" />,
    stats: "ISO-Compliant"
  },
  {
    title: "360° Situational Overlay",
    desc: "An AI-curated operational overlay delivering full-domain awareness.",
    icon: <Wifi className="w-6 h-6 text-cyan-400" />,
    stats: "Full Sphere"
  },
  {
    title: "Combat Navigation Graph",
    desc: "Dynamic route selection optimized for cover density and exposure minimization.",
    icon: <Zap className="w-6 h-6 text-cyan-400" />,
    stats: "Live Pathing"
  }
];

export default function ThreatVision() {
  return (
    <section className="py-24 bg-[#050505] overflow-hidden border-y border-white/5">
      <div className="container mx-auto px-6 mb-12">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6">
          <div>
            <h2 className="text-3xl md:text-5xl font-medium text-white mb-2 tracking-tighter">Threat Vision OS</h2>
            <p className="text-gray-400 font-mono text-sm uppercase tracking-widest">Real-time Tactical Inference Layer</p>
          </div>
          <div className="flex gap-2">
             <div className="h-1 w-10 bg-cyan-500" />
             <div className="h-1 w-2 bg-gray-700" />
             <div className="h-1 w-2 bg-gray-700" />
          </div>
        </div>
      </div>

      {/* Horizontal Scroll Area */}
      <div className="w-full overflow-x-auto pb-12 hide-scrollbar pl-6 sm:pl-[calc((100%-640px)/2+1.5rem)] md:pl-[calc((100%-768px)/2+1.5rem)] lg:pl-[calc((100%-1024px)/2+1.5rem)] xl:pl-[calc((100%-1280px)/2+1.5rem)] 2xl:pl-[calc((100%-1536px)/2+1.5rem)]">
        <div className="flex gap-6 w-max pr-6">
          {cards.map((card, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group relative w-[300px] md:w-[400px] h-[450px] bg-white/5 border border-white/10 hover:border-cyan-500/50 transition-colors duration-300 rounded-sm overflow-hidden flex flex-col justify-between"
            >
              {/* Glass Effect & Gradient */}
              <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Top Section */}
              <div className="p-8 relative z-10">
                 <div className="flex justify-between items-start mb-6">
                    <div className="p-3 bg-black/50 border border-white/10 rounded-lg group-hover:border-cyan-500/30 transition-colors">
                      {card.icon}
                    </div>
                    <span className="text-[10px] font-mono text-gray-500 border border-white/10 px-2 py-1 rounded">
                      {card.stats}
                    </span>
                 </div>
                 
                 <h3 className="text-2xl text-white font-light mb-4 group-hover:text-cyan-400 transition-colors">
                   {card.title}
                 </h3>
                 <p className="text-sm text-gray-400 leading-relaxed">
                   {card.desc}
                 </p>
              </div>

              {/* Visual Placeholder Area */}
              <div className="h-1/2 bg-black/40 relative border-t border-white/5 group-hover:bg-cyan-900/10 transition-colors">
                 {/* Animated Grid */}
                 <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:20px_20px]" />
                 
                 <div className="absolute bottom-4 left-4">
                    <div className="flex items-center gap-2">
                       <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                       <span className="text-[10px] font-mono text-gray-400 uppercase">Live Feed Active</span>
                    </div>
                 </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
