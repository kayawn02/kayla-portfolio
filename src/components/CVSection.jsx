import React from 'react';
import { FileText, Download, ArrowUpRight } from 'lucide-react';
import { personalInfo } from '../data/socials';
import { playNavClickSound } from '../utils/sound';

export default function CVSection() {
  return (
    <section className="py-12 px-5 sm:px-8 relative">
      <div className="max-w-[1260px] mx-auto">
        <div className="rounded-[10px] p-7 sm:p-10 bg-[#0e1613]/85 border border-[#ddfff6]/[0.09] flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          
          <div className="flex items-start sm:items-center gap-5">
            <div className="w-12 h-12 rounded-[8px] bg-[#0a0d0c] border border-[#00e5c3]/35 flex items-center justify-center text-[#00e5c3] shrink-0">
              <FileText size={22} aria-hidden="true" />
            </div>

            <div className="space-y-1">
              <h3 className="text-xl sm:text-2xl font-bold text-[#f1f7f5] tracking-tight font-heading">
                Unduh Profil &amp; Riwayat Lengkap
              </h3>
              <p className="text-sm text-[#899792] max-w-lg font-sans">
                Dokumen Curriculum Vitae resmi memuat riwayat akademik, projek rekayasa, keahlian teknis, dan kontak.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto font-heading">
            <a
              href={personalInfo.cvPath}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => playNavClickSound()}
              className="flex-1 md:flex-initial inline-flex items-center justify-center gap-2 bg-[#00e5c3] hover:bg-[#63f6dc] text-[#06201b] font-semibold text-xs px-6 min-h-[46px] rounded-[8px] transition-[background-color,transform] duration-150 active:scale-[0.97] whitespace-nowrap"
            >
              <Download size={15} aria-hidden="true" />
              <span>Download CV (PDF)</span>
            </a>

            <a
              href={personalInfo.cvPath}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => playNavClickSound()}
              className="flex-1 md:flex-initial inline-flex items-center justify-center gap-2 bg-[#0a0d0c] hover:bg-[#111917] border border-[#ddfff6]/[0.12] hover:border-[#00e5c3]/45 text-[#f1f7f5] font-medium text-xs px-5 min-h-[46px] rounded-[8px] transition-[background-color,border-color,transform] duration-150 active:scale-[0.97] whitespace-nowrap"
            >
              <span>Buka di Tab Baru</span>
              <ArrowUpRight size={14} className="text-[#00e5c3]" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
