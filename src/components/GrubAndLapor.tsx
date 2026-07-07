import React from 'react';
import { 
  MessageSquare, Vote, Smartphone, Award, ExternalLink, 
  User, ShieldAlert, BadgeHelp, CheckCircle
} from 'lucide-react';

export default function GrubAndLapor() {
  const links = [
    {
      title: "Link Grub Chat",
      url: "https://fazore.my.id/wa",
      icon: MessageSquare,
      color: "bg-[#25D366]/10 text-[#25D366] hover:bg-[#25D366]/20",
      desc: "Grup WhatsApp utama tempat seluruh info bergulir."
    },
    {
      title: "Link Vote Server",
      url: "https://fazore.my.id/vote",
      icon: Vote,
      color: "bg-amber-100 text-amber-700 hover:bg-amber-200",
      desc: "Vote server kami setiap hari untuk mendukung kemajuan."
    },
    {
      title: "Link Minecraft (MC)",
      url: "https://www.mediafire.com/file/u40mq8mswjtqwr7/minecraft-1-21-130.apk/file",
      icon: Smartphone,
      color: "bg-sky-100 text-sky-700 hover:bg-sky-200",
      desc: "Unduh file APK client Minecraft Bedrock Edition."
    },
    {
      title: "Donate Server",
      url: "https://sociabuzz.com/fazorecraft",
      icon: Award,
      color: "bg-rose-100 text-rose-700 hover:bg-rose-200",
      desc: "Dukung operasional server secara sukarela via Sociabuzz."
    },
    {
      title: "Join Komunitas Discord!",
      url: "https://s.id/fazorediscord",
      icon: ExternalLink,
      color: "bg-indigo-100 text-indigo-700 hover:bg-indigo-200",
      desc: "Diskusi suara, pengumuman, dan obrolan mabar di Discord."
    }
  ];

  const rules = [
    "Dilarang Tindakan Bullying, Rasis, Sara, Toxic",
    "Dilarang Tindakan Spam Chat Dan Sticker NSFW 18+",
    "Dilarang Keras Promosi Link YouTube, Store Dll Yang tidak berkaitan dengan FazoreCraft",
    "Dilarang Membahas server lain",
    "Dilarang membully atmin (atmin masih kecik bg)",
    "Jangan tag admin bila tidak ada keperluan/kepentingan",
    "Promosi server lain = server lu sampah",
    "Tag grub status kick"
  ];

  return (
    <section id="grub-chat" className="py-16 md:py-24 bg-white px-4 md:px-8 select-none">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12">
        
        {/* Left Column - Grub Chat & Core Links */}
        <div className="lg:col-span-5 space-y-6 md:space-y-8">
          
          <div className="bg-[#FAF8FD] border border-border-custom rounded-2xl p-6 md:p-8 space-y-6 shadow-sm hover:shadow-md transition-all duration-300">
            <div className="space-y-3">
              <div className="inline-flex items-center space-x-1 bg-primary/5 px-3 py-1 rounded-full">
                <span className="text-[10px] font-bold text-accent uppercase tracking-widest font-heading">
                  FAZORECRAFT
                </span>
              </div>
              <h2 className="text-2xl md:text-3xl font-extrabold text-primary font-heading">
                Grub Chat
              </h2>
              <p className="text-xs md:text-sm text-text-custom/70 leading-relaxed font-medium">
                Grub Chat ini dibuat untuk memberitahukan informasi atau mencari teman bermain di FazoreCraft.
              </p>
            </div>

            {/* List of Links */}
            <div className="space-y-4">
              {links.map((link, idx) => {
                const IconComponent = link.icon;
                return (
                  <a
                    key={idx}
                    href={link.url}
                    target="_blank"
                    referrerPolicy="no-referrer"
                    className="flex items-start p-3 bg-white hover:bg-[#FAF8FD] border border-border-custom hover:border-accent/40 rounded-xl transition-all duration-300 group"
                  >
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 mr-3.5 transition-colors ${link.color}`}>
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-1">
                        <span className="text-xs md:text-sm font-bold text-primary group-hover:text-accent transition-colors">
                          {link.title}
                        </span>
                        <ExternalLink className="w-3 h-3 text-text-custom/40 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                      <p className="text-[10px] md:text-xs text-text-custom/55 truncate mt-0.5 font-medium">
                        {link.url}
                      </p>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>

        </div>

        {/* Right Column - Lapor & Rules */}
        <div className="lg:col-span-7 space-y-6 md:space-y-8">
          
          {/* Lapor Player / Bug / Admin Rank Card */}
          <div className="bg-white border border-border-custom rounded-2xl p-6 md:p-8 shadow-sm hover:shadow-md transition-all duration-300 relative overflow-hidden grid grid-cols-1 md:grid-cols-12 gap-6">
            
            <div className="md:col-span-7 space-y-5">
              <div className="space-y-1">
                <span className="text-[10px] font-extrabold tracking-widest uppercase text-accent font-heading block">SUPPORT HUB</span>
                <h3 className="text-xl md:text-2xl font-extrabold text-primary font-heading">
                  Lapor Player / Bug / Admin Rank
                </h3>
                <p className="text-xs text-text-custom/60 font-medium">
                  Ada masalah dengan pemain lain? Menemukan bug atau ingin melakukan klaim pangkat admin? Hubungi admin resmi kami langsung via WhatsApp.
                </p>
              </div>

              <div className="space-y-3">
                {/* Admin 1 */}
                <a 
                  href="https://wa.me/6285391954798" 
                  target="_blank" 
                  referrerPolicy="no-referrer"
                  className="flex items-center justify-between p-3.5 bg-bg-custom hover:bg-border-custom/40 border border-border-custom rounded-xl transition-all group"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs">
                      A1
                    </div>
                    <div>
                      <span className="text-xs font-bold text-primary block">Admin 1</span>
                      <span className="text-xs font-mono text-text-custom/60">0853-9195-4798</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-1.5 text-xs text-success-custom font-bold bg-success-custom/5 px-2.5 py-1 rounded-lg">
                    {/* SVG WhatsApp icon inside badge */}
                    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.97C16.579 1.963 14.1 .943 11.998.943c-5.44 0-9.866 4.372-9.87 9.802 0 1.814.504 3.59 1.46 5.18l-.997 3.637 3.734-.972zm11.367-7.46c-.29-.145-1.71-.843-1.976-.94-.266-.097-.46-.145-.653.145-.193.29-.75.94-.917 1.132-.167.193-.334.218-.624.073-.29-.145-1.224-.45-2.33-1.438-.862-.77-1.443-1.72-1.613-2.01-.17-.29-.018-.448.127-.592.13-.13.29-.338.435-.507.145-.17.193-.29.29-.483.097-.193.048-.36-.024-.507-.072-.145-.653-1.57-.894-2.15-.236-.569-.475-.493-.653-.502-.17-.008-.362-.01-.555-.01s-.507.072-.773.36c-.266.29-1.014.99-1.014 2.415 0 1.425 1.038 2.8 1.183 3c.145.193 2.043 3.12 4.948 4.377.69.299 1.23.478 1.65.61.693.22 1.325.19 1.824.115.556-.083 1.71-.698 1.952-1.373.242-.676.242-1.256.17-1.373-.072-.115-.266-.19-.556-.335z"/>
                    </svg>
                    <span>Hubungi</span>
                  </div>
                </a>

                {/* Admin 2 */}
                <a 
                  href="https://wa.me/6281351658537" 
                  target="_blank" 
                  referrerPolicy="no-referrer"
                  className="flex items-center justify-between p-3.5 bg-bg-custom hover:bg-border-custom/40 border border-border-custom rounded-xl transition-all group"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-9 h-9 rounded-full bg-secondary/10 flex items-center justify-center text-secondary font-bold text-xs">
                      A2
                    </div>
                    <div>
                      <span className="text-xs font-bold text-primary block">Admin 2</span>
                      <span className="text-xs font-mono text-text-custom/60">0813-5165-8537</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-1.5 text-xs text-success-custom font-bold bg-success-custom/5 px-2.5 py-1 rounded-lg">
                    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.97C16.579 1.963 14.1 .943 11.998.943c-5.44 0-9.866 4.372-9.87 9.802 0 1.814.504 3.59 1.46 5.18l-.997 3.637 3.734-.972zm11.367-7.46c-.29-.145-1.71-.843-1.976-.94-.266-.097-.46-.145-.653.145-.193.29-.75.94-.917 1.132-.167.193-.334.218-.624.073-.29-.145-1.224-.45-2.33-1.438-.862-.77-1.443-1.72-1.613-2.01-.17-.29-.018-.448.127-.592.13-.13.29-.338.435-.507.145-.17.193-.29.29-.483.097-.193.048-.36-.024-.507-.072-.145-.653-1.57-.894-2.15-.236-.569-.475-.493-.653-.502-.17-.008-.362-.01-.555-.01s-.507.072-.773.36c-.266.29-1.014.99-1.014 2.415 0 1.425 1.038 2.8 1.183 3c.145.193 2.043 3.12 4.948 4.377.69.299 1.23.478 1.65.61.693.22 1.325.19 1.824.115.556-.083 1.71-.698 1.952-1.373.242-.676.242-1.256.17-1.373-.072-.115-.266-.19-.556-.335z"/>
                    </svg>
                    <span>Hubungi</span>
                  </div>
                </a>
              </div>
            </div>

            {/* Right side decoration: Blocky character avatar (SVG vector) */}
            <div className="md:col-span-5 flex items-center justify-center bg-bg-custom/50 rounded-xl p-4 border border-border-custom relative">
              <svg viewBox="0 0 100 120" className="w-full max-w-[120px] h-auto">
                <defs>
                  <linearGradient id="charGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#7D6AC8" />
                    <stop offset="100%" stopColor="#34214E" />
                  </linearGradient>
                </defs>
                {/* Background aura */}
                <circle cx="50" cy="60" r="40" fill="#7D6AC8" fillOpacity="0.1" />
                {/* Character Head */}
                <rect x="35" y="25" width="30" height="30" rx="4" fill="url(#charGrad)" />
                {/* Face Pixels */}
                <rect x="42" y="35" width="5" height="5" rx="1" fill="#fff" />
                <rect x="53" y="35" width="5" height="5" rx="1" fill="#fff" />
                <rect x="45" y="45" width="10" height="3" rx="1.5" fill="#FAF8FD" fillOpacity="0.8" />
                {/* Shoulders */}
                <rect x="20" y="60" width="60" height="40" rx="6" fill="#5A4685" />
                {/* Swords details on chest */}
                <line x1="30" y1="70" x2="70" y2="70" stroke="#7D6AC8" strokeWidth="4" strokeLinecap="round" />
              </svg>
            </div>

          </div>

          {/* RULES CHAT Card */}
          <div id="rules" className="bg-white border border-border-custom rounded-2xl p-6 md:p-8 shadow-sm hover:shadow-md transition-all duration-300 space-y-6">
            <div className="flex items-center space-x-3.5 border-b border-border-custom/80 pb-4">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-500">
                <ShieldAlert className="w-5.5 h-5.5" />
              </div>
              <div>
                <h3 className="text-lg md:text-xl font-extrabold text-primary font-heading flex items-center space-x-2">
                  <span>RULES CHAT</span>
                </h3>
                <p className="text-xs text-text-custom/50 font-medium">Peraturan grup chat komunitas FazoreCraft yang wajib dipatuhi.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {rules.map((rule, index) => (
                <div 
                  key={index} 
                  className="flex items-start space-x-3 p-3 rounded-xl bg-[#FAF8FD]/50 hover:bg-bg-custom border border-border-custom/50 hover:border-border-custom transition-all"
                >
                  <div className="w-6 h-6 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0 font-mono text-[11px] font-bold text-accent">
                    {index + 1}
                  </div>
                  <span className="text-xs md:text-sm font-medium text-text-custom/80 leading-relaxed pt-0.5">
                    {rule}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
