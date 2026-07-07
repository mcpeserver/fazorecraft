import React, { useState } from 'react';
import { Copy, Check, Server, Shield, Hash, Smartphone, Activity } from 'lucide-react';
import { ServerInfo } from '../types';

interface ServerInfoBarProps {
  serverInfo: ServerInfo;
}

export default function ServerInfoBar({ serverInfo }: ServerInfoBarProps) {
  const [copiedIP, setCopiedIP] = useState(false);
  const [copiedPort, setCopiedPort] = useState(false);

  const copyToClipboard = (text: string, type: 'ip' | 'port') => {
    navigator.clipboard.writeText(text).then(() => {
      if (type === 'ip') {
        setCopiedIP(true);
        setTimeout(() => setCopiedIP(false), 2000);
      } else {
        setCopiedPort(true);
        setTimeout(() => setCopiedPort(false), 2000);
      }
    });
  };

  return (
    <section id="server-info" className="py-8 relative z-20 -mt-10 px-4 md:px-8 select-none">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 bg-white border border-border-custom shadow-xl rounded-2xl p-6 md:p-8">
          
          {/* IP Card */}
          <div className="flex items-center space-x-4 p-4 rounded-xl hover:bg-bg-custom/50 border border-transparent hover:border-border-custom transition-all duration-300 group relative">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform duration-300">
              <Server className="w-6 h-6" />
            </div>
            <div className="flex-1 min-w-0">
              <span className="text-xs font-semibold text-text-custom/50 uppercase tracking-wider block">IP Server</span>
              <span className="text-base font-bold text-primary truncate block font-mono">{serverInfo.ip}</span>
            </div>
            <button
              onClick={() => copyToClipboard(serverInfo.ip, 'ip')}
              className="p-2 rounded-lg hover:bg-border-custom text-text-custom/60 hover:text-primary transition-colors cursor-pointer"
              title="Salin IP"
            >
              {copiedIP ? <Check className="w-4 h-4 text-success-custom animate-pulse-slow" /> : <Copy className="w-4 h-4" />}
            </button>
            {copiedIP && (
              <span className="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-primary text-white text-[10px] font-bold px-2 py-1 rounded shadow-md animate-fade-in">
                Tersalin!
              </span>
            )}
          </div>

          {/* Port Card */}
          <div className="flex items-center space-x-4 p-4 rounded-xl hover:bg-bg-custom/50 border border-transparent hover:border-border-custom transition-all duration-300 group relative">
            <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary group-hover:scale-110 transition-transform duration-300">
              <Hash className="w-6 h-6" />
            </div>
            <div className="flex-1 min-w-0">
              <span className="text-xs font-semibold text-text-custom/50 uppercase tracking-wider block">Port</span>
              <span className="text-base font-bold text-primary truncate block font-mono">{serverInfo.port}</span>
            </div>
            <button
              onClick={() => copyToClipboard(serverInfo.port.toString(), 'port')}
              className="p-2 rounded-lg hover:bg-border-custom text-text-custom/60 hover:text-primary transition-colors cursor-pointer"
              title="Salin Port"
            >
              {copiedPort ? <Check className="w-4 h-4 text-success-custom animate-pulse-slow" /> : <Copy className="w-4 h-4" />}
            </button>
            {copiedPort && (
              <span className="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-primary text-white text-[10px] font-bold px-2 py-1 rounded shadow-md animate-fade-in">
                Tersalin!
              </span>
            )}
          </div>

          {/* Version Card */}
          <div className="flex items-center space-x-4 p-4 rounded-xl hover:bg-bg-custom/50 border border-transparent hover:border-border-custom transition-all duration-300 group">
            <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center text-accent group-hover:scale-110 transition-transform duration-300">
              <Smartphone className="w-6 h-6" />
            </div>
            <div className="flex-1 min-w-0">
              <span className="text-xs font-semibold text-text-custom/50 uppercase tracking-wider block">Versi Bedrock</span>
              <span className="text-sm font-bold text-primary block truncate font-mono">{serverInfo.versi}</span>
              <span className="text-[10px] font-semibold text-accent uppercase tracking-wider block mt-0.5">MCBE Only</span>
            </div>
          </div>

          {/* Status Card */}
          <div className="flex items-center space-x-4 p-4 rounded-xl hover:bg-bg-custom/50 border border-transparent hover:border-border-custom transition-all duration-300 group">
            <div className="w-12 h-12 rounded-xl bg-success-custom/10 flex items-center justify-center text-success-custom group-hover:scale-110 transition-transform duration-300">
              <Activity className="w-6 h-6 animate-pulse-slow" />
            </div>
            <div className="flex-1 min-w-0">
              <span className="text-xs font-semibold text-text-custom/50 uppercase tracking-wider block">Status Server</span>
              <div className="flex items-center space-x-1.5 mt-1">
                <span className="inline-block w-2.5 h-2.5 rounded-full bg-success-custom animate-pulse"></span>
                <span className="text-base font-bold text-primary font-heading">ONLINE</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
