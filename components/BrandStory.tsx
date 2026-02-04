
import React from 'react';

export const BrandStory: React.FC = () => {
  // The high-quality transparent PNG provided by the user
  const SUBJECT_IMAGE = "https://i.postimg.cc/xCgJ50Tb/download-2026-02-01T184346-609-removebg-preview.png";

  return (
    <section className="relative w-full bg-white overflow-hidden">
      {/* Contrast Background - The dark bottom half */}
      <div className="absolute bottom-0 left-0 w-full h-[65%] bg-neutral-900 rounded-t-[60px] md:rounded-t-[100px] z-0"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-12 py-24 md:py-32 grid grid-cols-1 lg:grid-cols-2 items-center gap-16">
        
        {/* Left Column: Content */}
        <div className="relative order-2 lg:order-1 pt-12 md:pt-20">
          <div className="absolute -top-6 -left-10 text-[15vh] font-serif-mag font-bold opacity-[0.05] pointer-events-none uppercase text-black lg:text-white">STORY</div>
          
          <div className="mt-8">
            <h2 className="text-5xl md:text-7xl font-serif-mag mb-8 leading-tight text-neutral-900 lg:text-white">
              Designed for the <br/>
              <span className="italic font-light">modern intellect.</span>
            </h2>

            <div className="space-y-6 max-w-lg">
              <p className="text-sm md:text-base font-light text-neutral-500 lg:text-neutral-400 leading-relaxed italic font-cormorant">
                "We believe that true style is a dialogue between silence and expression. Every collection starts as a philosophical inquiry into how we perceive the world."
              </p>
              <p className="text-sm font-light text-neutral-500 lg:text-neutral-400 leading-relaxed">
                Founded in Paris, crafted in small batches. Éclat doesn't follow trends; we observe movements. Our optical frames are designed to frame your vision of the future.
              </p>
              <button className="text-[10px] uppercase tracking-[0.4em] font-bold border-b border-black lg:border-white/30 pb-2 text-black lg:text-white hover:border-white transition-all mt-4">
                Our Full History
              </button>
            </div>
          </div>
        </div>
        
        {/* Right Column: Floating Hero Image (No Box) */}
        <div className="relative flex justify-center items-center order-1 lg:order-2">
          <div className="relative w-full max-w-[550px] group flex justify-center items-end h-[500px] md:h-[650px]">
            {/* 
              The image container no longer has 'overflow-hidden' or 'border'. 
              It allows the remove-background PNG to sit naturally and overlap the sections.
            */}
            <div className="relative z-20 h-full w-full flex items-end justify-center">
              <img 
                src={SUBJECT_IMAGE} 
                alt="Brand Heritage" 
                className="h-full w-auto object-contain transition-transform duration-1000 group-hover:scale-105 drop-shadow-[0_0_15px_rgba(255,255,255,0.4)]"
                style={{ 
                  filter: 'drop-shadow(1px 1px 0px white) drop-shadow(-1px -1px 0px white) drop-shadow(1px -1px 0px white) drop-shadow(-1px 1px 0px white) drop-shadow(0px 0px 20px rgba(255,255,255,0.2))'
                }}
              />
            </div>
            
            {/* Heritage Badge - Kept for the magazine feel */}
            <div className="absolute bottom-10 -left-4 md:left-4 bg-white text-black p-8 rounded-[35px] shadow-2xl z-30 transform -rotate-2 hover:rotate-0 transition-transform duration-500 border border-neutral-100">
              <div className="text-[9px] uppercase tracking-widest font-black opacity-40 mb-2">HERITAGE PROOF</div>
              <div className="text-xl md:text-2xl font-serif-mag font-bold text-nowrap text-neutral-900">100% Manual Craft</div>
            </div>

            {/* Subtle background glow to enhance the cutout */}
            <div className="absolute bottom-1/4 inset-x-0 mx-auto w-2/3 h-1/2 bg-white/5 rounded-full blur-[100px] -z-10 opacity-40"></div>
          </div>
        </div>
      </div>
    </section>
  );
};
