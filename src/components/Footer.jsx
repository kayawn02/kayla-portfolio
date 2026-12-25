import React from 'react';
import { ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#73D9C2]/15 bg-[#05132E] py-10 px-5 sm:px-8 relative z-10">
      <div className="max-w-[1260px] mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        
        <div className="space-y-1">
          <p className="font-heading font-bold text-sm text-[#E5FFF5]">
            Kayla Alia <span className="text-[#73D9C2]">Atarani</span>
          </p>
          <p className="text-xs text-[#8EB2D9] font-sans">
            Politeknik Negeri Lampung
          </p>
        </div>

        <div className="flex items-center gap-5 self-end sm:self-auto">
          <p className="text-xs font-mono text-[#8EB2D9]">
            &copy; {new Date().getFullYear()} Kayla Alia Atarani
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Kembali ke atas"
            title="Kembali ke atas"
            className="w-10 h-10 rounded-full bg-[#0B2352] border border-[#174EA6]/60 hover:border-[#16A6B6] text-[#8EB2D9] hover:text-[#73D9C2] flex items-center justify-center transition-[border-color,color,transform] duration-150 hover:-translate-y-0.5 active:scale-[0.95]"
          >
            <ArrowUp size={15} aria-hidden="true" />
          </button>
        </div>

      </div>
    </footer>
  );
}
