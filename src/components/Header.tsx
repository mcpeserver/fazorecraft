import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronDown, ExternalLink, Code, Users, Phone, Shield, ArrowUpRight } from 'lucide-react';
import { DevConfig } from '../types';

interface HeaderProps {
  devConfig: DevConfig;
}

export default function Header({ devConfig }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDevDropdownOpen, setIsDevDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 90; // account for sticky header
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
    <>
      {/* TOP BAR */}
      <div className="bg-primary text-white text-xs h-[38px] flex items-center justify-between px-4 md:px-8 border-b border-white/5 fixed top-0 left-0 w-full z-50 select-none">
        <div className="flex items-center space-x-4">
          <span className="flex items-center space-x-1.5">
            <span className="inline-block w-2 h-2 rounded-full bg-success-custom animate-pulse"></span>
            <span className="font-medium tracking-wide">Status: Online</span>
          </span>
          <span className="text-white/40">|</span>
          <span className="text-white/90">Minecraft Bedrock Server</span>
          <span className="text-white/40 hidden sm:inline">|</span>
          <span className="text-white/90 hidden sm:inline">MCBE Only</span>
        </div>

        {/* Developer Network Link in Top Bar */}
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setIsDevDropdownOpen(!isDevDropdownOpen)}
            className="flex items-center space-x-1 text-white/90 hover:text-white font-medium transition-colors cursor-pointer text-xs"
          >
            <Code className="w-3.5 h-3.5 text-accent" />
            <span>Developer Network</span>
            <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${isDevDropdownOpen ? 'rotate-180' : ''}`} />
          </button>
        </div>

        {/* Developer Dropdown Container */}
        {isDevDropdownOpen && (
          <div className="absolute right-4 md:right-8 top-[38px] w-72 bg-white rounded-b-xl shadow-xl border border-border-custom text-text-custom p-4 z-50 animate-fade-in">
            <div className="flex items-center space-x-2 border-b border-border-custom pb-2.5 mb-2.5">
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                <Code className="w-4 h-4 text-primary" />
              </div>
              <div>
                <p className="font-semibold text-xs text-primary">Developer by {devConfig.name}</p>
                <a 
                  href={`https://wa.me/${devConfig.contact.whatsapp}`} 
                  target="_blank" 
                  referrerPolicy="no-referrer" 
                  className="text-[10px] text-accent font-medium hover:underline flex items-center space-x-0.5"
                >
                  <span>WA: {devConfig.contact.whatsapp}</span>
                </a>
              </div>
            </div>

            <div className="space-y-2 text-xs">
              <div>
                <p className="text-[10px] text-text-custom/50 font-bold tracking-wider uppercase mb-1">Other Server Web</p>
                <a 
                  href={devConfig.website.portfolio} 
                  target="_blank" 
                  referrerPolicy="no-referrer" 
                  className="flex items-center justify-between p-2 rounded-lg hover:bg-bg-custom border border-transparent hover:border-border-custom transition-all text-primary font-medium"
                >
                  <span className="truncate">Website Portfolio & Server Lain</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-accent" />
                </a>
              </div>

              <div>
                <p className="text-[10px] text-text-custom/50 font-bold tracking-wider uppercase mb-1">Developer Community</p>
                <a 
                  href={devConfig.community.website} 
                  target="_blank" 
                  referrerPolicy="no-referrer" 
                  className="flex items-center justify-between p-2 rounded-lg hover:bg-bg-custom border border-transparent hover:border-border-custom transition-all text-primary font-medium mb-1"
                >
                  <span className="truncate">{devConfig.community.name}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-accent" />
                </a>
                <a 
                  href={devConfig.community.discord} 
                  target="_blank" 
                  referrerPolicy="no-referrer" 
                  className="flex items-center justify-between p-2 rounded-lg bg-indigo-50/50 hover:bg-indigo-50 text-indigo-700 font-medium border border-indigo-100 transition-all rounded-lg"
                >
                  <span className="truncate">Join Dev Discord</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Spacer to preserve document flow since TOP BAR is fixed */}
      <div className="h-[38px]"></div>

      {/* STICKY HEADER */}
      <header
        id="header-nav"
        className={`fixed left-0 w-full z-40 transition-all duration-300 ${
          isScrolled
            ? 'top-[38px] bg-white/80 backdrop-blur-md shadow-sm border-b border-border-custom/50'
            : 'top-[38px] bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 md:h-20 flex items-center justify-between">
          {/* Logo */}
          <div 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} 
            className="flex items-center space-x-2 cursor-pointer group"
          >
            <span className="text-xl md:text-2xl font-bold tracking-tight text-primary font-heading relative">
              fazorecraft<span className="text-accent text-2xl md:text-3xl leading-none">.</span>
              <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-accent transition-all duration-300 group-hover:w-full"></span>
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-6 xl:space-x-8">
            <button onClick={() => scrollToSection('beranda')} className="text-sm font-medium text-text-custom/80 hover:text-primary hover:scale-105 transition-all cursor-pointer">Beranda</button>
            <button onClick={() => scrollToSection('server-info')} className="text-sm font-medium text-text-custom/80 hover:text-primary hover:scale-105 transition-all cursor-pointer">Server</button>
            <button onClick={() => scrollToSection('grub-chat')} className="text-sm font-medium text-text-custom/80 hover:text-primary hover:scale-105 transition-all cursor-pointer">Komunitas</button>
            <button onClick={() => scrollToSection('download')} className="text-sm font-medium text-text-custom/80 hover:text-primary hover:scale-105 transition-all cursor-pointer">Download</button>
            <button onClick={() => scrollToSection('vote')} className="text-sm font-medium text-text-custom/80 hover:text-primary hover:scale-105 transition-all cursor-pointer">Vote</button>
            <button onClick={() => scrollToSection('rules')} className="text-sm font-medium text-text-custom/80 hover:text-primary hover:scale-105 transition-all cursor-pointer">Rules</button>
            <button onClick={() => scrollToSection('kontak')} className="text-sm font-medium text-text-custom/80 hover:text-primary hover:scale-105 transition-all cursor-pointer">Kontak</button>
          </nav>

          {/* Action Button */}
          <div className="hidden lg:flex items-center space-x-4">
            <button
              onClick={() => scrollToSection('grub-chat')}
              className="bg-primary hover:bg-secondary text-white text-sm font-semibold px-5 py-2.5 rounded-xl shadow-md transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
            >
              Gabung Sekarang
            </button>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl text-primary hover:bg-border-custom transition-colors"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-border-custom shadow-lg animate-fade-in">
            <div className="px-4 py-6 space-y-4 flex flex-col">
              <button onClick={() => scrollToSection('beranda')} className="text-left py-2.5 px-4 font-semibold text-text-custom hover:bg-bg-custom rounded-xl transition-all">Beranda</button>
              <button onClick={() => scrollToSection('server-info')} className="text-left py-2.5 px-4 font-semibold text-text-custom hover:bg-bg-custom rounded-xl transition-all">Server</button>
              <button onClick={() => scrollToSection('grub-chat')} className="text-left py-2.5 px-4 font-semibold text-text-custom hover:bg-bg-custom rounded-xl transition-all">Komunitas</button>
              <button onClick={() => scrollToSection('download')} className="text-left py-2.5 px-4 font-semibold text-text-custom hover:bg-bg-custom rounded-xl transition-all">Download</button>
              <button onClick={() => scrollToSection('vote')} className="text-left py-2.5 px-4 font-semibold text-text-custom hover:bg-bg-custom rounded-xl transition-all">Vote</button>
              <button onClick={() => scrollToSection('rules')} className="text-left py-2.5 px-4 font-semibold text-text-custom hover:bg-bg-custom rounded-xl transition-all">Rules</button>
              <button onClick={() => scrollToSection('kontak')} className="text-left py-2.5 px-4 font-semibold text-text-custom hover:bg-bg-custom rounded-xl transition-all">Kontak</button>
              
              <div className="border-t border-border-custom pt-4 px-4 space-y-3">
                <button
                  onClick={() => scrollToSection('grub-chat')}
                  className="w-full bg-primary hover:bg-secondary text-white font-semibold py-3 px-4 rounded-xl shadow-md text-center block transition-all"
                >
                  Gabung Sekarang
                </button>
                <div className="bg-bg-custom rounded-xl p-3 border border-border-custom">
                  <p className="text-xs text-text-custom/50 font-bold tracking-wider uppercase mb-1 flex items-center space-x-1">
                    <Code className="w-3 h-3 text-accent" />
                    <span>Developer by {devConfig.name}</span>
                  </p>
                  <div className="flex flex-col space-y-1.5 text-xs">
                    <a 
                      href={devConfig.website.portfolio} 
                      target="_blank" 
                      referrerPolicy="no-referrer" 
                      className="text-primary hover:text-accent font-medium flex items-center justify-between"
                    >
                      <span>Website Server Lain & Portfolio</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                    <a 
                      href={devConfig.community.website} 
                      target="_blank" 
                      referrerPolicy="no-referrer" 
                      className="text-primary hover:text-accent font-medium flex items-center justify-between"
                    >
                      <span>{devConfig.community.name}</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
