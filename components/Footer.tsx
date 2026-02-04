
import React from 'react';
import { Instagram, Twitter, Facebook, ArrowUpRight } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-neutral-950 text-white py-32 px-4 md:px-12 rounded-t-[60px] md:rounded-t-[100px]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="md:col-span-2">
           <div className="text-4xl font-serif-mag tracking-[0.2em] font-bold uppercase mb-8">ÉCLAT</div>
           <p className="text-sm text-neutral-500 max-w-sm mb-10 leading-relaxed font-light">
             Framing the visionaries of tomorrow. Every piece in our archive is a testament to the intersection of intellectual curiosity and aesthetic mastery.
           </p>
           <div className="flex gap-8">
             <Instagram size={20} strokeWidth={1.2} className="cursor-pointer hover:text-neutral-400 transition-colors" />
             <Twitter size={20} strokeWidth={1.2} className="cursor-pointer hover:text-neutral-400 transition-colors" />
             <Facebook size={20} strokeWidth={1.2} className="cursor-pointer hover:text-neutral-400 transition-colors" />
           </div>
        </div>

        <div>
          <h4 className="text-[11px] uppercase tracking-[0.3em] font-bold mb-8 text-neutral-400">Archive</h4>
          <ul className="space-y-4 text-xs font-medium uppercase tracking-[0.2em]">
            <li className="hover:pl-2 transition-all cursor-pointer flex items-center gap-2 group">
              Collections <ArrowUpRight size={10} className="opacity-0 group-hover:opacity-100" />
            </li>
            <li className="hover:pl-2 transition-all cursor-pointer flex items-center gap-2 group">
              Editorial <ArrowUpRight size={10} className="opacity-0 group-hover:opacity-100" />
            </li>
            <li className="hover:pl-2 transition-all cursor-pointer flex items-center gap-2 group">
              Our Process <ArrowUpRight size={10} className="opacity-0 group-hover:opacity-100" />
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-[11px] uppercase tracking-[0.3em] font-bold mb-8 text-neutral-400">Newsletter</h4>
          <p className="text-xs text-neutral-500 mb-6 leading-relaxed">
            Receive private access to new archives.
          </p>
          <div className="relative">
            <input 
              type="email" 
              placeholder="YOUR EMAIL" 
              className="w-full bg-transparent border-b border-neutral-800 py-3 text-[10px] uppercase tracking-widest outline-none focus:border-white transition-all"
            />
            <button className="absolute right-0 bottom-3 text-[10px] uppercase tracking-[0.2em] font-bold">
              Join
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-32 pt-12 border-t border-neutral-900 flex flex-col md:flex-row justify-between items-center gap-6 text-[9px] uppercase tracking-[0.4em] font-bold text-neutral-600">
        <div>© 2024 Éclat Editorial — All Rights Reserved.</div>
        <div className="flex gap-10">
          <span className="cursor-pointer hover:text-white transition-colors">Legal</span>
          <span className="cursor-pointer hover:text-white transition-colors">Shipping</span>
          <span className="cursor-pointer hover:text-white transition-colors">Sitemap</span>
        </div>
      </div>
    </footer>
  );
};
