
import React from 'react';
import { Pencil, Scissors, Package } from 'lucide-react';

export const ProcessSection: React.FC = () => {
  const steps = [
    {
      icon: <Pencil size={24} />,
      title: 'Ethos Design',
      desc: 'Sketches born from architectural inspiration and human geometry.'
    },
    {
      icon: <Scissors size={24} />,
      title: 'Artisan Build',
      desc: 'Eight weeks of hand-polishing and precision assembly in our studio.'
    },
    {
      icon: <Package size={24} />,
      title: 'Global Delivery',
      desc: 'Eco-conscious packaging designed to be kept as part of your archive.'
    }
  ];

  return (
    <section className="py-32 px-4 md:px-12 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl font-serif-mag mb-4">The Journey of a Piece</h2>
          <p className="text-sm text-neutral-400 tracking-wide">From thought to tactile reality.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
          {/* Connector Line (visible on md+) */}
          <div className="absolute top-12 left-0 w-full h-px bg-neutral-100 -z-10 hidden md:block"></div>
          
          {steps.map((step, idx) => (
            <div key={idx} className="flex flex-col items-center text-center">
              <div className="w-24 h-24 rounded-full bg-neutral-50 flex items-center justify-center mb-8 border border-neutral-100 shadow-inner group transition-all duration-500 hover:bg-black hover:text-white">
                {step.icon}
              </div>
              <h3 className="text-[11px] uppercase tracking-[0.3em] font-bold mb-4">{idx + 1}. {step.title}</h3>
              <p className="text-xs text-neutral-500 leading-relaxed font-light max-w-[200px]">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
