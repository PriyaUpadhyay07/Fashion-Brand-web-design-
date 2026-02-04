
import React from 'react';

const editorialItems = [
  {
    id: 1,
    image: 'https://i.pinimg.com/736x/8e/4b/31/8e4b31644f849065971485601974753b.jpg',
    title: 'Perspective I',
    category: 'Editorial',
    span: 'md:col-span-1'
  },
  {
    id: 2,
    image: 'https://i.pinimg.com/736x/81/15/48/8115488424566c714856019747532732.jpg',
    title: 'Perspective II',
    category: 'Editorial',
    span: 'md:col-span-1 mt-12'
  },
  {
    id: 3,
    image: 'https://i.pinimg.com/736x/21/51/95/215195e929b47e8346452f5346061327.jpg',
    title: 'Perspective III',
    category: 'Editorial',
    span: 'md:col-span-1 -mt-12'
  },
  {
    id: 4,
    image: 'https://i.pinimg.com/736x/07/74/46/07744655465e90098544975546a9412d.jpg',
    title: 'Perspective IV',
    category: 'Editorial',
    span: 'md:col-span-1'
  }
];

export const EditorialGrid: React.FC = () => {
  return (
    <section className="py-32 px-4 md:px-12 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Editorial Header */}
        <div className="mb-24 flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-neutral-100 pb-12">
          <div className="max-w-xl">
             <span className="text-[10px] uppercase tracking-widest font-bold opacity-30 block mb-4">Volume IV Spread</span>
             <h2 className="text-4xl md:text-6xl font-serif-mag mb-6">Visual Narrative</h2>
             <p className="text-sm text-neutral-400 tracking-wide leading-relaxed italic font-cormorant">
               "Curating the latest movements in optic expression. Our visual archive serves as a testament to the ever-evolving nature of aesthetic character."
             </p>
          </div>
          <div className="flex gap-6">
             <button className="text-[10px] uppercase tracking-widest font-bold border-b border-black pb-1">All Stories</button>
             <button className="text-[10px] uppercase tracking-widest font-bold opacity-30">Portraiture</button>
          </div>
        </div>

        {/* Static Grid - All Hover Effects Removed */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {editorialItems.map((item) => (
            <div 
              key={item.id} 
              className={`${item.span} relative overflow-hidden rounded-[40px] bg-neutral-100`}
            >
              <img 
                src={item.image} 
                alt={item.title} 
                className="w-full h-full object-cover"
              />
              {/* Overlays removed as requested */}
            </div>
          ))}
        </div>

        {/* Pull Quote */}
        <div className="mt-32 text-center px-4">
           <div className="w-12 h-px bg-black mx-auto mb-10 opacity-20"></div>
           <p className="text-2xl md:text-4xl font-cormorant italic max-w-3xl mx-auto leading-relaxed text-neutral-800">
             "Style is primarily a matter of instinct. It is a tool for seeing the world as it could be, rather than how it is."
           </p>
           <div className="mt-10 flex items-center justify-center gap-4">
              <span className="text-[10px] uppercase tracking-[0.4em] font-bold opacity-40">The Éclat Manifesto</span>
           </div>
        </div>
      </div>
    </section>
  );
};
