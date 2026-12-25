import React from 'react';
import { Download, ArrowUpRight } from 'lucide-react';
import { personalInfo } from '../data/socials';
import { playNavClickSound } from '../utils/sound';

export default function CVSection() {
  return (
    <section className="py-12 px-5 sm:px-8 relative">
      <div className="max-w-[1260px] mx-auto">
        <div className="rounded-[12px] p-7 sm:p-10 bg-[#0B2352]/85 border border-[#73D9C2]/15 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          
          <div className="space-y-1">
            <h3 className="text-xl sm:text-2xl font-bold text-[#E5FFF5] tracking-tight font-heading">
              Curriculum Vitae
            </h3>
            <p className="text-sm text-[#B8D4F0] max-w-lg font-sans">
              Unduh dokumen CV lengkap dalam format PDF.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto font-heading">
            <a
              href={personalInfo.cvPath}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => playNavClickSound()}
              className="flex-1 md:flex-initial inline-flex items-center justify-center gap-2 bg-[#16A6B6] hover:bg-[#73D9C2] text-[#05132E] font-semibold text-xs px-6 min-h-[46px] rounded-[8px] transition-[background-color,transform] duration-150 active:scale-[0.97] whitespace-nowrap"
            >
              <Download size={15} aria-hidden="true" />
              <span>Download CV (PDF)</span>
            </a>

            <a
              href={personalInfo.cvPath}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => playNavClickSound()}
              className="flex-1 md:flex-initial inline-flex items-center justify-center gap-2 bg-[#071A3D] hover:bg-[#174EA6]/40 border border-[#174EA6]/60 hover:border-[#16A6B6] text-[#E5FFF5] font-medium text-xs px-5 min-h-[46px] rounded-[8px] transition-[background-color,border-color,transform] duration-150 active:scale-[0.97] whitespace-nowrap"
            >
              <span>Buka di Tab Baru</span>
              <ArrowUpRight size={14} className="text-[#73D9C2]" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
