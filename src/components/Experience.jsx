import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { experiences } from '../data/experience';
import { playNavClickSound, playCardHoverSound } from '../utils/sound';

export default function Experience() {
  const [activeIndex, setActiveIndex] = useState(0);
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

        {/* Interactive Timeline Selector */}
        <div className="relative py-4 max-w-3xl mx-auto">
          <div className="absolute top-1/2 left-8 right-8 -translate-y-1/2 h-[1px] bg-[#174EA6]/60 z-0" />

          <div className="relative z-10 flex items-center justify-between">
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
                  className="group flex flex-col items-center rounded-xl p-1"
                >
                  <div
                    className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center font-mono text-xs font-bold tabular-nums transition-[background-color,border-color,color,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                      isActive
                        ? 'bg-[#16A6B6] text-[#05132E] scale-105'
                        : 'bg-[#0B2352] border border-[#174EA6]/60 text-[#B8D4F0] group-hover:text-[#E5FFF5] group-hover:border-[#16A6B6]'
                    }`}
                  >
                    {exp.period.split(' ')[0]}
                  </div>

                  <p className={`text-[11px] font-sans mt-2.5 hidden sm:block transition-colors ${isActive ? 'text-[#73D9C2] font-medium' : 'text-[#8EB2D9]'}`}>
                    {exp.navLabel}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Featured Spotlight Milestone Pod */}
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentExp.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
              className="rounded-[12px] border border-[#73D9C2]/15 bg-[#0B2352]/85 p-6 sm:p-10 relative overflow-hidden"
            >
              <div className="grid md:grid-cols-12 gap-8 items-center relative z-10">
                
                {/* Left Side: Period (4 cols) */}
                <div className="md:col-span-4 flex flex-col items-center md:items-start text-center md:text-left space-y-2 border-b md:border-b-0 md:border-r border-[#73D9C2]/15 pb-6 md:pb-0 md:pr-8">
                  <span className="font-mono text-xs text-[#8EB2D9]">
                    Periode
                  </span>
                  <span className="text-2xl sm:text-3xl font-bold font-heading text-[#E5FFF5] tracking-tight tabular-nums">
                    {currentExp.period}
                  </span>
                </div>

                {/* Right Side: Role Details (8 cols) */}
                <div className="md:col-span-8 space-y-4 text-left">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold font-heading text-[#E5FFF5] leading-snug">
                      {currentExp.role}
                    </h3>
                    <p className="text-sm font-mono text-[#73D9C2] mt-1">
                      {currentExp.organization} &middot; {currentExp.institution}
                    </p>
                  </div>

                  <p className="text-sm text-[#B8D4F0] font-sans leading-relaxed max-w-[65ch]">
                    {currentExp.summary}
                  </p>

                  <div className="pt-1 flex flex-wrap gap-2">
                    {currentExp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-[6px] text-xs font-mono text-[#B8D4F0] bg-[#071A3D] border border-[#174EA6]/50"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-[#73D9C2]/15 flex items-center justify-between text-xs font-mono">
                    <span className="text-[#8EB2D9] tabular-nums">
                      {activeIndex + 1} / {experiences.length}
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
                </div>

              </div>
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
