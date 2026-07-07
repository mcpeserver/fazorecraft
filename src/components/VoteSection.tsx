import React from 'react';
import { Vote, Award, Star, Flame, ArrowUpRight } from 'lucide-react';

export default function VoteSection() {
  const voteSites = [
    {
      id: 1,
      name: "Vote Server #1",
      desc: "Dukung reputasi FazoreCraft di jajaran server Minecraft Bedrock Indonesia teratas.",
      site: "Minecraft Server List (ID)",
      icon: Star,
      badge: "Utama",
      badgeColor: "bg-amber-100 text-amber-800 border-amber-200"
    },
    {
      id: 2,
      name: "Vote Server #2",
      desc: "Naikkan eksposur komunitas kami agar semakin banyak teman baru mabar.",
      site: "BedrockServers.com",
      icon: Flame,
      badge: "Hot",
      badgeColor: "bg-rose-100 text-rose-800 border-rose-200"
    },
    {
      id: 3,
      name: "Vote Server #3",
      desc: "Bantu memantapkan eksistensi FazoreCraft sebagai komunitas mabar terbaik.",
      site: "MCBE Tracker Portal",
      icon: Award,
      badge: "Saran",
      badgeColor: "bg-indigo-100 text-indigo-800 border-indigo-200"
    }
  ];

  return (
    <section id="vote" className="py-16 md:py-24 bg-white px-4 md:px-8 select-none">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto space-y-3">
          <span className="text-[10px] font-extrabold tracking-widest text-accent uppercase font-heading block">DAILY MILESTONES</span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-primary font-heading">
            Dukung Vote Server Kami
          </h2>
          <p className="text-xs md:text-sm text-text-custom/60 font-medium">
            Vote FazoreCraft setiap 24 jam untuk membantu server kami lebih mudah ditemukan oleh para petualang Minecraft Bedrock lainnya!
          </p>
        </div>

        {/* 3 Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {voteSites.map((site) => {
            const Icon = site.icon;
            return (
              <div 
                key={site.id}
                className="bg-white border border-border-custom hover:border-accent/40 rounded-2xl p-6 md:p-8 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group relative overflow-hidden"
              >
                {/* Decorative bottom glow */}
                <div className="absolute -bottom-10 -right-10 w-24 h-24 bg-accent/5 rounded-full blur-xl group-hover:bg-accent/10 transition-colors"></div>

                <div className="space-y-4 md:space-y-5">
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-xl bg-primary/5 border border-border-custom flex items-center justify-center text-accent group-hover:scale-105 transition-transform">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${site.badgeColor}`}>
                      {site.badge}
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="text-base md:text-lg font-extrabold text-primary font-heading">
                      {site.name}
                    </h3>
                    <p className="text-xs text-text-custom/50 font-semibold uppercase tracking-wider font-mono">
                      {site.site}
                    </p>
                    <p className="text-xs md:text-sm text-text-custom/70 leading-relaxed font-medium pt-1">
                      {site.desc}
                    </p>
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-border-custom/50">
                  <a
                    href="https://fazore.my.id/vote"
                    target="_blank"
                    referrerPolicy="no-referrer"
                    className="w-full bg-primary hover:bg-secondary text-white text-xs font-bold py-3 px-4 rounded-xl shadow-md group-hover:shadow-lg transition-all duration-300 flex items-center justify-center space-x-1.5"
                  >
                    <span>Vote Server</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
