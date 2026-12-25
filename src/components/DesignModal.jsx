import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Award, Layers } from 'lucide-react';
import { FigmaLogo, CanvaLogo } from './TechLogos';

export default function DesignModal({ design, onClose }) {
  useEffect(() => {
    if (!design) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [design, onClose]);

  if (!design) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="fixed inset-0 z-50 bg-[#040B16]/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
        onClick={onClose}
      >
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={design.title}
          initial={{ scale: 0.96, opacity: 0, y: 16 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.96, opacity: 0, y: 16 }}
          transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="bg-[#0B172A] border border-[#4A74A7]/40 rounded-2xl max-w-4xl w-full overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.85)] my-8 max-h-[90vh] flex flex-col relative"
        >
          {/* Modal Header */}
          <div className="p-5 sm:p-6 border-b border-[#4A74A7]/25 flex items-center justify-between bg-[#0B172A] shrink-0">
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 rounded-md text-xs font-heading font-semibold bg-[#142A44] border border-[#4A74A7]/40 text-[#DCEAF7]">
                {design.category}
              </span>
              <span className="text-xs text-[#A9C1DC] font-mono tabular-nums">
                {design.year}
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup pratinjau desain"
              className="w-10 h-10 rounded-full bg-[#142A44] border border-[#4A74A7]/35 hover:border-[#38bdf8] text-[#A9C1DC] hover:text-[#F0F6FC] flex items-center justify-center transition-[color,border-color] duration-150"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>

          {/* Scrollable Content */}
          <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
            
            {/* Title & Badge */}
            <div>
              {design.award && (
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-[#142A44] border border-[#38bdf8]/40 text-[#DCEAF7] text-xs font-semibold mb-3 font-heading">
                  <Award size={13} className="text-[#38bdf8]" aria-hidden="true" />
                  <span>{design.award}</span>
                </div>
              )}
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#F0F6FC] tracking-tight leading-snug font-heading">
                {design.title}
              </h2>
              <p className="text-sm text-[#A9C1DC] mt-2 leading-relaxed">
                {design.summary}
              </p>
            </div>

            {/* Design Showcase Visual Preview Frame */}
            <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-black/60 shadow-2xl group">
              <img
                src={design.image}
                alt={design.title}
                className="w-full max-h-[380px] object-contain p-4 bg-[#050c18]"
                loading="lazy"
              />
              <div className="absolute top-4 right-4 flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-black/80 border border-white/15 text-[11px] font-mono text-white backdrop-blur-md flex items-center gap-1.5">
                  <Layers size={13} className="text-[#4A74A7]" />
                  <span>{design.screensCount}</span>
                </span>
                <span className="px-3 py-1 rounded-full bg-black/80 border border-white/15 text-[11px] font-mono text-white backdrop-blur-md flex items-center gap-1.5">
                  {design.tool.includes('Figma') ? <FigmaLogo className="w-3.5 h-3.5" /> : <CanvaLogo className="w-3.5 h-3.5" />}
                  <span>{design.tool}</span>
                </span>
              </div>
            </div>

            {/* Highlights Chips */}
            <div>
              <p className="text-xs font-mono uppercase tracking-widest text-neutral-400 mb-2.5">
                Karakteristik &amp; Fokus Desain
              </p>
              <div className="flex flex-wrap gap-2">
                {design.highlights.map((h, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 rounded-lg text-xs font-medium bg-[#142A44]/50 border border-[#4A74A7]/30 text-[#DCEAF7]"
                  >
                    {h}
                  </span>
                ))}
              </div>
            </div>

            {/* Detail Problem & Solution Grid */}
            <div className="grid sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-1.5">
                <p className="text-xs font-mono font-bold text-[#4A74A7] uppercase tracking-wider">
                  Tantangan Desain
                </p>
                <p className="text-xs text-neutral-300 leading-relaxed">
                  {design.details.problem}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-1.5">
                <p className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider">
                  Solusi Antarmuka
                </p>
                <p className="text-xs text-neutral-300 leading-relaxed">
                  {design.details.solution}
                </p>
              </div>
            </div>

            {/* Deliverables */}
            <div>
              <p className="text-xs font-mono uppercase tracking-widest text-neutral-400 mb-2.5">
                Output Karya (Deliverables)
              </p>
              <div className="grid sm:grid-cols-2 gap-2">
                {design.details.deliverables.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs text-neutral-300">
                    <CheckCircle2 size={14} className="text-[#4A74A7] shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Modal Footer CTA */}
          <div className="p-4 sm:px-8 sm:py-5 border-t border-white/10 bg-black/60 flex items-center justify-between shrink-0">
            <span className="text-xs text-neutral-400 font-mono">
              Peran: <strong className="text-white">{design.role}</strong>
            </span>
            <div className="flex items-center gap-3">
              {design.figmaUrl && (
                <a
                  href={design.figmaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#142A44] to-[#4A74A7] hover:from-[#1b385a] hover:to-[#5a86bc] text-white text-xs font-semibold flex items-center gap-2 shadow-[0_0_15px_rgba(74,116,167,0.4)] transition-all hover:scale-105"
                >
                  <ExternalLink size={14} />
                  <span>Buka di Figma</span>
                </a>
              )}
              <button
                onClick={onClose}
                className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-neutral-300 hover:text-white text-xs font-medium transition-all"
              >
                Tutup
              </button>
            </div>
          </div>

        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
