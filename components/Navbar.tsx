
import React from 'react';
import { Search, ShoppingBag, Menu } from 'lucide-react';

export const Navbar: React.FC = () => {
  return (
    <header className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4">
      <nav className="flex items-center w-full max-w-6xl h-14 md:h-16 px-8 bg-white/95 backdrop-blur-xl rounded-full shadow-[0_10px_40px_-10px_rgba(0,0,0,0.08)] border border-neutral-100/50 transition-all hover:shadow-xl group">
        
        {/* Logo - Moved to far left */}
        <div className="flex-shrink-0 text-lg md:text-xl font-serif-mag tracking-[0.3em] font-black uppercase select-none cursor-pointer">
          ÉCLAT
        </div>

        {/* Navigation Links - Centered with equal spacing */}
        <div className="hidden md:flex flex-1 items-center justify-center gap-10 lg:gap-14 text-[10px] uppercase tracking-[0.3em] font-bold text-neutral-800">
          <a href="#" className="hover:opacity-40 transition-all">New In</a>
          <a href="#" className="hover:opacity-40 transition-all">Shop All</a>
          <a href="#" className="hover:opacity-40 transition-all">Editorial</a>
          <a href="#" className="hover:opacity-40 transition-all">About</a>
        </div>

        {/* Action Icons - Aligned to the right */}
        <div className="flex items-center gap-6 md:gap-8 ml-auto">
          <button className="text-black hover:opacity-40 transition-opacity">
            <Search size={18} strokeWidth={1.5} />
          </button>
          
          <button className="text-black hover:opacity-40 transition-opacity relative">
            <ShoppingBag size={18} strokeWidth={1.5} />
            <span className="absolute -top-1.5 -right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-black text-[8px] font-bold text-white shadow-sm">2</span>
          </button>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden text-black hover:opacity-40 transition-opacity">
            <Menu size={20} strokeWidth={1.5} />
          </button>
        </div>
      </nav>
    </header>
  );
};
