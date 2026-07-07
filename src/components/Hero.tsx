import React, { useState } from 'react';
import { Sparkles, Copy, Check, Globe, Smartphone, Star } from 'lucide-react';
import heroScene from '../assets/images/minecraft_hero_scene_1783418454026.jpg';

export default function Hero() {
  const [copiedIp, setCopiedIp] = useState(false);
  const [copiedPort, setCopiedPort] = useState(false);

  const copyToClipboard = (text: string, type: 'ip' | 'port') => {
    navigator.clipboard.writeText(text);
    if (type === 'ip') {
      setCopiedIp(true);
      setTimeout(() => setCopiedIp(false), 2000);
    } else {
      setCopiedPort(true);
      setTimeout(() => setCopiedPort(false), 2000);
    }
  };

  return (
    <section 
      id="beranda" 
      className="relative pt-36 pb-20 md:pt-44 md:pb-32 overflow-hidden bg-[#120A1F] flex items-center min-h-[90vh]"
      style={{
        backgroundImage: `linear-gradient(to bottom, rgba(18, 10, 31, 0.4) 0%, rgba(18, 10, 31, 0.75) 60%, rgba(18, 10, 31, 0.98) 100%), url(${heroScene})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Dynamic Animated Particles / Light Beams */}
      <div className="absolute inset-0 bg-radial-at-t from-accent/15 via-transparent to-transparent pointer-events-none z-0"></div>
      
      <div className="max-w-7xl mx-auto px-4 md:px-8 w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Column (Content Panel with blur effect) */}
        <div className="lg:col-span-7 space-y-6 md:space-y-8 animate-fade-in text-center lg:text-left">
          
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 bg-white/10 border border-white/20 px-3.5 py-1.5 rounded-full backdrop-blur-md shadow-inner">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse"></span>
            <span className="text-xs font-bold uppercase tracking-widest text-white font-heading flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-accent-light" />
              FAZORECRAFT INDONESIA
            </span>
          </div>

          {/* Heading with text shadow to ensure perfect contrast */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight font-heading drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)]">
            Petualangan <br className="hidden md:inline" />
            Minecraft Bedrock <br />
            <span className="bg-gradient-to-r from-accent-light via-[#e5c3ff] to-white bg-clip-text text-transparent">
              Terbaik Dimulai Sini
            </span>
          </h1>

          {/* Subtitle with highly readable styling */}
          <p className="text-base md:text-lg text-white/90 leading-relaxed max-w-2xl mx-auto lg:mx-0 font-medium drop-shadow-md">
            Selamat datang di komunitas server Minecraft Bedrock Edition (MCBE) paling seru di Indonesia! Rasakan gameplay survival multiplayer terbaik, fitur premium, event mingguan, dan jalin persahabatan baru bersama ribuan pemain aktif lainnya.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
            <a
              href="https://fazore.my.id/wa"
              target="_blank"
              referrerPolicy="no-referrer"
              className="w-full sm:w-auto bg-[#25D366] hover:bg-[#20ba56] text-white font-bold px-7 py-4 rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center space-x-2.5 text-sm cursor-pointer border border-white/10"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.97C16.579 1.963 14.1 .943 11.998.943c-5.44 0-9.866 4.372-9.87 9.802 0 1.814.504 3.59 1.46 5.18l-.997 3.637 3.734-.972zm11.367-7.46c-.29-.145-1.71-.843-1.976-.94-.266-.097-.46-.145-.653.145-.193.29-.75.94-.917 1.132-.167.193-.334.218-.624.073-.29-.145-1.224-.45-2.33-1.438-.862-.77-1.443-1.72-1.613-2.01-.17-.29-.018-.448.127-.592.13-.13.29-.338.435-.507.145-.17.193-.29.29-.483.097-.193.048-.36-.024-.507-.072-.145-.653-1.57-.894-2.15-.236-.569-.475-.493-.653-.502-.17-.008-.362-.01-.555-.01s-.507.072-.773.36c-.266.29-1.014.99-1.014 2.415 0 1.425 1.038 2.8 1.183 3c.145.193 2.043 3.12 4.948 4.377.69.299 1.23.478 1.65.61.693.22 1.325.19 1.824.115.556-.083 1.71-.698 1.952-1.373.242-.676.242-1.256.17-1.373-.072-.115-.266-.19-.556-.335z"/>
              </svg>
              <span>Gabung Grup WhatsApp</span>
            </a>

            <a
              href="https://s.id/fazorediscord"
              target="_blank"
              referrerPolicy="no-referrer"
              className="w-full sm:w-auto bg-[#5865F2] hover:bg-[#4752c4] text-white font-bold px-7 py-4 rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center space-x-2.5 text-sm cursor-pointer border border-white/10"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 127.14 96.36">
                <path d="M107.7,8.07A105.15,105.15,0,0,0,77.26,0a77.19,77.19,0,0,0-3.3,6.83A96.67,96.67,0,0,0,53.22,6.83,77.19,77.19,0,0,0,49.88,0,105.15,105.15,0,0,0,19.44,8.07C3.66,31.58-1.86,54.65,1,77.53A105.73,105.73,0,0,0,32,96.36a77.7,77.7,0,0,0,6.63-10.85,68.43,68.43,0,0,1-10.5-5c.88-.65,1.72-1.34,2.51-2a75.58,75.58,0,0,0,73,0c.79.7,1.63,1.39,2.51,2a68.43,68.43,0,0,1-10.5,5,77.7,77.7,0,0,0,6.63,10.85,105.73,105.73,0,0,0,31-18.83C129.87,48.12,123.44,25.32,107.7,8.07ZM42.45,65.69C36.18,65.69,31,60,31,53S36.18,40.36,42.45,40.36,53.83,46,53.83,53,48.72,65.69,42.45,65.69Zm42.24,0C78.41,65.69,73.24,60,73.24,53S78.41,40.36,84.69,40.36,96.07,46,96.07,53,91,65.69,84.69,65.69Z"/>
              </svg>
              <span>Join Komunitas Discord</span>
            </a>
          </div>
        </div>

        {/* Right Column (Launcher Quick Info Panel) */}
        <div className="lg:col-span-5 flex justify-center items-center relative select-none animate-fade-in">
          {/* Neon shadow box backdrop */}
          <div className="absolute inset-0 bg-gradient-to-tr from-accent/20 to-secondary/25 rounded-3xl blur-2xl -z-10"></div>
          
          {/* Glass Card Launcher Style */}
          <div className="w-full max-w-[400px] bg-[#1a1230]/75 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-2xl relative">
            
            {/* Header of launcher panel */}
            <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-5">
              <div className="flex items-center space-x-2.5">
                <div className="w-2.5 h-2.5 rounded-full bg-success-custom animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.5)]"></div>
                <span className="text-xs font-bold text-white tracking-wider uppercase font-heading">
                  Server Status
                </span>
              </div>
              <div className="bg-white/5 border border-white/10 px-2.5 py-1 rounded-lg text-[10px] text-white/70 font-mono flex items-center gap-1">
                <Globe className="w-3 h-3 text-accent-light" />
                <span>BEDROCK (MCBE)</span>
              </div>
            </div>

            {/* Quick stats items */}
            <div className="space-y-4">
              
              {/* Server IP Item */}
              <div className="bg-white/5 border border-white/5 rounded-2xl p-4 flex flex-col justify-between hover:bg-white/8 hover:border-white/10 transition-all duration-300">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] font-bold text-white/50 tracking-widest uppercase">IP ADDRESS</span>
                  <span className="text-[10px] bg-accent/20 text-accent-light font-bold px-1.5 py-0.5 rounded uppercase">Default</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-base font-extrabold text-white font-mono tracking-tight select-all">
                    play.fazorecraft.xyz
                  </span>
                  <button
                    onClick={() => copyToClipboard('play.fazorecraft.xyz', 'ip')}
                    className="p-2 bg-white/5 hover:bg-accent hover:text-white rounded-lg transition-all duration-300 text-white/60 cursor-pointer"
                    title="Salin IP"
                  >
                    {copiedIp ? <Check className="w-4 h-4 text-white" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Server Port Item */}
              <div className="bg-white/5 border border-white/5 rounded-2xl p-4 flex flex-col justify-between hover:bg-white/8 hover:border-white/10 transition-all duration-300">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] font-bold text-white/50 tracking-widest uppercase">PORT</span>
                  <span className="text-[10px] bg-secondary/35 text-secondary-light font-bold px-1.5 py-0.5 rounded uppercase">Bedrock</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-base font-extrabold text-white font-mono tracking-tight select-all">
                    19132
                  </span>
                  <button
                    onClick={() => copyToClipboard('19132', 'port')}
                    className="p-2 bg-white/5 hover:bg-accent hover:text-white rounded-lg transition-all duration-300 text-white/60 cursor-pointer"
                    title="Salin Port"
                  >
                    {copiedPort ? <Check className="w-4 h-4 text-white" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Versi & Platform Info Group */}
              <div className="grid grid-cols-2 gap-3.5 pt-1">
                <div className="bg-white/5 border border-white/5 rounded-xl p-3 text-center">
                  <span className="block text-[9px] font-bold text-white/40 tracking-widest uppercase mb-1">VERSION</span>
                  <span className="text-xs font-bold text-white font-mono">1.20 - 1.21.x</span>
                </div>
                <div className="bg-white/5 border border-white/5 rounded-xl p-3 text-center">
                  <span className="block text-[9px] font-bold text-white/40 tracking-widest uppercase mb-1">PLATFORM</span>
                  <span className="text-xs font-bold text-white font-mono flex items-center justify-center gap-1">
                    <Smartphone className="w-3.5 h-3.5 text-accent-light" />
                    Android/iOS
                  </span>
                </div>
              </div>

            </div>

            {/* Bottom prompt */}
            <div className="mt-5 pt-4 border-t border-white/10 text-center">
              <span className="text-[10px] text-white/40 font-medium tracking-wide flex items-center justify-center gap-1.5">
                <Star className="w-3.5 h-3.5 text-amber-400 fill-current animate-pulse" />
                Mulai bermain sekarang bersama ribuan petualang!
              </span>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
