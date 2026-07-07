import React from 'react';
import { Server, Phone, Code, Users, ExternalLink, Globe, Heart } from 'lucide-react';
import { DevConfig, ServerInfo } from '../types';

interface FooterProps {
  devConfig: DevConfig;
  serverInfo: ServerInfo;
}

export default function Footer({ devConfig, serverInfo }: FooterProps) {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 90;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer id="kontak" className="bg-primary text-white pt-16 pb-8 border-t border-white/5 relative z-20 select-none">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Main Footer Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 pb-12 border-b border-white/10">
          
          {/* Column 1: Brand / About */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center space-x-2">
              <span className="text-2xl font-bold tracking-tight font-heading">
                fazorecraft<span className="text-accent text-3xl">.</span>
              </span>
            </div>
            <p className="text-xs md:text-sm text-white/70 leading-relaxed font-medium">
              Komunitas Minecraft Bedrock terbaik dan terpercaya. Menghadirkan tempat berkumpul mabar paling aman, nyaman, dan ramah untuk pemain Indonesia.
            </p>
            {/* Social icons */}
            <div className="flex items-center space-x-3.5 pt-2">
              <a 
                href="https://s.id/fazorediscord" 
                target="_blank" 
                referrerPolicy="no-referrer" 
                className="w-8.5 h-8.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/80 hover:text-white flex items-center justify-center transition-colors border border-white/5"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 127.14 96.36">
                  <path d="M107.7,8.07A105.15,105.15,0,0,0,77.26,0a77.19,77.19,0,0,0-3.3,6.83A96.67,96.67,0,0,0,53.22,6.83,77.19,77.19,0,0,0,49.88,0,105.15,105.15,0,0,0,19.44,8.07C3.66,31.58-1.86,54.65,1,77.53A105.73,105.73,0,0,0,32,96.36a77.7,77.7,0,0,0,6.63-10.85,68.43,68.43,0,0,1-10.5-5c.88-.65,1.72-1.34,2.51-2a75.58,75.58,0,0,0,73,0c.79.7,1.63,1.39,2.51,2a75.58,75.58,0,0,0,73,0c.79.7,1.63,1.39,2.51,2a68.43,68.43,0,0,1-10.5,5,77.7,77.7,0,0,0,6.63,10.85,105.73,105.73,0,0,0,31-18.83C129.87,48.12,123.44,25.32,107.7,8.07ZM42.45,65.69C36.18,65.69,31,60,31,53S36.18,40.36,42.45,40.36,53.83,46,53.83,53,48.72,65.69,42.45,65.69Zm42.24,0C78.41,65.69,73.24,60,73.24,53S78.41,40.36,84.69,40.36,96.07,46,96.07,53,91,65.69,84.69,65.69Z"/>
                </svg>
              </a>
              <a 
                href="https://fazore.my.id/wa" 
                target="_blank" 
                referrerPolicy="no-referrer" 
                className="w-8.5 h-8.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/80 hover:text-white flex items-center justify-center transition-colors border border-white/5"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.97C16.579 1.963 14.1 .943 11.998.943c-5.44 0-9.866 4.372-9.87 9.802 0 1.814.504 3.59 1.46 5.18l-.997 3.637 3.734-.972zm11.367-7.46c-.29-.145-1.71-.843-1.976-.94-.266-.097-.46-.145-.653.145-.193.29-.75.94-.917 1.132-.167.193-.334.218-.624.073-.29-.145-1.224-.45-2.33-1.438-.862-.77-1.443-1.72-1.613-2.01-.17-.29-.018-.448.127-.592.13-.13.29-.338.435-.507.145-.17.193-.29.29-.483.097-.193.048-.36-.024-.507-.072-.145-.653-1.57-.894-2.15-.236-.569-.475-.493-.653-.502-.17-.008-.362-.01-.555-.01s-.507.072-.773.36c-.266.29-1.014.99-1.014 2.415 0 1.425 1.038 2.8 1.183 3c.145.193 2.043 3.12 4.948 4.377.69.299 1.23.478 1.65.61.693.22 1.325.19 1.824.115.556-.083 1.71-.698 1.952-1.373.242-.676.242-1.256.17-1.373-.072-.115-.266-.19-.556-.335z"/>
                </svg>
              </a>
              <a 
                href="https://www.youtube.com" 
                target="_blank" 
                referrerPolicy="no-referrer" 
                className="w-8.5 h-8.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/80 hover:text-white flex items-center justify-center transition-colors border border-white/5"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.11C19.517 3.545 12 3.545 12 3.545s-7.517 0-9.388.508a3.003 3.003 0 0 0-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 0 0 2.11 2.11c1.871.508 9.388.508 9.388.508s7.517 0 9.388-.508a3.003 3.003 0 0 0 2.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="md:col-span-2 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-accent font-heading">
              Navigasi
            </h4>
            <div className="flex flex-col space-y-2.5 text-xs font-semibold text-white/70">
              <button onClick={() => scrollToSection('beranda')} className="text-left hover:text-white transition-colors cursor-pointer">Beranda</button>
              <button onClick={() => scrollToSection('beranda')} className="text-left hover:text-white transition-colors cursor-pointer">Pengumuman</button>
              <button onClick={() => scrollToSection('grub-chat')} className="text-left hover:text-white transition-colors cursor-pointer">Grub Chat</button>
              <button onClick={() => scrollToSection('vote')} className="text-left hover:text-white transition-colors cursor-pointer">Vote Server</button>
              <button onClick={() => scrollToSection('download')} className="text-left hover:text-white transition-colors cursor-pointer">Minecraft</button>
              <button onClick={() => scrollToSection('grub-chat')} className="text-left hover:text-white transition-colors cursor-pointer">Donate</button>
              <button onClick={() => scrollToSection('rules')} className="text-left hover:text-white transition-colors cursor-pointer">Rules Chat</button>
              <button onClick={() => scrollToSection('kontak')} className="text-left hover:text-white transition-colors cursor-pointer">Kontak</button>
            </div>
          </div>

          {/* Column 3: Info Server */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-accent font-heading">
              Info Server
            </h4>
            <div className="space-y-3 text-xs font-semibold text-white/70">
              <div className="flex items-center space-x-2">
                <Server className="w-4 h-4 text-accent shrink-0" />
                <span className="font-mono">IP: {serverInfo.ip}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Globe className="w-4 h-4 text-accent shrink-0" />
                <span className="font-mono">Port: {serverInfo.port}</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="w-4 text-center text-[10px] text-accent font-bold">V</span>
                <span className="font-mono">Versi: {serverInfo.versi}</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="w-4 h-4 rounded bg-success-custom/20 border border-success-custom/30 inline-block shrink-0 flex items-center justify-center">
                  <span className="inline-block w-1.5 h-1.5 bg-success-custom rounded-full"></span>
                </span>
                <span className="uppercase tracking-wider">MCBE Only</span>
              </div>
            </div>
          </div>

          {/* Column 4: Premium Developer Block */}
          <div className="md:col-span-3 space-y-4 bg-white/5 border border-white/10 rounded-xl p-4.5">
            <h4 className="text-xs font-bold uppercase tracking-widest text-accent font-heading flex items-center space-x-1.5">
              <Code className="w-4 h-4 text-accent" />
              <span>Developer Panel</span>
            </h4>
            
            <div className="space-y-3.5 text-xs">
              <div>
                <p className="text-[10px] text-white/50 font-bold uppercase tracking-wider">Developed By</p>
                <p className="font-bold text-white mt-0.5">{devConfig.name}</p>
                <a 
                  href={`https://wa.me/${devConfig.contact.whatsapp}`} 
                  target="_blank" 
                  referrerPolicy="no-referrer"
                  className="text-[11px] text-accent hover:underline flex items-center space-x-1 mt-0.5"
                >
                  <Phone className="w-3 h-3" />
                  <span>WA: {devConfig.contact.whatsapp}</span>
                </a>
              </div>

              <div className="border-t border-white/10 pt-2.5">
                <p className="text-[10px] text-white/50 font-bold uppercase tracking-wider mb-1">Developer Community</p>
                <a 
                  href={devConfig.community.website} 
                  target="_blank" 
                  referrerPolicy="no-referrer"
                  className="flex items-center justify-between text-white/80 hover:text-white font-medium hover:underline py-0.5"
                >
                  <span>{devConfig.community.name}</span>
                  <ExternalLink className="w-3 h-3 text-white/40" />
                </a>
                <a 
                  href={devConfig.community.discord} 
                  target="_blank" 
                  referrerPolicy="no-referrer"
                  className="text-indigo-300 hover:text-indigo-200 font-bold flex items-center space-x-1 mt-1"
                >
                  <Users className="w-3.5 h-3.5" />
                  <span>Join Discord Community</span>
                </a>
              </div>

              <div className="border-t border-white/10 pt-2.5">
                <p className="text-[10px] text-white/50 font-bold uppercase tracking-wider mb-1">Other Server Web</p>
                <a 
                  href={devConfig.website.portfolio} 
                  target="_blank" 
                  referrerPolicy="no-referrer"
                  className="flex items-center justify-between text-white/85 hover:text-accent font-bold py-1 bg-white/5 rounded px-2 border border-white/5 hover:border-white/15 hover:bg-white/10 transition-all"
                >
                  <span className="truncate">See other servers</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Credit */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-8 text-xs font-semibold text-white/50">
          <p className="text-center sm:text-left mb-4 sm:mb-0">
            &copy; {new Date().getFullYear()} FazoreCraft. Seluruh hak cipta dilindungi.
          </p>
          <div className="flex items-center space-x-1">
            <span>Made with</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-current" />
            <span>for FazoreCraft Community</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
