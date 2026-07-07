import React from 'react';
import { DownloadCloud, ShieldCheck, Heart, Info, ArrowRight, Layers } from 'lucide-react';
import downloadBanner from '../assets/images/minecraft_download_banner_1783418554694.jpg';

export default function AboutAndDownload() {
  return (
    <section id="download" className="py-16 md:py-24 bg-[#FAF8FD] border-y border-border-custom px-4 md:px-8 select-none">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
        
        {/* Left Column: Tentang FazoreCraft */}
        <div className="lg:col-span-7 flex flex-col justify-between space-y-6 md:space-y-8 bg-white border border-border-custom rounded-2xl p-6 md:p-10 shadow-sm hover:shadow-md transition-all duration-300">
          <div className="space-y-4 md:space-y-6">
            <div className="inline-flex items-center space-x-2 bg-primary/5 px-3 py-1 rounded-full text-xs font-bold text-secondary uppercase tracking-widest">
              <Info className="w-3.5 h-3.5 text-accent" />
              <span>Tentang Kami</span>
            </div>
            
            <h2 className="text-2xl md:text-3xl font-extrabold text-primary font-heading leading-tight">
              Apa itu FazoreCraft?
            </h2>
            
            <p className="text-sm md:text-base text-text-custom/75 leading-relaxed font-medium">
              FazoreCraft merupakan komunitas yang dibangun untuk memberikan pengumuman server, menjadi tempat pemain berdiskusi, mencari teman bermain, berbagi informasi, serta mengikuti perkembangan terbaru server.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-border-custom/60">
            <div className="flex items-start space-x-3">
              <div className="p-2 rounded-lg bg-accent/10 text-accent">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-primary">Komunitas Aman</h4>
                <p className="text-xs text-text-custom/60 mt-0.5">Sistem moderasi aktif menjaga ketertiban chat.</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="p-2 rounded-lg bg-secondary/10 text-secondary">
                <Heart className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-primary">Tempat Bermain Bersama</h4>
                <p className="text-xs text-text-custom/60 mt-0.5">Cari kawan mabar Minecraft Bedrock seru.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Download Minecraft Bedrock Card */}
        <div 
          className="lg:col-span-5 text-white rounded-2xl p-6 md:p-10 flex flex-col justify-between shadow-lg relative overflow-hidden group border border-primary/20"
          style={{
            backgroundImage: `linear-gradient(135deg, rgba(52, 33, 78, 0.95), rgba(90, 70, 133, 0.9)), url(${downloadBanner})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          {/* Subtle background abstract shapes */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full transform translate-x-8 -translate-y-8 group-hover:scale-125 transition-transform duration-500"></div>
          <div className="absolute -bottom-8 -left-8 w-40 h-40 bg-accent/10 rounded-full blur-xl"></div>
          
          <div className="space-y-4 relative z-10">
            <span className="bg-white/15 text-white border border-white/20 text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full inline-flex items-center gap-1.5 backdrop-blur-sm">
              <Layers className="w-3.5 h-3.5 text-accent-light" />
              DOWNLOAD CLIENT
            </span>
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight font-heading">
              Minecraft Bedrock
            </h2>
            <p className="text-xs md:text-sm text-white/85 leading-relaxed font-medium">
              Unduh versi Minecraft Bedrock Edition (MCBE) untuk masuk dan bermain di server FazoreCraft. Hubungkan versi yang cocok untuk petualangan tanpa hambatan.
            </p>
            <div className="bg-white/5 rounded-lg p-3.5 border border-white/10 text-xs text-white/90 font-mono backdrop-blur-sm">
              <p className="font-semibold text-accent-light">Versi: 1.20.0 – 1.21.120</p>
              <p className="text-[10px] text-white/60 mt-1">Platform: Android (APK File Client)</p>
            </div>
          </div>

          <div className="pt-6 relative z-10">
            <a
              href="https://www.mediafire.com/file/u40mq8mswjtqwr7/minecraft-1-21-130.apk/file"
              target="_blank"
              referrerPolicy="no-referrer"
              className="w-full bg-white hover:bg-[#FAF8FD] text-primary hover:text-secondary font-bold py-4 px-6 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 flex items-center justify-center space-x-2.5 text-sm"
            >
              <DownloadCloud className="w-5 h-5 text-accent animate-bounce" />
              <span>Download Minecraft Bedrock</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </a>
            <p className="text-[10px] text-white/55 text-center mt-3 leading-tight">
              Unduhan eksternal disediakan via tautan Mediafire komunitas, bukan file berlisensi resmi dari Mojang Studios.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
