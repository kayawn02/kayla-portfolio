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
    <section id="experience" className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-5xl mx-auto space-y-12 relative z-10">
        
        {/* Section Header (No eyebrow kicker, left-aligned editorial contrast with Portfolio) */}
        <div className="max-w-xl">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#F0F6FC] tracking-[-0.025em] font-heading">
            Pengalaman &amp; Milestone
          </h2>
          <p className="text-[#A9C1DC] text-sm mt-2 font-sans">
            Jejak peran kepemimpinan organisasi, instruktur desain antarmuka, dan rekayasa perangkat lunak.
          </p>
        </div>

        {/* Interactive Orbital Timeline Track */}
        <div className="relative py-4 max-w-2xl mx-auto">
          <div className="absolute top-1/2 left-8 right-8 -translate-y-1/2 h-[2px] bg-[#1E3B60] z-0" />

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
                        className="absolute -inset-2 rounded-full border border-[#38bdf8]"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      />
                    )}

                    <div
                      className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center transition-[background-color,border-color,color,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                        isActive
                          ? 'bg-[#38bdf8] text-[#081426] scale-105 border-2 border-[#F0F6FC]'
                          : 'bg-[#0D1D35] border border-[#4A74A7]/35 text-[#A9C1DC] group-hover:text-[#F0F6FC] group-hover:border-[#38bdf8]/60'
                      }`}
                    >
                      <NodeIcon size={isActive ? 20 : 18} aria-hidden="true" />
                    </div>
                  </div>

                  <div className="mt-3 text-center">
                    <span
                      className={`text-xs font-heading font-bold tabular-nums transition-colors duration-150 ${
                        isActive ? 'text-[#38bdf8]' : 'text-[#A9C1DC] group-hover:text-[#F0F6FC]'
                      }`}
                    >
                      {exp.period.split(' ')[0]}
                    </span>
                    <p className="text-[11px] text-[#7A97B8] font-sans hidden sm:block">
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
              className="rounded-2xl border border-[#4A74A7]/35 bg-[#0D1D35] p-6 sm:p-10 relative overflow-hidden"
            >
              <div className="grid md:grid-cols-12 gap-8 items-center relative z-10">
                
                {/* Left Side: Icon & Period (4 cols) */}
                <div className="md:col-span-4 flex flex-col items-center md:items-start text-center md:text-left space-y-4 border-b md:border-b-0 md:border-r border-[#4A74A7]/25 pb-6 md:pb-0 md:pr-8">
                  <div className="w-14 h-14 rounded-xl bg-[#142A44] border border-[#38bdf8]/40 flex items-center justify-center text-[#38bdf8]">
                    <CurrentIcon size={24} aria-hidden="true" />
                  </div>

                  <div>
                    <span className="text-2xl sm:text-3xl font-black font-heading text-[#F0F6FC] tracking-tight tabular-nums">
                      {currentExp.period}
                    </span>
                  </div>
                </div>

                {/* Right Side: Role Details & Impact (8 cols) */}
                <div className="md:col-span-8 space-y-4 text-left">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold font-heading text-[#F0F6FC] leading-snug">
                      {currentExp.role}
                    </h3>
                    <p className="text-sm font-sans font-medium text-[#38bdf8] mt-1">
                      {currentExp.organization} &middot; {currentExp.institution}
                    </p>
                  </div>

                  <p className="text-sm text-[#A9C1DC] font-sans leading-relaxed max-w-[65ch]">
                    {currentExp.summary}
                  </p>

                  <div className="pt-1 flex flex-wrap gap-2">
                    {currentExp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-lg text-xs font-heading font-medium text-[#DCEAF7] bg-[#081426] border border-[#4A74A7]/30"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-[#4A74A7]/20 flex items-center justify-between text-xs font-heading">
                    <span className="text-[#7A97B8] tabular-nums">
                      Milestone {activeIndex + 1} dari {experiences.length}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handlePrev}
                        className="w-11 h-11 rounded-xl bg-[#081426] border border-[#4A74A7]/35 hover:border-[#38bdf8] text-[#F0F6FC] flex items-center justify-center transition-[border-color,transform] duration-150 active:scale-[0.95]"
                        aria-label="Milestone sebelumnya"
                        title="Milestone sebelumnya"
                      >
                        <ChevronLeft size={16} aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={handleNext}
                        className="w-11 h-11 rounded-xl bg-[#081426] border border-[#4A74A7]/35 hover:border-[#38bdf8] text-[#F0F6FC] flex items-center justify-center transition-[border-color,transform] duration-150 active:scale-[0.95]"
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
