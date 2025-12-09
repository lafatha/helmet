"use client";

import { motion } from 'framer-motion';
import { Compass, Map, Sun, Triangle } from 'lucide-react';

export default function Capabilities() {
  return (
    <section className="py-24 bg-[#080c14] relative overflow-hidden">
      {/* Background Terrain Simulation */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
         <div className="absolute bottom-0 left-0 w-full h-2/3 bg-gradient-to-t from-cyan-900/20 to-transparent" />
         {/* Grid lines */}
         <div className="w-full h-full bg-[linear-gradient(0deg,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] [transform:perspective(500px)_rotateX(60deg)_translateY(-100px)] origin-bottom" />
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
           {/* Text Content */}
           <div className="lg:w-1/2 space-y-8">
              <h2 className="text-4xl md:text-6xl font-medium text-white tracking-tighter">
                Navigate With <br />
                <span className="text-white">Absolute Precision</span>
              </h2>
              
              <p className="text-xl text-gray-400 font-light leading-relaxed">
                Real-time navigation generated through AI-augmented inertial mapping, LIDAR sweeps, magnetic anomaly graphs, and autonomous path scoring.
              </p>
              
              <div className="grid gap-6 pt-8">
                 {[
                   { title: "Adaptive Terrain Mapping", icon: <Map className="w-5 h-5" /> },
                   { title: "Low-Light / No-GPS Operations", icon: <Compass className="w-5 h-5" /> },
                   { title: "Obstacle Prediction & Avoidance", icon: <Triangle className="w-5 h-5 rotate-180" /> }
                 ].map((item, idx) => (
                   <div key={idx} className="flex items-center gap-4 p-4 border border-white/5 bg-white/5 rounded-lg backdrop-blur-sm hover:border-cyan-500/30 transition-colors">
                      <div className="text-white">{item.icon}</div>
                      <span className="text-gray-200 font-medium tracking-wide uppercase text-sm">{item.title}</span>
                   </div>
                 ))}
              </div>
           </div>

           {/* 3D Visual Representation */}
           <div className="lg:w-1/2 w-full aspect-square md:aspect-[4/3] relative bg-black/40 border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(6,182,212,0.1),transparent)]" />
              
              {/* Fake 3D Terrain Lines */}
              <div className="absolute bottom-0 w-full h-full flex items-end justify-center">
                 <div className="w-[120%] h-[80%] border-t border-cyan-500/30 rounded-[100%] absolute bottom-[-40%]" />
                 <div className="w-[100%] h-[60%] border-t border-cyan-500/30 rounded-[100%] absolute bottom-[-30%]" />
                 <div className="w-[80%] h-[40%] border-t border-cyan-500/30 rounded-[100%] absolute bottom-[-20%]" />
              </div>

              {/* Waypoints */}
              <motion.div 
                className="absolute top-1/3 left-1/4"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                 <div className="w-4 h-4 bg-cyan-500 rounded-full blur-[2px]" />
                 <div className="w-4 h-4 bg-cyan-500 rounded-full absolute top-0 left-0 animate-ping" />
                 <div className="absolute top-6 left-1/2 -translate-x-1/2 w-[1px] h-12 bg-gradient-to-b from-cyan-500 to-transparent" />
              </motion.div>
              
              {/* Path Line */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none">
                 <path d="M 200 400 Q 300 300 500 250 T 700 150" fill="none" stroke="rgba(6,182,212,0.5)" strokeWidth="2" strokeDasharray="5,5" />
              </svg>
              
              <div className="absolute top-6 right-6 p-2 bg-black/60 border border-white/10 rounded backdrop-blur-md">
                 <div className="text-[10px] font-mono text-cyan-400">GPS: OFFLINE</div>
                 <div className="text-[10px] font-mono text-white">INS: ACTIVE</div>
              </div>
           </div>
        </div>
      </div>
    </section>
  );
}
