import React from 'react';
import { FileText, Download, Eye } from 'lucide-react';
import { personalInfo } from '../data/socials';
import { playNavClickSound } from '../utils/sound';

export default function CVSection() {
  return (
    <section className="py-16 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <div className="relative rounded-2xl p-8 sm:p-10 bg-[#0D1D35] border border-[#4A74A7]/35 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          
          {/* Left Text (No eyebrow kicker, no decorative badge) */}
          <div className="flex items-start sm:items-center gap-5">
            <div className="w-14 h-14 rounded-xl bg-[#142A44] border border-[#38bdf8]/40 flex items-center justify-center text-[#38bdf8] shrink-0">
              <FileText size={26} aria-hidden="true" />
            </div>

            <div className="space-y-1.5">
              <h3 className="text-2xl font-extrabold text-[#F0F6FC] tracking-tight font-heading">
                Unduh Profil &amp; Riwayat Lengkap
              </h3>
              <p className="text-sm text-[#A9C1DC] max-w-lg font-sans">
                Dokumen Curriculum Vitae resmi memuat riwayat akademik, projek rekayasa, keahlian teknis, dan kontak.
              </p>
            </div>
          </div>

          {/* Right Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto font-heading">
            <a
              href={personalInfo.cvPath}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => playNavClickSound()}
              className="flex-1 md:flex-initial inline-flex items-center justify-center gap-2 bg-[#38bdf8] hover:bg-[#5ccbfa] text-[#081426] font-bold text-sm px-6 py-3.5 rounded-full transition-[background-color,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] whitespace-nowrap"
            >
              <Download size={16} aria-hidden="true" />
              <span>Download CV (PDF)</span>
            </a>

            <a
              href={personalInfo.cvPath}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => playNavClickSound()}
              className="flex-1 md:flex-initial inline-flex items-center justify-center gap-2 bg-[#081426] hover:bg-[#142A44] border border-[#4A74A7]/35 hover:border-[#38bdf8]/60 text-[#DCEAF7] hover:text-[#F0F6FC] font-medium text-sm px-5 py-3.5 rounded-full transition-[background-color,border-color,color,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] whitespace-nowrap"
            >
              <Eye size={16} aria-hidden="true" />
              <span>Buka di Tab Baru</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
