
import React from 'react';

export const LookBreakdown: React.FC = () => {
  const items = [
    { 
      name: 'IMARA VEST', 
      img: 'https://i.pinimg.com/736x/b6/3b/d4/b63bd4dad55a96f61b444b3aeaffbd93.jpg',
      label: 'VIEW DETAILS'
    },
    { 
      name: 'IRENE TOP', 
      img: 'https://i.pinimg.com/736x/6a/d9/6e/6ad96e62f710a1aa7eabc61fb2746ba3.jpg',
      label: 'VIEW DETAILS'
    },
    { 
      name: 'IZZY SKIRT', 
      img: 'https://i.pinimg.com/736x/99/df/ab/99dfab0b9f4e2db8e5362f096580933f.jpg',
      label: 'VIEW DETAILS'
    }
  ];

  return (
    <section className="py-24 px-4 md:px-12 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          
          {/* Main Editorial Image Card */}
          <div className="lg:w-1/2 w-full relative group">
            <div className="aspect-[4/5] md:aspect-[3.5/4] rounded-[50px] overflow-hidden shadow-2xl relative">
              <img 
                src="https://i.pinimg.com/736x/93/5c/6b/935c6b43e0f8c3632f5324143e196cad.jpg" 
                alt="Renée Collection Featured Look" 
                className="w-full h-full object-cover grayscale-[10%] group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105"
              />
              {/* Text Overlays on Image */}
              <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-transparent opacity-60"></div>
              <div className="absolute top-12 left-12 text-white drop-shadow-xl">
                 <div className="text-[10px] uppercase tracking-[0.4em] font-bold mb-1">STEAL THE LOOK</div>
                 <h2 className="text-6xl md:text-8xl font-serif-mag italic leading-none mb-4">Renée</h2>
                 <div className="text-[11px] uppercase tracking-[0.3em] font-bold opacity-80">VOLUME 01 COLLECTION</div>
              </div>
            </div>
          </div>

          {/* Breakdown & Messaging Area */}
          <div className="lg:w-1/2 w-full flex flex-col justify-center py-4">
            {/* Products Grid - Images are made larger by changing aspect ratio and reducing bottom margin */}
            <div className="grid grid-cols-3 gap-4 md:gap-6 mb-8">
               {items.map((item, idx) => (
                 <div key={idx} className="group cursor-pointer text-center">
                   <div className="aspect-[3/4] bg-neutral-100 rounded-[35px] overflow-hidden mb-4 shadow-sm border border-neutral-100 group-hover:shadow-xl group-hover:-translate-y-1 transition-all duration-500">
                      <img 
                        src={item.img} 
                        className="w-full h-full object-cover transition-all duration-700" 
                        alt={item.name} 
                      />
                   </div>
                   <h4 className="text-[10px] md:text-[11px] uppercase tracking-widest font-bold text-neutral-800">{item.name}</h4>
                   <span className="text-[8px] md:text-[9px] uppercase tracking-[0.2em] text-neutral-400 font-medium">{item.label}</span>
                 </div>
               ))}
            </div>
            
            {/* Manifesto Box - Text is now black and larger, box is closer to images */}
            <div className="p-8 md:p-12 bg-white rounded-[60px] border border-neutral-100 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] relative overflow-hidden group">
               {/* Decorative subtle gradient background */}
               <div className="absolute top-0 right-0 w-32 h-32 bg-neutral-50 rounded-full blur-3xl opacity-50 -mr-10 -mt-10"></div>
               
               <p className="text-lg md:text-xl text-black leading-relaxed font-light italic font-cormorant text-center mb-10 max-w-lg mx-auto">
                 "The Renée collection is a tribute to effortless sophistication. A balance of structured outerwear and flowing silhouettes, curated for the modern intellectual muse who values both comfort and presence."
               </p>
               
               <div className="flex justify-center">
                 <button className="px-14 py-4 bg-black text-white text-[10px] uppercase tracking-[0.4em] font-bold rounded-full hover:bg-neutral-800 hover:scale-105 transition-all duration-300 shadow-lg active:scale-95">
                   SHOP ENTIRE LOOK
                 </button>
               </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
