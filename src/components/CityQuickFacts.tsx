import React from 'react';
import { Sparkles, Wheat, Mountain, ShieldCheck, Sun, MapPin } from 'lucide-react';

export const CityQuickFacts: React.FC = () => {
  const facts = [
    {
      icon: <Sparkles className="text-amber-400" size={20} />,
      title: "Onion Capital of the Philippines",
      desc: "San Jose City is the nation's premier producer of red and yellow bulb onions, honored annually during the vibrant April Tanduyong Festival."
    },
    {
      icon: <Wheat className="text-emerald-400" size={20} />,
      title: "Heart of the Rice Granary",
      desc: "Home to the iconic Palay Monument and fertile agricultural plains contributing massively to Nueva Ecija's national grain leadership."
    },
    {
      icon: <Mountain className="text-cyan-400" size={20} />,
      title: "Caraballo Mountain Gateway",
      desc: "The northernmost city of Nueva Ecija, standing proudly as the scenic threshold connecting Central Luzon to the Cagayan Valley region."
    },
    {
      icon: <MapPin className="text-pink-400" size={20} />,
      title: "Accessible Arterial Hub",
      desc: "Situated right along the Pan-Philippine Maharlika Highway (AH26), only 3 to 4 hours from Metro Manila with 24/7 bus connections."
    }
  ];

  return (
    <section className="py-10 border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="text-[10px] font-mono font-bold tracking-widest uppercase text-amber-400 bg-amber-950/40 px-3 py-1 rounded-full border border-amber-800/40">
            FAST FACTS & HERITAGE
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-2">
            Why Visit San Jose City?
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-2">
            A vibrant agricultural metropolis framed by the emerald foothills of the Caraballo Mountain Range.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {facts.map((f, i) => (
            <div key={i} className="p-5 rounded-2xl glass-panel border border-slate-800/70 hover:border-slate-700 transition-colors">
              <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center mb-3">
                {f.icon}
              </div>
              <h3 className="text-base font-bold text-white mb-1.5">{f.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
