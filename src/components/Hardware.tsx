"use client";

import { motion } from 'framer-motion';

const parts = [
  { name: "Outer Shell", desc: "Ballistic Composite" },
  { name: "Thermal Mesh", desc: "Heat Dissipation Layer" },
  { name: "Sensor Array", desc: "LiDAR + Optical + IR" },
  { name: "Micro-Cooling", desc: "Active Fluid Channels" },
  { name: "Battery Core", desc: "120hr Solid State" },
  { name: "Edge TPU", desc: "Neural Processing Unit" },
  { name: "AR Projection", desc: "Waveguide Optics" },
  { name: "Micromirror", desc: "High-Res Display" }
];

export default function Hardware() {
  return (
    <section className="py-32 bg-zinc-950 text-white overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-medium tracking-tight mb-4">Helmet Architecture Explorer</h2>
        <p className="text-gray-400 max-w-2xl mx-auto font-light">
          Engineered for durability, clarity, and mission survivability.
        </p>
      </div>

      <div className="relative w-full h-[600px] flex items-center justify-center bg-radial-gradient from-gray-900 to-black">
         {/* Central Node representing the Helmet */}
         <div className="relative w-64 h-64 bg-black border border-white/20 rounded-full flex items-center justify-center shadow-[0_0_100px_rgba(255,255,255,0.05)] z-20">
            <div className="absolute inset-0 border border-cyan-500/20 rounded-full animate-ping-slow" />
            <div className="text-center">
              <span className="block text-2xl font-bold tracking-tighter">AEGIS</span>
              <span className="text-xs text-cyan-500 uppercase tracking-[0.3em]">Core Unit</span>
            </div>
         </div>

         {/* Connection Lines & Labels */}
         {parts.map((part, idx) => {
            const angle = (idx / parts.length) * 2 * Math.PI;
            const radius = 220; // Distance from center
            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * radius;
            
            return (
              <motion.div
                key={idx}
                className="absolute flex flex-col items-center justify-center w-40 text-center z-10"
                style={{ 
                  left: `calc(50% + ${x}px - 5rem)`, 
                  top: `calc(50% + ${y}px - 2rem)`
                }}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                 <div className="mb-2 w-3 h-3 bg-cyan-900 border border-cyan-500 rounded-full" />
                 <h3 className="text-sm font-bold uppercase tracking-wider text-white">{part.name}</h3>
                 <p className="text-[10px] text-gray-500 font-mono uppercase">{part.desc}</p>
                 
                 {/* Line to center (simplified visual) */}
                 <div 
                    className="absolute top-1/2 left-1/2 w-[1px] bg-white/10 -z-10 origin-top"
                    style={{ 
                       height: '100px', 
                       transform: `rotate(${angle + Math.PI / 2}rad) translateY(20px)` 
                    }} 
                 />
              </motion.div>
            );
         })}
      </div>
    </section>
  );
}
