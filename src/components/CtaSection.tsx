import React from 'react';
import { MessageSquare } from 'lucide-react';

export default function CtaSection() {
  return (
    <section className="py-16 bg-[#FAF8FD] px-4 md:px-8 select-none">
      <div className="max-w-7xl mx-auto">
        <div className="bg-gradient-to-r from-primary via-secondary to-[#4A2F6E] rounded-3xl p-8 md:p-14 text-white text-center space-y-6 md:space-y-8 relative overflow-hidden shadow-xl border border-white/5">
          {/* Abstract background graphics */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full blur-2xl transform translate-x-20 -translate-y-20"></div>
          <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-primary/10 rounded-full blur-3xl"></div>

          <div className="space-y-3 relative z-10 max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight font-heading">
              Bergabung Sekarang!
            </h2>
            <p className="text-sm md:text-base text-white/85 leading-relaxed font-medium">
              Jangan lewatkan informasi penting dan update terbaru dari FazoreCraft. Join komunitas sekarang juga!
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 relative z-10 pt-2">
            <a
              href="https://fazore.my.id/wa"
              target="_blank"
              referrerPolicy="no-referrer"
              className="w-full sm:w-auto bg-[#25D366] hover:bg-[#20ba56] text-white font-bold px-7 py-3.5 rounded-xl shadow-md hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center space-x-2 text-sm"
            >
              {/* WhatsApp icon */}
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.97C16.579 1.963 14.1 .943 11.998.943c-5.44 0-9.866 4.372-9.87 9.802 0 1.814.504 3.59 1.46 5.18l-.997 3.637 3.734-.972zm11.367-7.46c-.29-.145-1.71-.843-1.976-.94-.266-.097-.46-.145-.653.145-.193.29-.75.94-.917 1.132-.167.193-.334.218-.624.073-.29-.145-1.224-.45-2.33-1.438-.862-.77-1.443-1.72-1.613-2.01-.17-.29-.018-.448.127-.592.13-.13.29-.338.435-.507.145-.17.193-.29.29-.483.097-.193.048-.36-.024-.507-.072-.145-.653-1.57-.894-2.15-.236-.569-.475-.493-.653-.502-.17-.008-.362-.01-.555-.01s-.507.072-.773.36c-.266.29-1.014.99-1.014 2.415 0 1.425 1.038 2.8 1.183 3c.145.193 2.043 3.12 4.948 4.377.69.299 1.23.478 1.65.61.693.22 1.325.19 1.824.115.556-.083 1.71-.698 1.952-1.373.242-.676.242-1.256.17-1.373-.072-.115-.266-.19-.556-.335z"/>
              </svg>
              <span>Join Grub Chat</span>
            </a>

            <a
              href="https://s.id/fazorediscord"
              target="_blank"
              referrerPolicy="no-referrer"
              className="w-full sm:w-auto bg-[#5865F2] hover:bg-[#4752c4] text-white font-bold px-7 py-3.5 rounded-xl shadow-md hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center space-x-2 text-sm"
            >
              {/* Discord icon */}
              <svg className="w-5 h-5 fill-current" viewBox="0 0 127.14 96.36">
                <path d="M107.7,8.07A105.15,105.15,0,0,0,77.26,0a77.19,77.19,0,0,0-3.3,6.83A96.67,96.67,0,0,0,53.22,6.83,77.19,77.19,0,0,0,49.88,0,105.15,105.15,0,0,0,19.44,8.07C3.66,31.58-1.86,54.65,1,77.53A105.73,105.73,0,0,0,32,96.36a77.7,77.7,0,0,0,6.63-10.85,68.43,68.43,0,0,1-10.5-5c.88-.65,1.72-1.34,2.51-2a75.58,75.58,0,0,0,73,0c.79.7,1.63,1.39,2.51,2a75.58,75.58,0,0,0,73,0c.79.7,1.63,1.39,2.51,2a68.43,68.43,0,0,1-10.5,5,77.7,77.7,0,0,0,6.63,10.85,105.73,105.73,0,0,0,31-18.83C129.87,48.12,123.44,25.32,107.7,8.07ZM42.45,65.69C36.18,65.69,31,60,31,53S36.18,40.36,42.45,40.36,53.83,46,53.83,53,48.72,65.69,42.45,65.69Zm42.24,0C78.41,65.69,73.24,60,73.24,53S78.41,40.36,84.69,40.36,96.07,46,96.07,53,91,65.69,84.69,65.69Z"/>
              </svg>
              <span>Join Discord</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
