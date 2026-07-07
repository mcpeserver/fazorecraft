import React, { useState, useEffect } from 'react';
import { ArrowUp, Loader2 } from 'lucide-react';
import { useDevConfig } from './hooks/useDevConfig';
import { ServerInfo } from './types';
import Header from './components/Header';
import Hero from './components/Hero';
import ServerInfoBar from './components/ServerInfoBar';
import AboutAndDownload from './components/AboutAndDownload';
import GrubAndLapor from './components/GrubAndLapor';
import CommunityFeatures from './components/CommunityFeatures';
import VoteSection from './components/VoteSection';
import CtaSection from './components/CtaSection';
import FaqSection from './components/FaqSection';
import Footer from './components/Footer';

const STATIC_SERVER_INFO: ServerInfo = {
  ip: "play.fazorecraft.xyz",
  port: 19132,
  versi: "1.20.0 – 1.21.120",
  status: "Online",
  platform: "MCBE Only"
};

export default function App() {
  const { config, loading: configLoading } = useDevConfig();
  const [showLoading, setShowLoading] = useState(true);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    // Elegant minimum loading screen for premium brand feeling
    const timer = setTimeout(() => {
      setShowLoading(false);
    }, 1200);

    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  if (showLoading) {
    return (
      <div className="fixed inset-0 bg-primary flex flex-col items-center justify-center z-50 select-none">
        <div className="space-y-4 text-center animate-pulse">
          <h1 className="text-3xl md:text-4xl font-extrabold text-white font-heading tracking-tight">
            fazorecraft<span className="text-accent text-5xl">.</span>
          </h1>
          <div className="flex items-center justify-center space-x-2 text-white/65 text-xs font-semibold tracking-wide">
            <Loader2 className="w-4 h-4 animate-spin text-accent" />
            <span>Memuat Server Komunitas...</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg-custom text-text-custom selection:bg-accent selection:text-white relative font-sans overflow-x-hidden antialiased">
      
      {/* Dynamic Header */}
      <Header devConfig={config} />

      {/* Main Content Layout */}
      <main className="relative">
        {/* Hero Section */}
        <Hero />

        {/* Server stats / Quick info */}
        <ServerInfoBar serverInfo={STATIC_SERVER_INFO} />

        {/* About & Client Download Section */}
        <AboutAndDownload />

        {/* Core Links, WhatsApp Group, Rules, Admins */}
        <GrubAndLapor />

        {/* Key Features / Selling points */}
        <CommunityFeatures />

        {/* Vote Cards Block */}
        <VoteSection />

        {/* Dynamic CTA */}
        <CtaSection />

        {/* Interactive FAQ Accordion */}
        <FaqSection />
      </main>

      {/* Footer with Developer Integration & Copyrights */}
      <Footer devConfig={config} serverInfo={STATIC_SERVER_INFO} />

      {/* BACK TO TOP BUTTON */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 p-3 bg-accent hover:bg-secondary text-white rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 z-40 cursor-pointer animate-fade-in group border border-white/10"
          title="Kembali ke Atas"
        >
          <ArrowUp className="w-5 h-5 group-hover:animate-bounce" />
        </button>
      )}

    </div>
  );
}
