
import React from 'react';
import { Quote } from 'lucide-react';

export const MusesSection: React.FC = () => {
  const muses = [
    {
      name: "ELARA VANCE",
      role: "Architect, Berlin",
      text: "The frames aren't just an accessory; they are a structural choice. They balance the face like a well-designed facade.",
      img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop"
    },
    {
      name: "JULIAN RHODES",
      role: "Visual Artist, NYC",
      text: "Éclat captures that specific intersection of vintage academia and digital sharp-edge. It's how I want to be seen.",
      img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=400&auto=format&fit=crop"
    }
  ];

  return (
    <section className="py-32 px-4 md:px-12 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
           <h2 className="text-4xl font-serif-mag italic mb-4">The Muses</h2>
           <p className="text-[10px] uppercase tracking-[0.4em] font-bold opacity-30">Voice of the Intellectual</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {muses.map((muse, i) => (
            <div key={i} className="p-12 bg-neutral-50 rounded-[50px] flex flex-col md:flex-row gap-8 items-center border border-neutral-100 hover:bg-neutral-100/50 transition-colors duration-500">
              <div className="w-32 h-32 rounded-full overflow-hidden flex-shrink-0 grayscale">
                <img src={muse.img} className="w-full h-full object-cover" alt={muse.name} />
              </div>
              <div className="relative">
                <Quote className="absolute -top-6 -left-4 text-black opacity-10" size={40} />
                <p className="text-lg font-cormorant italic leading-relaxed mb-6">
                  "{muse.text}"
                </p>
                <div>
                   <h4 className="text-[11px] uppercase tracking-widest font-bold">{muse.name}</h4>
                   <p className="text-[9px] uppercase tracking-widest opacity-40">{muse.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
