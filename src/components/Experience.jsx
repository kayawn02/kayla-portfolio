import React, { useEffect, useRef, useState } from 'react';
import { experiences } from '../data/experience';

// Scroll-Driven Glowing Vertical Timeline (Adapted from portfolio-gojo ExperienceTimeline)
export default function Experience() {
  const wrap = useRef(null);
  const fill = useRef(null);
  const head = useRef(null);
  const itemRefs = useRef([]);
  const [active, setActive] = useState(1);

  useEffect(() => {
    let last = -1;
    const onScroll = () => {
      const el = wrap.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const y = Math.min(r.height, Math.max(0, window.innerHeight * 0.62 - r.top));
      if (fill.current) fill.current.style.height = `${y}px`;
      if (head.current) {
        head.current.style.transform = `translate(-50%, ${y}px)`;
        head.current.style.opacity = y > 0 && y < r.height ? 1 : 0;
      }
      let n = 0;
      itemRefs.current.forEach((it) => {
        if (it && it.offsetTop + 16 <= y) n++;
      });
      const clamped = Math.max(1, n);
      if (clamped !== last) {
        last = clamped;
        setActive(clamped);
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section id="experience" className="py-24 px-5 sm:px-8 relative overflow-hidden">
      <div className="max-w-[1260px] mx-auto space-y-14 relative z-10">
        
        {/* Clean Section Header */}
        <div className="space-y-2 max-w-2xl">
          <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.04em] leading-[1.05] text-[#E5FFF5] font-heading">
            Pengalaman
          </h2>
          <p className="text-[#8EB2D9] text-sm font-sans">
            Peran organisasi, kepanitiaan, dan kegiatan akademik.
          </p>
        </div>

        {/* Scroll-Driven Glowing Vertical Timeline */}
        <div ref={wrap} className="relative max-w-4xl">
          {/* Vertical Track & Glowing Scroll Fill Beam */}
          <div aria-hidden="true" className="absolute top-2 bottom-2 left-2 md:left-[13.25rem] w-px bg-[#174EA6]/45">
            <div
              ref={fill}
              className="absolute top-0 left-1/2 -translate-x-1/2 w-[2px] rounded-full"
              style={{
                height: 0,
                background: 'linear-gradient(to bottom, #174EA6, #16A6B6, #73D9C2)',
              }}
            />
            <div
              ref={head}
              className="absolute top-0 left-1/2 -mt-1.5 w-3.5 h-3.5 rounded-full bg-[#73D9C2]"
              style={{
                opacity: 0,
                boxShadow: '0 0 18px 4px rgba(115, 217, 194, 0.75)',
              }}
            />
          </div>

          {experiences.map((exp, i) => {
            const on = i < active;
            return (
              <div
                key={exp.id}
                ref={(el) => (itemRefs.current[i] = el)}
                className="relative pl-10 md:pl-0 md:grid md:grid-cols-[12rem_1fr] md:gap-x-12 pb-12 md:pb-16 last:pb-0"
                style={{
                  opacity: on ? 1 : 0.35,
                  transform: on ? 'translateY(0)' : 'translateY(14px)',
                  transition: 'opacity 0.65s ease, transform 0.65s cubic-bezier(0.2, 0.8, 0.2, 1)',
                }}
              >
                {/* Milestone Node Dot */}
                <span
                  aria-hidden="true"
                  className="absolute top-1.5 left-0 md:left-[12.75rem] w-4 h-4 rounded-full border-2 transition-[background-color,border-color,box-shadow] duration-400"
                  style={{
                    background: on ? '#73D9C2' : '#071A3D',
                    borderColor: on ? '#73D9C2' : 'rgba(142, 178, 217, 0.35)',
                    boxShadow: on ? '0 0 16px rgba(115, 217, 194, 0.75)' : 'none',
                  }}
                />

                <span className="block text-xs font-mono tracking-[0.14em] uppercase text-[#8EB2D9] md:text-right pt-1.5 mb-2 md:mb-0 tabular-nums">
                  {exp.period}
                </span>

                <div className="rounded-[12px] p-5 sm:p-6 bg-[#0B2352]/70 border border-[#174EA6]/55 hover:border-[#16A6B6] transition-colors duration-200">
                  <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#E5FFF5] font-heading">
                    {exp.role}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm font-mono text-[#73D9C2]">
                    {exp.organization} &middot; {exp.institution}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#B8D4F0] max-w-2xl font-sans">
                    {exp.summary}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {exp.tags.map((t) => (
                      <span
                        key={t}
                        className="px-3 py-1 rounded-[6px] bg-[#071A3D] border border-[#174EA6]/60 text-[11px] font-mono text-[#B8D4F0]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
