
import React from 'react';

export const CampaignBanner: React.FC = () => {
  // Using the new stable direct link provided by the user
  const SUBJECT_IMAGE = "https://i.postimg.cc/W4XHPk9L/download-2026-02-01T192333-446-removebg-preview.png";

  return (
    <section className="relative min-h-[50vh] md:min-h-[60vh] w-full flex items-center justify-center overflow-hidden bg-white py-16 md:py-24">
      {/* 1. Deepest Layer: Massive Background Accent Text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.03]">
        <h2 className="text-[40vw] font-bold tracking-tighter leading-none select-none uppercase text-black">Studio</h2>
      </div>

      <div className="relative z-10 w-full max-w-7xl px-4 md:px-12 flex flex-col items-center">
        
        {/* The Overlapping Hero Composition */}
        <div className="relative w-full flex flex-col items-center justify-center">
          
          {/* 2. Layer Behind Image: "ARCHIVE" */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0 pointer-events-none">
            <h2 className="text-[20vw] md:text-[14rem] font-bold tracking-tighter text-black leading-none select-none opacity-[0.95]">
              ARCHIVE
            </h2>
          </div>

          {/* 3. Mid Layer: The Subject Image with professional cutout */}
          <div className="relative z-10 w-full max-w-[350px] md:max-w-[480px] mt-6 md:mt-0">
            <img 
              src={SUBJECT_IMAGE} 
              className="w-full h-auto object-contain transition-transform duration-700 hover:scale-105 drop-shadow-2xl" 
              alt="Editorial Campaign Subject" 
            />
          </div>

          {/* 4. Top Layer: "Studio" Overlapping Image */}
          <div className="absolute bottom-[2%] md:bottom-[8%] right-0 md:right-[20%] z-20 pointer-events-none">
            <h2 className="text-5xl md:text-[7rem] font-serif-mag italic text-black/90 drop-shadow-[0_10px_20px_rgba(255,255,255,0.8)] leading-none">
              Studio
            </h2>
          </div>
        </div>

        {/* 5. Information Area */}
        <div className="w-full mt-12 md:mt-16 flex flex-col md:flex-row items-center md:items-start justify-between gap-8 text-center md:text-left">
          <div className="max-w-md">
            <span className="text-[10px] uppercase tracking-[0.6em] font-black text-neutral-400 block mb-4">LIMITED RELEASE</span>
            <div className="flex flex-wrap justify-center md:justify-start gap-4 mb-4">
              <span className="text-[9px] font-black tracking-[0.2em] text-black">#GENEROUS</span>
              <span className="text-[9px] font-black tracking-[0.2em] text-neutral-300">#FLEXIBLE</span>
              <span className="text-[9px] font-black tracking-[0.2em] text-black">#BALANCED</span>
            </div>
            <p className="text-xs font-light text-neutral-500 leading-relaxed italic font-cormorant">
              "A curation of forgotten silhouettes reimagined for the contemporary gaze. Every curve is intentional, every shadow is chosen."
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto items-center">
            <div className="p-4 md:p-6 bg-white rounded-[30px] text-center shadow-sm border border-neutral-100 min-w-[140px]">
              <div className="text-2xl font-bold text-black">80%</div>
              <div className="text-[8px] uppercase tracking-widest text-neutral-400 font-black">SEASONAL YIELD</div>
            </div>
            <button className="p-4 md:p-6 bg-black text-white rounded-[30px] text-center hover:bg-neutral-800 transition-all duration-500 min-w-[180px] shadow-lg">
              <div className="text-xs font-black uppercase tracking-widest">VIEW RANGE</div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
