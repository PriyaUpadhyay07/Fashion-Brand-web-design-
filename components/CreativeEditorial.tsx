
import React from 'react';

export const CreativeEditorial: React.FC = () => {
  const BIG_IMAGE = "https://i.pinimg.com/736x/b0/13/05/b01305d0c8e1daa4547455a4bac18892.jpg";
  const SHORT_IMAGE = "https://i.pinimg.com/736x/61/50/cb/6150cbb5bf65f511abc1c8cc4d00cfd3.jpg";

  return (
    <section className="py-32 px-4 md:px-12 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto relative">
        {/* Warped/Playful Text elements */}
        <div className="absolute -top-10 -left-10 md:top-0 md:left-20 pointer-events-none transform -rotate-12 z-20">
           <h2 className="text-7xl md:text-[10rem] font-bold text-neutral-900 leading-none select-none opacity-90 font-serif-mag">CREATIVE</h2>
        </div>
        
        <div className="absolute bottom-20 right-0 md:right-20 pointer-events-none z-20">
           <h2 className="text-5xl md:text-[8rem] font-bold text-blue-800 leading-none select-none opacity-80 transform rotate-6 italic tracking-tighter uppercase">MUSE</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-24">
           {/* Decorative Small Image (Short one) */}
           <div className="lg:col-span-3 hidden lg:block">
              <div className="aspect-[3/4] rounded-[40px] overflow-hidden shadow-xl transform -rotate-6 scale-90 transition-transform duration-700 hover:rotate-0">
                 <img src={SHORT_IMAGE} className="w-full h-full object-cover" alt="Vibe Detail" />
              </div>
           </div>

           {/* Main Creative Pose Image (Big one) */}
           <div className="lg:col-span-6 z-10">
              <div className="relative aspect-[4/5] md:aspect-[5/6] overflow-hidden rounded-[80px] shadow-2xl group">
                 <img 
                   src={BIG_IMAGE} 
                   className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
                   alt="Main Editorial Portrait" 
                 />
                 {/* Floating Label */}
                 <div className="absolute bottom-12 left-12 bg-white/90 backdrop-blur-md p-6 rounded-3xl shadow-xl border border-white/20">
                    <div className="text-[10px] font-bold uppercase tracking-[0.3em] mb-2">Issue Archive 01</div>
                    <p className="text-xs text-neutral-600 max-w-[180px] leading-relaxed">
                      "Why you think that 'bout nude 'cause your view's so rude. Think outside the box."
                    </p>
                    <div className="mt-4 flex items-center gap-2">
                       <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-[10px] font-bold">1</div>
                       <span className="text-[10px] uppercase font-bold tracking-widest">SOYEON</span>
                    </div>
                 </div>
              </div>
           </div>

           {/* Color Palette / Visual Detail */}
           <div className="lg:col-span-3">
              <div className="space-y-6">
                 <div className="flex flex-col gap-4">
                    <div className="flex gap-2">
                       <div className="w-4 h-4 rounded-full bg-blue-800"></div>
                       <div className="w-4 h-4 rounded bg-neutral-900 transform rotate-45"></div>
                       <div className="w-4 h-4 rounded-full bg-neutral-200"></div>
                    </div>
                    <h3 className="text-[11px] uppercase tracking-[0.5em] font-bold">Chromatic Study</h3>
                 </div>
                 
                 <p className="text-sm font-light leading-relaxed text-neutral-400 italic font-cormorant">
                   Observations on the intersection of deep-toned shadows and sharp tailoring. A visual study of poise and play.
                 </p>

                 <div className="pt-8">
                    <div className="w-20 h-px bg-black opacity-10 mb-4"></div>
                    <div className="text-[10px] uppercase tracking-widest font-bold opacity-30">Studio: Tokyo Loft B</div>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </section>
  );
};
