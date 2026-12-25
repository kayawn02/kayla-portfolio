import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { experiences } from '../data/experience';
import { playNavClickSound, playCardHoverSound } from '../utils/sound';

export default function Experience() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [glare, setGlare] = useState({ x: 50, y: 50, active: false });
  const currentExp = experiences[activeIndex] || experiences[0];

  const handlePrev = () => {
    playNavClickSound();
    setActiveIndex((prev) => (prev === 0 ? experiences.length - 1 : prev - 1));
  };

  const handleNext = () => {
    playNavClickSound();
    setActiveIndex((prev) => (prev === experiences.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="experience" className="py-24 px-5 sm:px-8 relative overflow-hidden">
      <div className="max-w-[1260px] mx-auto space-y-12 relative z-10">
        
        {/* Clean Section Header */}
        <div className="space-y-2 max-w-2xl">
          <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.04em] leading-[1.05] text-[#E5FFF5] font-heading">
            Pengalaman
          </h2>
          <p className="text-[#8EB2D9] text-sm font-sans">
            Peran organisasi, kepanitiaan, dan kegiatan akademik.
          </p>
        </div>

        {/* Interactive Vertical Kinetic Split Showcase */}
        <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          
          {/* Left Column: Interactive Vertical Milestone Rail (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-2.5">
            {experiences.map((exp, idx) => {
              const isActive = idx === activeIndex;

              return (
                <button
                  key={exp.id}
                  type="button"
                  onClick={() => {
                    playNavClickSound();
                    setActiveIndex(idx);
                  }}
                  onMouseEnter={() => playCardHoverSound()}
                  aria-label={`Lihat pengalaman ${exp.navLabel} (${exp.period})`}
                  aria-current={isActive ? 'step' : undefined}
                  className={`relative text-left p-4 sm:p-5 rounded-[12px] border transition-[background-color,border-color,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] overflow-hidden group ${
                    isActive
                      ? 'bg-[#0E2E69]/90 border-[#16A6B6] translate-x-1.5'
                      : 'bg-[#0B2352]/65 border-[#174EA6]/50 hover:border-[#16A6B6]/70 hover:bg-[#0E2A5E]/80 hover:translate-x-1'
                  }`}
                >
                  {/* Animated Active Sliding Bar */}
                  {isActive && (
                    <motion.div
                      layoutId="exp-active-bar"
                      className="absolute left-0 top-2 bottom-2 w-1 rounded-r-full bg-[#73D9C2]"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    />
                  )}

                  <div className="flex items-center justify-between gap-3 pl-2">
                    <div className="min-w-0">
                      <span className={`font-mono text-[11px] tabular-nums block ${isActive ? 'text-[#73D9C2]' : 'text-[#8EB2D9]'}`}>
                        {exp.period}
                      </span>
                      <p className={`font-heading font-bold text-sm sm:text-base truncate mt-0.5 ${isActive ? 'text-[#E5FFF5]' : 'text-[#B8D4F0] group-hover:text-[#E5FFF5]'}`}>
                        {exp.navLabel}
                      </p>
                      <p className="text-xs text-[#8EB2D9] truncate mt-0.5 font-sans">
                        {exp.role}
                      </p>
                    </div>
                    <span className={`font-mono text-xs shrink-0 transition-transform duration-200 ${isActive ? 'text-[#73D9C2] translate-x-0.5' : 'text-[#174EA6] group-hover:text-[#73D9C2]'}`}>
                      0{idx + 1}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Column: 3D Depth Spotlight Card (7 cols) */}
          <div className="lg:col-span-7 flex">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentExp.id}
                initial={{ opacity: 0, y: 16, scale: 0.98, filter: 'blur(4px)' }}
                animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -16, scale: 0.98, filter: 'blur(4px)' }}
                transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
                onMouseMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  setGlare({
                    x: ((e.clientX - rect.left) / rect.width) * 100,
                    y: ((e.clientY - rect.top) / rect.height) * 100,
                    active: true,
                  });
                }}
                onMouseLeave={() => setGlare((prev) => ({ ...prev, active: false }))}
                className="w-full rounded-[14px] border border-[#16A6B6]/50 bg-[#0B2352]/90 p-7 sm:p-10 relative overflow-hidden flex flex-col justify-between shadow-[0_24px_60px_rgba(3,12,32,0.45)]"
              >
                {/* Dynamic Cursor Sheen */}
                <div
                  className="absolute inset-0 pointer-events-none transition-opacity duration-300"
                  style={{
                    opacity: glare.active ? 1 : 0,
                    background: `radial-gradient(360px circle at ${glare.x}% ${glare.y}%, rgba(115, 217, 194, 0.14), transparent 70%)`,
                  }}
                />
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#174EA6] via-[#16A6B6] to-[#73D9C2]" />

                <div className="relative z-10 space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="px-3 py-1 rounded-[6px] bg-[#071A3D] border border-[#16A6B6]/50 font-mono text-xs text-[#73D9C2] tabular-nums">
                      {currentExp.period}
                    </span>
                    <span className="font-mono text-xs text-[#8EB2D9] tabular-nums">
                      {activeIndex + 1} / {experiences.length}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-2xl sm:text-3xl font-bold font-heading text-[#E5FFF5] leading-snug">
                      {currentExp.role}
                    </h3>
                    <p className="text-sm font-mono text-[#73D9C2] mt-1.5">
                      {currentExp.organization} &middot; {currentExp.institution}
                    </p>
                  </div>

                  <p className="text-sm sm:text-[15px] text-[#B8D4F0] font-sans leading-relaxed max-w-[62ch]">
                    {currentExp.summary}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-1">
                    {currentExp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1.5 rounded-[6px] text-xs font-mono text-[#E5FFF5] bg-[#071A3D] border border-[#174EA6]/60"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="relative z-10 pt-6 mt-8 border-t border-[#73D9C2]/15 flex items-center justify-between">
                  <span className="font-mono text-xs text-[#8EB2D9]">
                    {currentExp.navLabel}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handlePrev}
                      className="w-11 h-11 rounded-[8px] bg-[#071A3D] border border-[#174EA6]/60 hover:border-[#16A6B6] text-[#E5FFF5] hover:text-[#73D9C2] flex items-center justify-center transition-[border-color,color,transform] duration-150 active:scale-[0.95]"
                      aria-label="Pengalaman sebelumnya"
                      title="Sebelumnya"
                    >
                      <ChevronLeft size={16} aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      className="w-11 h-11 rounded-[8px] bg-[#071A3D] border border-[#174EA6]/60 hover:border-[#16A6B6] text-[#E5FFF5] hover:text-[#73D9C2] flex items-center justify-center transition-[border-color,color,transform] duration-150 active:scale-[0.95]"
                      aria-label="Pengalaman berikutnya"
                      title="Berikutnya"
                    >
                      <ChevronRight size={16} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
