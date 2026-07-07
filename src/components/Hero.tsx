import React from 'react';
import { MessageSquare, Calendar, ChevronRight, Download, Users, Star, Sparkles } from 'lucide-react';
import heroScene from '../assets/images/minecraft_hero_scene_1783418454026.jpg';
import heroBg from '../assets/images/minecraft_bg_twilight_1783418476460.jpg';

export default function Hero() {
  return (
    <section 
      id="beranda" 
      className="relative pt-32 pb-16 md:pt-40 md:pb-28 overflow-hidden bg-gradient-to-b from-white via-[#FAF8FD]/50 to-[#FAF8FD]"
      style={{
        backgroundImage: `linear-gradient(to bottom, rgba(255, 255, 255, 0.9), rgba(250, 248, 253, 0.93)), url(${heroBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Background Decorative Blobs */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-accent/10 rounded-full blur-3xl -z-10 animate-pulse-slow"></div>
      <div className="absolute top-1/3 right-1/10 w-80 h-80 bg-primary/10 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Column (Content) */}
        <div className="lg:col-span-7 space-y-6 md:space-y-8 animate-fade-in text-center lg:text-left">
          
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 bg-primary/5 border border-border-custom px-3.5 py-1.5 rounded-full backdrop-blur-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse"></span>
            <span className="text-xs font-bold uppercase tracking-widest text-secondary font-heading flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-accent" />
              FAZORECRAFT INDONESIA
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-primary leading-tight font-heading">
            Selamat Datang di <br />
            <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              FazoreCraft
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-base md:text-lg text-text-custom/75 leading-relaxed max-w-2xl mx-auto lg:mx-0 font-medium">
            Komunitas Minecraft Bedrock Indonesia yang menghadirkan server dengan berbagai fitur menarik, tempat bermain bersama, berdiskusi, dan mendapatkan informasi terbaru.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
            <a
              href="https://fazore.my.id/wa"
              target="_blank"
              referrerPolicy="no-referrer"
              className="w-full sm:w-auto bg-[#25D366] hover:bg-[#20ba56] text-white font-bold px-6 py-4 rounded-xl shadow-md hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center space-x-2.5 text-sm"
            >
              {/* Custom SVG WhatsApp icon for pixel-perfect matching */}
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.97C16.579 1.963 14.1 .943 11.998.943c-5.44 0-9.866 4.372-9.87 9.802 0 1.814.504 3.59 1.46 5.18l-.997 3.637 3.734-.972zm11.367-7.46c-.29-.145-1.71-.843-1.976-.94-.266-.097-.46-.145-.653.145-.193.29-.75.94-.917 1.132-.167.193-.334.218-.624.073-.29-.145-1.224-.45-2.33-1.438-.862-.77-1.443-1.72-1.613-2.01-.17-.29-.018-.448.127-.592.13-.13.29-.338.435-.507.145-.17.193-.29.29-.483.097-.193.048-.36-.024-.507-.072-.145-.653-1.57-.894-2.15-.236-.569-.475-.493-.653-.502-.17-.008-.362-.01-.555-.01s-.507.072-.773.36c-.266.29-1.014.99-1.014 2.415 0 1.425 1.038 2.8 1.183 3c.145.193 2.043 3.12 4.948 4.377.69.299 1.23.478 1.65.61.693.22 1.325.19 1.824.115.556-.083 1.71-.698 1.952-1.373.242-.676.242-1.256.17-1.373-.072-.115-.266-.19-.556-.335z"/>
              </svg>
              <span>Join Grub Chat</span>
            </a>

            <a
              href="https://s.id/fazorediscord"
              target="_blank"
              referrerPolicy="no-referrer"
              className="w-full sm:w-auto bg-[#5865F2] hover:bg-[#4752c4] text-white font-bold px-6 py-4 rounded-xl shadow-md hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center space-x-2.5 text-sm"
            >
              {/* Custom Discord icon */}
              <svg className="w-5 h-5 fill-current" viewBox="0 0 127.14 96.36">
                <path d="M107.7,8.07A105.15,105.15,0,0,0,77.26,0a77.19,77.19,0,0,0-3.3,6.83A96.67,96.67,0,0,0,53.22,6.83,77.19,77.19,0,0,0,49.88,0,105.15,105.15,0,0,0,19.44,8.07C3.66,31.58-1.86,54.65,1,77.53A105.73,105.73,0,0,0,32,96.36a77.7,77.7,0,0,0,6.63-10.85,68.43,68.43,0,0,1-10.5-5c.88-.65,1.72-1.34,2.51-2a75.58,75.58,0,0,0,73,0c.79.7,1.63,1.39,2.51,2a68.43,68.43,0,0,1-10.5,5,77.7,77.7,0,0,0,6.63,10.85,105.73,105.73,0,0,0,31-18.83C129.87,48.12,123.44,25.32,107.7,8.07ZM42.45,65.69C36.18,65.69,31,60,31,53S36.18,40.36,42.45,40.36,53.83,46,53.83,53,48.72,65.69,42.45,65.69Zm42.24,0C78.41,65.69,73.24,60,73.24,53S78.41,40.36,84.69,40.36,96.07,46,96.07,53,91,65.69,84.69,65.69Z"/>
              </svg>
              <span>Join Discord</span>
            </a>
          </div>
        </div>

        {/* Right Column (Premium Cinematic Minecraft Gameplay Image Card) */}
        <div className="lg:col-span-5 flex justify-center items-center relative select-none">
          <div className="relative w-full max-w-[460px] aspect-[4/3] flex items-center justify-center animate-float">
            
            {/* Glowing Decorative Backdrop Glass Panel */}
            <div className="absolute inset-0 bg-gradient-to-tr from-accent/20 to-primary/10 rounded-2xl blur-xl -z-10"></div>
            
            {/* Premium Frame Wrapper */}
            <div className="w-full h-full rounded-2xl overflow-hidden shadow-2xl border-4 border-white glass-effect p-2.5 relative group">
              {/* Gameplay Capture Badge */}
              <div className="absolute top-6 left-6 bg-primary/95 text-white text-[10px] font-bold tracking-widest px-3 py-1.5 rounded-lg border border-white/10 z-20 flex items-center gap-1.5 shadow-md">
                <Star className="w-3.5 h-3.5 text-amber-400 fill-current" />
                <span>IN-GAME SCENERY</span>
              </div>

              {/* Shaders Active Badge */}
              <div className="absolute bottom-6 right-6 bg-accent/90 text-white text-[10px] font-bold tracking-widest px-3 py-1.5 rounded-lg border border-white/15 z-20 flex items-center gap-1.5 shadow-md">
                <span className="w-1.5 h-1.5 rounded-full bg-success-custom animate-pulse"></span>
                <span>SHADERS ACTIVE</span>
              </div>

              {/* Real Game screenshot */}
              <div className="w-full h-full rounded-xl overflow-hidden relative">
                <img 
                  src={heroScene} 
                  alt="FazoreCraft Premium Minecraft gameplay scenery" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                
                {/* Visual ambient darkening filter */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary/35 via-transparent to-transparent pointer-events-none"></div>
              </div>
            </div>

            {/* Glowing Ring */}
            <div className="absolute inset-0 border-[6px] border-accent/15 rounded-2xl scale-102 pointer-events-none -z-10 animate-pulse"></div>
          </div>
        </div>

      </div>
    </section>
  );
}
