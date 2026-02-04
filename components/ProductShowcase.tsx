
import React from 'react';
import { Plus } from 'lucide-react';

export const ProductShowcase: React.FC = () => {
  const products = [
    { 
      id: 1, 
      name: 'Archive 01: Core', 
      price: '$320', 
      img: 'https://i.pinimg.com/736x/0c/bc/d7/0cbcd7df35ae8ee08db6242ea808c75d.jpg' 
    },
    { 
      id: 2, 
      name: 'Optic Study: Gold', 
      price: '$285', 
      img: 'https://i.pinimg.com/736x/89/ec/8c/89ec8c9012d896c74adc71a400668577.jpg' 
    },
    { 
      id: 3, 
      name: 'Linear Silk: Noir', 
      price: '$450', 
      img: 'https://i.pinimg.com/736x/4b/4e/d9/4b4ed9b884db396088566a04392c8539.jpg' 
    },
    { 
      id: 4, 
      name: 'Frame 04: Amber', 
      price: '$290', 
      img: 'https://i.pinimg.com/736x/59/73/c1/5973c121e86c2b468f1d44c5475f78ca.jpg' 
    },
    { 
      id: 5, 
      name: 'Artifact: Series III', 
      price: '$580', 
      img: 'https://i.pinimg.com/736x/59/6f/36/596f36d93e396810a3a4a50e601adb7c.jpg' 
    },
    { 
      id: 6, 
      name: 'Studio M: Portrait', 
      price: '$120', 
      img: 'https://i.pinimg.com/736x/69/0e/52/690e52604fda4d0cb42fa6e12531e5a4.jpg' 
    },
  ];

  return (
    <section className="py-32 px-4 md:px-12 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="text-[10px] uppercase tracking-[0.4em] font-black opacity-30 block mb-4">CURRENT SELECTION</span>
            <h2 className="text-5xl md:text-6xl font-serif-mag">The Icons</h2>
          </div>
          <p className="max-w-xs text-xs text-neutral-400 leading-relaxed font-light italic font-cormorant">
            Each piece is a chapter of our visual diary. Limited edition releases, never repeated.
          </p>
        </div>

        {/* Product Grid - 3 Columns for 6 items looks more premium */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {products.map((product) => (
            <div key={product.id} className="group cursor-pointer">
              <div className="relative aspect-[3/4] overflow-hidden rounded-[50px] bg-neutral-100 mb-8 border border-neutral-100 shadow-sm group-hover:shadow-2xl transition-all duration-700">
                <img 
                  src={product.img} 
                  alt={product.name} 
                  className="w-full h-full object-cover grayscale-[15%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000"
                />
                
                {/* Add to Cart Floating Button */}
                <button className="absolute bottom-8 right-8 w-14 h-14 bg-black text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500 shadow-2xl active:scale-90">
                  <Plus size={24} strokeWidth={1.5} />
                </button>
                
                {/* Subtle Image Overlay */}
                <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              </div>

              {/* Product Info */}
              <div className="flex justify-between items-start px-4">
                <div>
                  <h3 className="text-xs md:text-sm font-black uppercase tracking-[0.2em] mb-1.5 text-neutral-900 group-hover:text-black transition-colors">{product.name}</h3>
                  <p className="text-[10px] uppercase tracking-widest text-neutral-400 font-medium">READY TO WEAR</p>
                </div>
                <span className="text-base font-serif-mag italic font-bold text-neutral-800">{product.price}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Explore More Button */}
        <div className="mt-24 flex justify-center">
          <button className="px-16 py-5 border border-neutral-200 rounded-full text-[10px] uppercase tracking-[0.5em] font-black hover:bg-black hover:text-white hover:border-black transition-all duration-500 group">
            Browse Full Archive
          </button>
        </div>
      </div>
    </section>
  );
};
