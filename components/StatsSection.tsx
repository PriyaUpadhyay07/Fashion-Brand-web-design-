
import React from 'react';

export const StatsSection: React.FC = () => {
  const stats = [
    { label: 'Years of Heritage', value: '15+', sub: 'Crafting excellence since 2009' },
    { label: 'Artisans Globally', value: '400', sub: 'The hands behind our silhouettes' },
    { label: 'Sustainable Fabric', value: '98%', sub: 'Pure organic linen and recycled silk' },
  ];

  return (
    <section className="py-20 px-4 md:px-12 bg-white">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {stats.map((stat, idx) => (
          <div key={idx} className="p-10 bg-neutral-50 rounded-[40px] border border-neutral-100 hover:shadow-xl transition-shadow duration-500">
            <div className="text-5xl font-serif-mag font-bold mb-4">{stat.value}</div>
            <div className="text-[11px] uppercase tracking-[0.3em] font-bold text-black mb-2">{stat.label}</div>
            <p className="text-xs text-neutral-400 font-light tracking-wide">{stat.sub}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
