
import React from 'react';
import { Shield, Sparkles, Wind } from 'lucide-react';

export const MaterialStudy: React.FC = () => {
  const features = [
    {
      icon: <Shield size={20} />,
      title: "Japanese Titanium",
      desc: "Aerospace-grade strength meets feather-light comfort for all-day wear.",
      img: "https://i.pinimg.com/736x/58/7c/f7/587cf723a7add5fa161cbfacdb376d03.jpg"
    },
    {
      icon: <Wind size={20} />,
      title: "Bio-Acetate Frames",
      desc: "Crafted from renewable cellulose, merging sustainability with Italian luxury.",
      img: "https://i.pinimg.com/736x/6e/03/86/6e0386360b223072139aef7a2edef153.jpg"
    },
    {
      icon: <Sparkles size={20} />,
      title: "Reflective Coating",
      desc: "7-layer anti-reflective technology designed for the digital native.",
      img: "https://i.pinimg.com/736x/9a/14/9b/9a149b8125f93d99ad64550b717373d2.jpg"
    }
  ];

  // Additional images provided to fill out the editorial grid
  const EXTRA_IMG_1 = "https://i.pinimg.com/736x/55/12/c5/5512c506777148a8502038efb91b8386.jpg";
  const EXTRA_IMG_2 = "https://i.pinimg.com/736x/e2/56/cc/e256ccdaa61a9158b01abf9f3601d781.jpg";

  return (
    <section className="py-32 px-4 md:px-12 bg-neutral-50">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <span className="text-[10px] uppercase tracking-widest font-bold opacity-30 block mb-4">Technical Specification</span>
            <h2 className="text-5xl font-serif-mag mb-8 leading-tight">The Anatomy of <br/>Pure <span className="italic">Excellence</span></h2>
            <div className="space-y-8">
              {features.map((f, i) => (
                <div key={i} className="flex gap-6 group cursor-default">
                  <div className="flex-shrink-0 w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm border border-neutral-100 transition-all duration-500">
                    {f.icon}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-widest mb-2">{f.title}</h3>
                    <p className="text-xs text-neutral-400 leading-relaxed font-light max-w-sm">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Dynamic Editorial Grid - Hover effects removed */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="rounded-[30px] overflow-hidden aspect-[4/5] bg-neutral-200 shadow-sm">
                 <img src={features[0].img} className="w-full h-full object-cover" alt="Tech detail" />
              </div>
              <div className="rounded-[30px] overflow-hidden aspect-square bg-neutral-200 shadow-sm">
                 <img src={EXTRA_IMG_1} className="w-full h-full object-cover" alt="Tech detail" />
              </div>
            </div>
            
            <div className="pt-12 space-y-4">
              <div className="rounded-[30px] overflow-hidden aspect-[3/4] bg-neutral-200 shadow-sm">
                 <img src={features[1].img} className="w-full h-full object-cover" alt="Tech detail" />
              </div>
              <div className="rounded-[30px] overflow-hidden aspect-[4/3] bg-neutral-200 shadow-sm">
                 <img src={EXTRA_IMG_2} className="w-full h-full object-cover" alt="Tech detail" />
              </div>
              <div className="p-8 bg-black text-white rounded-[30px] flex flex-col justify-end min-h-[160px] shadow-xl">
                 <div className="text-3xl font-serif-mag">99.8%</div>
                 <div className="text-[9px] uppercase tracking-widest opacity-50">Precision Rating</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
