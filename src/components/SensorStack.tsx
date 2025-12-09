"use client";

import { motion } from 'framer-motion';

const specs = [
  {
    title: "Sensor Fusion Stack",
    desc: "AegisVision combines 8 concurrent sensor modalities into a unified tactical model.",
    detail: "LIDAR / THERMAL / OPTICAL"
  },
  {
    title: "Predictive Inference Engine",
    desc: "Trained on 50M+ simulated combat scenarios to forecast enemy movement and risk states.",
    detail: "NEURAL NETWORK v5.0"
  },
  {
    title: "Zero-Latency Rendering",
    desc: "Sub-10ms HUD pipeline ensuring uninterrupted operational clarity.",
    detail: "EDGE GPU ARCHITECTURE"
  },
  {
    title: "Encrypted Tactical Mesh",
    desc: "Quantum-resistant encryption and resilient battlefield mesh networking.",
    detail: "AES-256 / SAT-LINK"
  }
];

export default function SensorStack() {
  return (
    <section className="py-24 bg-zinc-950 text-white">
      <div className="container mx-auto px-6 md:px-12">
        <div className="mb-16 border-b border-white/10 pb-6">
           <h2 className="text-sm font-mono text-cyan-500 uppercase tracking-widest mb-2">Technical Breakdown</h2>
           <p className="text-3xl md:text-4xl font-light">Core System Architecture</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/10 border border-white/10">
          {specs.map((spec, idx) => (
            <div key={idx} className="bg-zinc-950 p-12 group hover:bg-zinc-900 transition-colors duration-500">
               <div className="mb-6 flex justify-between items-start">
                  <div className="w-12 h-1 bg-gray-800 group-hover:bg-cyan-500 transition-colors" />
                  <span className="text-[10px] font-mono text-gray-600 group-hover:text-cyan-400 uppercase transition-colors">{spec.detail}</span>
               </div>
               
               <h3 className="text-2xl font-bold mb-4 tracking-tight">{spec.title}</h3>
               <p className="text-gray-400 leading-relaxed font-light text-lg group-hover:text-gray-300">
                 {spec.desc}
               </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
