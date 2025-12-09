"use client";

const cases = [
  {
    title: "Urban Counter-Terror",
    focus: "Occluded vision + predictive silhouettes",
    image: "/images/urban.jpg"
  },
  {
    title: "Recon in Dense Forest",
    focus: "Thermal mesh + terrain mapping",
    image: "/images/forest.jpg"
  },
  {
    title: "Night Operations",
    focus: "Low-light amplification + hazard detection",
    image: "/images/night.jpg"
  }
];

export default function Security() {
  return (
    <section className="py-24 bg-zinc-950 text-white">
      <div className="container mx-auto px-6 md:px-12">
        <h2 className="text-4xl font-medium tracking-tight mb-16 text-center">Operational Case Studies</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cases.map((item, idx) => (
            <div key={idx} className="group relative h-[400px] border border-white/10 overflow-hidden rounded-sm">
               {/* Background Image */}
               <div 
                 className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110 opacity-40 group-hover:opacity-60 grayscale"
                 style={{ backgroundImage: `url(${item.image})` }}
               />
               <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
               
               <div className="absolute bottom-0 left-0 w-full p-8">
                  <h3 className="text-2xl font-bold text-white mb-2">{item.title}</h3>
                  <div className="w-10 h-[2px] bg-cyan-500 mb-4 group-hover:w-20 transition-all" />
                  <p className="text-sm text-gray-300 font-mono">{item.focus}</p>
               </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
