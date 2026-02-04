
import React from 'react';
import { ArrowRight } from 'lucide-react';

export const Hero: React.FC = () => {
  // Your requested Pinterest image link
  const MAIN_IMAGE = "https://i.pinimg.com/1200x/81/2f/3e/812f3e402cb92dea84934c40a4787046.jpg";
  const ACCENT_IMAGE = "https://i.pinimg.com/736x/6e/12/b0/6e12b0d012809eccffb9d19f5a6ffa62.jpg";

  return (
    <section className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden pt-32 pb-20 px-4 md:px-12 bg-white">
      {/* Top Detail Labels */}
      <div className="absolute top-32 left-8 md:left-24 hidden lg:block text-[10px] tracking-[0.4em] uppercase opacity-40 font-bold">
        Issue No. 043 / Winter Archive 2025
      </div>
      <div className="absolute top-32 right-8 md:right-24 hidden lg:block text-[10px] tracking-[0.4em] uppercase opacity-40 font-bold text-right">
        Volume 13 / Edition 01<br/>Optical Design Series
      </div>

      <div className="relative w-full max-w-7xl grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-8">
        {/* Left Side: Typography */}
        <div className="lg:col-span-5 z-20 text-center lg:text-left order-2 lg:order-1 mt-12 lg:mt-0">
          <div className="mb-4 inline-block px-3 py-1 border border-black rounded-full text-[9px] uppercase tracking-widest font-bold">
            Editorial Select
          </div>
          <h1 className="text-6xl md:text-8xl xl:text-9xl font-serif-mag leading-none mb-6 relative">
            <span className="block italic transform -translate-x-4">STUDIO</span>
            <span className="block font-bold tracking-tighter">OPTICS</span>
          </h1>
          <p className="max-w-md mx-auto lg:mx-0 text-sm md:text-base text-gray-600 leading-relaxed font-light mb-8 italic font-cormorant">
            "A dialogue between clarity and character. Defining the academic silhouette with modern transparency and sophisticated frames."
          </p>
          <div className="flex flex-col md:flex-row items-center gap-6 justify-center lg:justify-start">
            <button className="px-10 py-4 bg-black text-white text-xs uppercase tracking-[0.2em] font-bold rounded-full hover:bg-neutral-800 transition-all flex items-center gap-2 group shadow-xl">
              Explore Story <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <div className="flex flex-col items-center lg:items-start text-[10px] tracking-widest uppercase font-bold opacity-60">
              <span>FEB / 02 [SUN]</span>
              <span>New Season Launch</span>
            </div>
          </div>
        </div>

        {/* Right Side: High-Impact Editorial Image */}
        <div className="lg:col-span-7 relative order-1 lg:order-2">
          <div className="relative w-full flex items-start justify-end">
            <div className="relative w-full md:w-5/6 aspect-[3/4] overflow-hidden rounded-[60px] shadow-2xl z-10 transform -rotate-1 group">
              <img 
                src={MAIN_IMAGE} 
                alt="Editorial Portrait" 
                className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-105"
              />
            </div>

            {/* Floating Detail Overlay */}
            <div className="absolute -bottom-8 -left-4 md:-left-12 w-1/2 aspect-[3/4] overflow-hidden rounded-[40px] shadow-2xl z-20 border-[10px] border-white hidden md:block">
              <img 
                src={ACCENT_IMAGE} 
                alt="Secondary Look" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Background Text Decor */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-full text-center pointer-events-none overflow-hidden whitespace-nowrap opacity-[0.03] select-none">
        <span className="text-[20vh] font-serif-mag font-bold uppercase tracking-tighter">STUDIO VISIONARY OPTICS STUDIO VISIONARY OPTICS</span>
      </div>
    </section>
  );
};
