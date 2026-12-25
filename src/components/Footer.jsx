import React, { useEffect, useRef } from 'react';
import { ArrowUp } from 'lucide-react';

// Auto-scaling giant display watermark (Adapted from portfolio-gojo FitText)
function FitText({ text }) {
  const box = useRef(null);
  const span = useRef(null);

  useEffect(() => {
    const fit = () => {
      const b = box.current;
      const sp = span.current;
      if (!b || !sp) return;
      b.style.fontSize = '100px';
      const w = sp.getBoundingClientRect().width || 1;
      b.style.fontSize = `${(100 * b.clientWidth) / w}px`;
    };
    fit();
    document.fonts?.ready.then(fit);
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, []);

  return (
    <div
      ref={box}
      aria-hidden="true"
      className="w-full flex justify-center font-extrabold whitespace-nowrap select-none font-heading overflow-hidden pt-4"
      style={{
        letterSpacing: '-0.045em',
        lineHeight: 0.88,
        background: 'linear-gradient(to bottom, rgba(229, 255, 245, 0.22) 0%, rgba(115, 217, 194, 0.08) 55%, rgba(7, 26, 61, 0) 100%)',
        WebkitBackgroundClip: 'text',
        backgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        color: 'transparent',
      }}
    >
      <span ref={span}>{text}</span>
    </div>
  );
}

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#73D9C2]/15 bg-[#05132E] pt-10 pb-4 px-5 sm:px-8 relative z-10 overflow-hidden">
      <div className="max-w-[1260px] mx-auto space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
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

        <FitText text="KAYLA ATARANI" />
      </div>
    </footer>
  );
}
