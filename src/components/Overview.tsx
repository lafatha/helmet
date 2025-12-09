"use client";

import { motion } from 'framer-motion';
import Image from 'next/image';

export default function Overview() {
  const technicalSpecs = [
    "AI-integrated helmet optics",
    "Multi-sensor fusion",
    "Real-time environment reconstruction",
    "Predictive threat modeling",
    "Encrypted tactical communication",
    "GNSS-independent navigation capability",
    "Line-of-sight + occluded-sight composite mapping",
    "Secure edge computation on the device",
    "Battlefield-scale decision analytics"
  ];

  return (
    <section className="relative py-32 bg-black text-white overflow-hidden">
       {/* Background Grid Lines */}
       <div className="absolute inset-0 pointer-events-none opacity-20">
          <div className="absolute top-0 left-1/4 w-[1px] h-full bg-gradient-to-b from-transparent via-white/20 to-transparent" />
          <div className="absolute top-0 left-3/4 w-[1px] h-full bg-gradient-to-b from-transparent via-white/20 to-transparent" />
          <div className="absolute top-1/3 w-full h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          
          {/* Left Side: Content */}
          <motion.div 
             initial={{ opacity: 0, x: -50 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.8 }}
             className="space-y-8"
          >
            <div className="inline-block border-b border-cyan-500/50 pb-2 mb-4">
               <span className="text-cyan-400 font-mono text-xs uppercase tracking-widest">System Architecture // V.2.4</span>
            </div>
            
            <h2 className="text-4xl md:text-6xl font-medium tracking-tighter leading-tight">
              Unified Intelligence for the <br />
              <span className="text-gray-500">Modern Warfighter</span>
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 pt-6">
              {technicalSpecs.map((spec, idx) => (
                <div key={idx} className="flex items-start gap-3 group">
                  <div className="w-1.5 h-1.5 mt-2 bg-gray-600 group-hover:bg-cyan-400 transition-colors rounded-sm" />
                  <p className="text-sm text-gray-400 font-mono tracking-wide uppercase leading-relaxed group-hover:text-gray-200 transition-colors">
                    {spec}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Side: 3D Render Placeholder */}
          <motion.div 
             initial={{ opacity: 0, scale: 0.9 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true }}
             transition={{ duration: 0.8, delay: 0.2 }}
             className="relative"
          >
            <div className="aspect-square relative flex items-center justify-center">
               <Image 
                 src="/images/imagesama.png" 
                 alt="Neural Edge Processor" 
                 width={600}
                 height={600}
                 className="object-contain drop-shadow-2xl"
               />
            </div>

            {/* Tech Labels Below */}
            <div className="flex justify-between mt-8 border-t border-white/10 pt-4">
               <div className="text-center">
                  <div className="text-xs text-cyan-400 font-mono">120fps</div>
                  <div className="text-[10px] text-gray-600 uppercase tracking-wider">OC-Vision Engine</div>
               </div>
               <div className="text-center">
                   <div className="text-xs text-cyan-400 font-mono">Sub-10ms</div>
                  <div className="text-[10px] text-gray-600 uppercase tracking-wider">Latency</div>
               </div>
               <div className="text-center">
                   <div className="text-xs text-cyan-400 font-mono">AES-256</div>
                  <div className="text-[10px] text-gray-600 uppercase tracking-wider">Encrypted</div>
               </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
