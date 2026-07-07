import React from 'react';
import { Users, Info, ShieldAlert, Smartphone } from 'lucide-react';

export default function CommunityFeatures() {
  const features = [
    {
      title: "Komunitas Aktif",
      desc: "Bergabung dengan ribuan member aktif di FazoreCraft.",
      icon: Users,
      color: "bg-primary/10 text-primary"
    },
    {
      title: "Informasi Terupdate",
      desc: "Dapatkan informasi terbaru seputar server dengan cepat.",
      icon: Info,
      color: "bg-secondary/10 text-secondary"
    },
    {
      title: "Aman & Nyaman",
      desc: "Komunitas yang aman, nyaman dan bebas toxic.",
      icon: ShieldAlert,
      color: "bg-accent/10 text-accent"
    },
    {
      title: "MCBE Only",
      desc: "Server khusus untuk Minecraft Bedrock Edition.",
      icon: Smartphone,
      color: "bg-success-custom/10 text-success-custom"
    }
  ];

  return (
    <section className="py-16 bg-[#FAF8FD] border-t border-border-custom px-4 md:px-8 select-none">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto space-y-3">
          <span className="text-[10px] font-extrabold tracking-widest text-accent uppercase font-heading block">FAZORECRAFT ADVANTAGES</span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-primary font-heading">
            Mengapa Bermain Bersama Kami?
          </h2>
          <p className="text-xs md:text-sm text-text-custom/60 font-medium">
            Beberapa nilai keunggulan utama yang menjadikan komunitas FazoreCraft tempat berkumpul mabar paling ideal.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feat, index) => {
            const Icon = feat.icon;
            return (
              <div 
                key={index}
                className="bg-white border border-border-custom hover:border-accent/40 rounded-2xl p-6 md:p-8 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center group"
              >
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300 ${feat.color}`}>
                  <Icon className="w-6.5 h-6.5" />
                </div>
                <h3 className="text-base md:text-lg font-extrabold text-primary font-heading mb-2">
                  {feat.title}
                </h3>
                <p className="text-xs md:text-sm text-text-custom/70 leading-relaxed font-medium">
                  {feat.desc}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
