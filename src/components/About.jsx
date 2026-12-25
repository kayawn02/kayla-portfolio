import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Instagram, ArrowUpRight } from 'lucide-react';
import { personalInfo } from '../data/socials';

const metrics = [
  {
    value: '2+',
    title: 'Projek Rekayasa',
    subtitle: 'Mobile Flutter & Sistem IoT',
  },
  {
    value: '7+',
    title: 'Sertifikat Resmi',
    subtitle: 'Lomba Nasional & Pelatihan',
  },
  {
    value: '2024',
    title: 'D4 TRPL Polinela',
    subtitle: 'Teknologi Rekayasa Perangkat Lunak',
  },
];

export default function About() {
  const stageRef = useRef(null);
  const [hoverPos, setHoverPos] = useState({ x: 50, y: 50 });
  const [isHovered, setIsHovered] = useState(false);

  const handlePointerMove = (e) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    setHoverPos({ x, y });
    setIsHovered(true);
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
  };

  return (
    <section id="about" className="py-24 px-5 sm:px-8 relative overflow-hidden">
      <div className="max-w-[1260px] mx-auto space-y-12">
        
        {/* Clean Human Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
          className="space-y-2 max-w-2xl"
        >
          <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.04em] leading-[1.05] text-[#E5FFF5] font-heading">
            Tentang <span className="text-[#73D9C2]">Saya</span>
          </h2>
          <p className="text-sm text-[#8EB2D9] font-sans">
            {personalInfo.major}, {personalInfo.campus}
          </p>
        </motion.div>

        {/* Split Grid */}
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column (7 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
            className="lg:col-span-7 space-y-6 order-2 lg:order-1"
          >
            <div className="space-y-3">
              <h3 className="text-xl sm:text-2xl font-bold text-[#E5FFF5] font-heading tracking-tight">
                {personalInfo.name}
              </h3>
              <p className="text-[#B8D4F0] text-sm sm:text-[15px] leading-[1.8] font-sans max-w-[62ch]">
                Saya mendalami perancangan antarmuka aplikasi, desain grafis, dan pengembangan mobile dengan Flutter yang terhubung ke perangkat IoT.
              </p>
            </div>

            {/* Capability Tags */}
            <div className="flex flex-wrap gap-2">
              {[
                'Desain Grafis & UI/UX',
                'Mobile Flutter',
                'IoT ESP32',
                'Branding Media HMJ TI'
              ].map((chip) => (
                <span
                  key={chip}
                  className="px-3 py-1.5 rounded-[8px] text-xs font-mono bg-[#0B2352] border border-[#174EA6]/50 text-[#E5FFF5]"
                >
                  {chip}
                </span>
              ))}
            </div>

            {/* Instagram & Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={personalInfo.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-[8px] bg-[#0B2352] border border-[#174EA6]/60 hover:border-[#16A6B6] text-[#E5FFF5] text-xs font-mono transition-[border-color,transform] duration-150 active:scale-[0.98] group"
              >
                <Instagram size={14} className="text-[#73D9C2]" aria-hidden="true" />
                <span>{personalInfo.instagram.handle}</span>
                <ArrowUpRight size={13} className="text-[#8EB2D9] group-hover:text-[#73D9C2]" aria-hidden="true" />
              </a>

              <a
                href="#portfolio"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-[8px] bg-[#16A6B6]/15 border border-[#16A6B6]/50 hover:bg-[#16A6B6] text-[#73D9C2] hover:text-[#05132E] text-xs font-heading font-semibold transition-colors duration-150"
              >
                <span>Lihat Karya &amp; Sertifikat</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            </div>

            {/* Architectural Inline Metric Strip */}
            <div className="rounded-[12px] bg-[#0B2352]/75 border border-[#73D9C2]/15 grid sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#73D9C2]/15 mt-4">
              {metrics.map((m) => (
                <div key={m.title} className="p-5 flex flex-col justify-between gap-1.5">
                  <span className="text-2xl sm:text-3xl font-bold font-heading text-[#E5FFF5] tabular-nums tracking-tight">
                    {m.value}
                  </span>
                  <div>
                    <h4 className="text-xs font-semibold font-heading text-[#73D9C2]">
                      {m.title}
                    </h4>
                    <p className="text-[11px] text-[#8EB2D9] font-sans mt-0.5">
                      {m.subtitle}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Circular Orbital Frame with Spider-Man Hover Effect (5 cols) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
            className="lg:col-span-5 flex flex-col items-center order-1 lg:order-2"
          >
            <div className="relative p-6 sm:p-8 flex items-center justify-center">
              {/* Tilted Orbital Dashed Ring */}
              <div
                className="absolute inset-0 rounded-full border border-dashed border-[#73D9C2]/30 pointer-events-none"
                style={{ transform: 'rotate(-14deg) scale(1.02)' }}
              />
              {/* Corner L-Bracket */}
              <div className="absolute top-5 left-5 w-5 h-5 border-t-2 border-l-2 border-[#16A6B6]/70 pointer-events-none" />

              {/* Circular Interactive Portrait Stage */}
              <div
                ref={stageRef}
                onPointerMove={handlePointerMove}
                onPointerEnter={() => setIsHovered(true)}
                onPointerLeave={handlePointerLeave}
                className="relative w-72 h-72 sm:w-[350px] sm:h-[350px] rounded-full overflow-hidden cursor-crosshair select-none group bg-[#05132E] border border-[#16A6B6]/45 shadow-[0_24px_60px_rgba(3,12,32,0.6)]"
              >
                <img
                  src="/images/kayla-cutout.png"
                  alt="Foto Kayla Alia Atarani"
                  width={350}
                  height={350}
                  className="absolute inset-0 w-full h-full object-contain object-bottom z-10 transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.03]"
                />

                <div
                  className="absolute inset-0 z-20 pointer-events-none transition-opacity duration-200"
                  style={{
                    opacity: isHovered ? 1 : 0,
                    WebkitMaskImage: `radial-gradient(circle 135px at ${hoverPos.x}% ${hoverPos.y}%, black 0%, black 60%, transparent 100%)`,
                    maskImage: `radial-gradient(circle 135px at ${hoverPos.x}% ${hoverPos.y}%, black 0%, black 60%, transparent 100%)`,
                  }}
                >
                  <img
                    src="/images/spiderman-miles-morales.png"
                    alt=""
                    width={350}
                    height={350}
                    className="w-full h-full object-contain object-bottom filter saturate-110 contrast-105 transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.03]"
                  />
                </div>
              </div>
            </div>

            <p className="mt-2 font-mono text-[11px] text-[#8EB2D9] text-center">
              Arahkan kursor ke foto
            </p>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
