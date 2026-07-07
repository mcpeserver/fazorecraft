import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

export default function FaqSection() {
  const [openId, setOpenId] = useState<number | null>(null);

  const faqs = [
    {
      id: 1,
      question: "Bagaimana cara bergabung?",
      answer: "Untuk bermain di server FazoreCraft, salin IP Server: play.fazorecraft.xyz dan Port: 19132. Masukkan detail server tersebut di daftar server game Minecraft Bedrock Edition (MCBE) Anda untuk segera bergabung."
    },
    {
      id: 2,
      question: "Bagaimana cara vote?",
      answer: "Anda dapat memberikan dukungan harian (vote) untuk server kami dengan mengeklik tombol Vote di situs kami atau membuka langsung tautan vote resmi komunitas: https://fazore.my.id/vote."
    },
    {
      id: 3,
      question: "Bagaimana cara download Minecraft?",
      answer: "Anda dapat mengunduh Minecraft Bedrock Edition (versi 1.20.0 – 1.21.120) menggunakan tautan Mediafire eksternal yang kami bagikan secara gratis di tombol unduh atau tautan berikut: https://www.mediafire.com/file/u40mq8mswjtqwr7/minecraft-1-21-130.apk/file."
    },
    {
      id: 4,
      question: "Bagaimana cara melapor bug?",
      answer: "Jika Anda menemukan kesalahan teknis (bug), ingin melaporkan player toxic, atau klaim admin rank, hubungi admin kami via WhatsApp: Admin 1 di nomor 0853-9195-4798 atau Admin 2 di nomor 0813-5165-8537."
    }
  ];

  const toggleFaq = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="py-16 md:py-24 bg-[#FAF8FD] border-t border-border-custom px-4 md:px-8 select-none">
      <div className="max-w-4xl mx-auto space-y-12">
        
        {/* Header */}
        <div className="text-center space-y-3">
          <span className="text-[10px] font-extrabold tracking-widest text-accent uppercase font-heading block">KNOWLEDGE BASE</span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-primary font-heading">
            Pertanyaan Umum (FAQ)
          </h2>
          <p className="text-xs md:text-sm text-text-custom/65 font-medium max-w-lg mx-auto">
            Temukan jawaban cepat atas pertanyaan seputar cara mendaftar, mengunduh client, memberikan dukungan, dan melaporkan player toxic.
          </p>
        </div>

        {/* Accordions */}
        <div className="space-y-4">
          {faqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div 
                key={faq.id}
                className="bg-white border border-border-custom rounded-2xl overflow-hidden shadow-sm transition-all duration-300 hover:border-accent/40"
              >
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full flex items-center justify-between p-5 md:p-6 text-left font-bold text-primary hover:text-accent transition-colors cursor-pointer"
                >
                  <span className="text-sm md:text-base font-heading pr-4 flex items-center space-x-2.5">
                    <HelpCircle className="w-5 h-5 text-accent shrink-0" />
                    <span>{faq.question}</span>
                  </span>
                  <ChevronDown className={`w-5 h-5 text-text-custom/40 transition-transform duration-300 shrink-0 ${isOpen ? 'rotate-180 text-accent' : ''}`} />
                </button>

                <div 
                  className={`transition-all duration-300 overflow-hidden ${
                    isOpen ? 'max-h-56 border-t border-border-custom/50' : 'max-h-0'
                  }`}
                >
                  <div className="p-5 md:p-6 text-xs md:text-sm text-text-custom/75 leading-relaxed bg-[#FAF8FD]/40 font-medium">
                    {faq.answer}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
