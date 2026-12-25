import React from 'react';
import { ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#ddfff6]/[0.09] bg-[#080b0a] py-10 px-5 sm:px-8 relative z-10">
      <div className="max-w-[1260px] mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        
        {/* Left Brand Info */}
        <div className="space-y-1.5">
          <p className="font-heading font-bold text-sm text-[#f1f7f5]">
            Kayla Alia <span className="text-[#00e5c3]">Atarani</span>
          </p>
          <p className="text-xs text-[#899792] font-sans">
            UI/UX Designer &amp; Mobile Developer &middot; D4 TRPL Politeknik Negeri Lampung
          </p>
        </div>

        {/* Right Copyright & Back to Top */}
        <div className="flex items-center gap-5 self-end sm:self-auto">
          <p className="text-xs font-mono text-[#899792]">
            &copy; {new Date().getFullYear()} Kayla Alia Atarani
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Kembali ke atas"
            title="Kembali ke atas"
            className="w-10 h-10 rounded-full bg-[#0e1613] border border-[#ddfff6]/[0.12] hover:border-[#00e5c3] text-[#899792] hover:text-[#00e5c3] flex items-center justify-center transition-[border-color,color,transform] duration-150 hover:-translate-y-0.5 active:scale-[0.95]"
          >
            <ArrowUp size={15} aria-hidden="true" />
          </button>
        </div>

      </div>
    </footer>
  );
}
