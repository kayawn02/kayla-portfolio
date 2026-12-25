import React from 'react';
import { Github, Linkedin, MessageSquare, Mail, ArrowUp } from 'lucide-react';
import { personalInfo } from '../data/socials';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#4A74A7]/25 bg-[#050C18] py-14 px-6 relative z-10">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-12 gap-8 items-start mb-10">
          
          {/* Brand Info (6 cols) */}
          <div className="md:col-span-6 space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-[#142A44] border border-[#4A74A7]/40 flex items-center justify-center font-bold text-xs text-[#F0F6FC]">
                K
              </div>
              <span className="font-bold text-sm tracking-tight text-[#F0F6FC] font-heading">
                Kayla<span className="text-[#38bdf8]">.dev</span>
              </span>
            </div>
            <p className="text-xs text-[#A9C1DC] max-w-sm leading-relaxed">
              Membangun pengalaman antarmuka digital yang intuitif dan mengembangkan sistem aplikasi mobile terintegrasi mikrokontroler.
            </p>
            <p className="text-xs text-[#7A97B8]">
              D4 Teknologi Rekayasa Perangkat Lunak &middot; Politeknik Negeri Lampung
            </p>
          </div>

          {/* Quick Nav (3 cols) */}
          <div className="md:col-span-3 space-y-2">
            <p className="text-xs font-semibold text-[#F0F6FC] mb-3 font-heading">
              Navigasi
            </p>
            <ul className="space-y-2 text-xs text-[#A9C1DC]">
              <li><a href="#hero" className="hover:text-[#38bdf8] transition-colors">Beranda</a></li>
              <li><a href="#about" className="hover:text-[#38bdf8] transition-colors">Tentang Saya</a></li>
              <li><a href="#portfolio" className="hover:text-[#38bdf8] transition-colors">Portofolio</a></li>
              <li><a href="#experience" className="hover:text-[#38bdf8] transition-colors">Pengalaman</a></li>
              <li><a href="#contact" className="hover:text-[#38bdf8] transition-colors">Kontak</a></li>
            </ul>
          </div>

          {/* Social Links (3 cols) */}
          <div className="md:col-span-3 space-y-2">
            <p className="text-xs font-semibold text-[#F0F6FC] mb-3 font-heading">
              Terhubung
            </p>
            <ul className="space-y-2 text-xs text-[#A9C1DC]">
              <li>
                <a href="https://github.com/kayawn02" target="_blank" rel="noopener noreferrer" className="hover:text-[#38bdf8] transition-colors flex items-center gap-2">
                  <Github size={13} aria-hidden="true" />
                  <span>GitHub</span>
                </a>
              </li>
              <li>
                <a href="https://linkedin.com/in/kaylaatarani" target="_blank" rel="noopener noreferrer" className="hover:text-[#38bdf8] transition-colors flex items-center gap-2">
                  <Linkedin size={13} aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
              </li>
              <li>
                <a href={personalInfo.whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[#38bdf8] transition-colors flex items-center gap-2">
                  <MessageSquare size={13} aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${personalInfo.email}`} className="hover:text-[#38bdf8] transition-colors flex items-center gap-2">
                  <Mail size={13} aria-hidden="true" />
                  <span>Email Resmi</span>
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar with Back to Top */}
        <div className="pt-8 border-t border-[#4A74A7]/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#7A97B8]">
          <p>&copy; {new Date().getFullYear()} Kayla Alia Atarani. All rights reserved.</p>
          <button
            type="button"
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-[#A9C1DC] hover:text-[#38bdf8] transition-colors py-2 group"
          >
            <span>Kembali ke Atas</span>
            <ArrowUp size={13} className="group-hover:-translate-y-0.5 transition-transform duration-150" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
