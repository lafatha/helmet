"use client";

import { Activity, Database, Radio } from 'lucide-react';

const frameworks = [
  {
    title: "Command Sync Layer",
    desc: "Synchronizes helmet data with command intelligence systems.",
    icon: <Radio className="w-8 h-8 text-white" />
  },
  {
    title: "Partner API Integration",
    desc: "Compatible with armored vehicles, UAV feeds, tactical drones, satellite reconnaissance, blue-force trackers.",
    icon: <Database className="w-8 h-8 text-white" />
  },
  {
    title: "Battlefield Automation Engine",
    desc: "AI suggestions for route updates, enemy probability zones, unit positioning, supply chain risk.",
    icon: <Activity className="w-8 h-8 text-white" />
  }
];

export default function FieldConsole() {
  return (
    <section className="py-24 bg-[#0a0a0a] relative">
      {/* Mesh Background */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
         <div className="w-full h-full bg-[linear-gradient(rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="mb-16">
          <h2 className="text-3xl md:text-5xl font-medium text-white mb-6">Defense Integration Framework</h2>
          <div className="h-1 w-20 bg-cyan-600" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {frameworks.map((item, idx) => (
            <div key={idx} className="bg-white/5 border border-white/10 p-10 hover:border-white/30 transition-all group">
               <div className="mb-8 p-4 bg-black border border-white/20 inline-block rounded-lg group-hover:border-cyan-500/50 transition-colors">
                 {item.icon}
               </div>
               
               <h3 className="text-xl font-bold text-white mb-4 uppercase tracking-wide group-hover:text-cyan-400 transition-colors">
                 {item.title}
               </h3>
               
               <p className="text-gray-400 leading-relaxed text-sm">
                 {item.desc}
               </p>
               
               <div className="mt-8 flex items-center gap-2 text-xs font-mono text-gray-600 uppercase">
                  <div className="w-2 h-2 bg-green-500 rounded-full" />
                  System Online
               </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
