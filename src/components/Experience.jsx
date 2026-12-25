import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, Palette, Award, GraduationCap, ChevronLeft, ChevronRight } from 'lucide-react';
import { experiences } from '../data/experience';
import { playNavClickSound, playCardHoverSound } from '../utils/sound';

export default function Experience() {
  const [activeIndex, setActiveIndex] = useState(0);
  const icons = [Users, Palette, Award, GraduationCap];

  const currentExp = experiences[activeIndex] || experiences[0];
  const CurrentIcon = icons[activeIndex % icons.length];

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
        
        {/* Section Header (daffaputra.id Mono Eyebrow + Sora Display) */}
        <div className="space-y-2 max-w-2xl">
          <p className="font-mono text-[11px] tracking-[0.23em] uppercase text-[#00e5c3]">
            03 / PENGALAMAN
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.05em] leading-[1.02] text-[#f1f7f5] font-heading">
            Pengalaman &amp; <span className="text-[#00e5c3]">Milestone</span>
          </h2>
          <p className="text-[#899792] text-sm font-sans">
            Jejak peran kepemimpinan organisasi, instruktur desain antarmuka, dan rekayasa perangkat lunak.
          </p>
        </div>

        {/* Interactive Orbital Timeline Track */}
        <div className="relative py-4 max-w-3xl mx-auto">
          <div className="absolute top-1/2 left-8 right-8 -translate-y-1/2 h-[1px] bg-[#ddfff6]/[0.12] z-0" />

          <div className="relative z-10 flex items-center justify-between">
            {experiences.map((exp, idx) => {
              const isActive = idx === activeIndex;
              const NodeIcon = icons[idx % icons.length];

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
                  <div className="relative flex items-center justify-center">
                    {isActive && (
                      <motion.div
                        layoutId="activeTimelineRing"
                        className="absolute -inset-2 rounded-full border border-[#00e5c3]/60"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      />
                    )}

                    <div
                      className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center transition-[background-color,border-color,color,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                        isActive
                          ? 'bg-[#00e5c3] text-[#06201b] scale-105'
                          : 'bg-[#0e1613] border border-[#ddfff6]/[0.12] text-[#899792] group-hover:text-[#f1f7f5] group-hover:border-[#00e5c3]/50'
                      }`}
                    >
                      <NodeIcon size={isActive ? 20 : 18} aria-hidden="true" />
                    </div>
                  </div>

                  <div className="mt-3 text-center">
                    <span
                      className={`text-xs font-mono font-bold tabular-nums transition-colors duration-150 ${
                        isActive ? 'text-[#00e5c3]' : 'text-[#b7c4c0] group-hover:text-[#f1f7f5]'
                      }`}
                    >
                      {exp.period.split(' ')[0]}
                    </span>
                    <p className="text-[11px] text-[#899792] font-sans hidden sm:block mt-0.5">
                      {exp.navLabel}
                    </p>
                  </div>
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
              className="rounded-[10px] border border-[#ddfff6]/[0.09] bg-[#0e1613]/85 p-6 sm:p-10 relative overflow-hidden"
            >
              <div className="grid md:grid-cols-12 gap-8 items-center relative z-10">
                
                {/* Left Side: Icon & Period (4 cols) */}
                <div className="md:col-span-4 flex flex-col items-center md:items-start text-center md:text-left space-y-4 border-b md:border-b-0 md:border-r border-[#ddfff6]/[0.08] pb-6 md:pb-0 md:pr-8">
                  <div className="w-12 h-12 rounded-[8px] bg-[#0a0d0c] border border-[#00e5c3]/35 flex items-center justify-center text-[#00e5c3]">
                    <CurrentIcon size={22} aria-hidden="true" />
                  </div>

                  <div>
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#899792] block mb-1">
                      Periode
                    </span>
                    <span className="text-2xl sm:text-3xl font-bold font-heading text-[#f1f7f5] tracking-tight tabular-nums">
                      {currentExp.period}
                    </span>
                  </div>
                </div>

                {/* Right Side: Role Details & Impact (8 cols) */}
                <div className="md:col-span-8 space-y-4 text-left">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold font-heading text-[#f1f7f5] leading-snug">
                      {currentExp.role}
                    </h3>
                    <p className="text-sm font-mono text-[#00e5c3] mt-1">
                      {currentExp.organization} &middot; {currentExp.institution}
                    </p>
                  </div>

                  <p className="text-sm text-[#b7c4c0] font-sans leading-relaxed max-w-[65ch]">
                    {currentExp.summary}
                  </p>

                  <div className="pt-1 flex flex-wrap gap-2">
                    {currentExp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-[6px] text-xs font-mono text-[#b7c4c0] bg-[#0a0d0c] border border-[#ddfff6]/[0.08]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-[#ddfff6]/[0.07] flex items-center justify-between text-xs font-mono">
                    <span className="text-[#899792] tabular-nums">
                      {String(activeIndex + 1).padStart(2, '0')} / {String(experiences.length).padStart(2, '0')}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handlePrev}
                        className="w-11 h-11 rounded-[8px] bg-[#0a0d0c] border border-[#ddfff6]/[0.1] hover:border-[#00e5c3]/50 text-[#f1f7f5] hover:text-[#00e5c3] flex items-center justify-center transition-[border-color,color,transform] duration-150 active:scale-[0.95]"
                        aria-label="Milestone sebelumnya"
                        title="Milestone sebelumnya"
                      >
                        <ChevronLeft size={16} aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={handleNext}
                        className="w-11 h-11 rounded-[8px] bg-[#0a0d0c] border border-[#ddfff6]/[0.1] hover:border-[#00e5c3]/50 text-[#f1f7f5] hover:text-[#00e5c3] flex items-center justify-center transition-[border-color,color,transform] duration-150 active:scale-[0.95]"
                        aria-label="Milestone berikutnya"
                        title="Milestone berikutnya"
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
