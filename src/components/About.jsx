import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Check, Instagram, ArrowUpRight } from 'lucide-react';
import { personalInfo } from '../data/socials';

const metrics = [
  {
    value: '2+',
    title: 'Projek Rekayasa',
    subtitle: 'Mobile Flutter & Sistem IoT Cerdas',
  },
  {
    value: '7+',
    title: 'Sertifikat Resmi',
    subtitle: 'Prestasi Lomba Nasional & Pelatihan',
  },
  {
    value: '2024',
    title: 'D4 TRPL Polinela',
    subtitle: 'Teknologi Rekayasa Perangkat Lunak',
  },
];

const highlights = [
  'UI/UX & Desain Grafis',
  'Mobile Flutter',
  'IoT ESP32',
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
      <div className="max-w-[1260px] mx-auto space-y-14">
        
        {/* Section Header (daffaputra.id Mono Eyebrow + Sora Display + Lead) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
          className="space-y-2 max-w-2xl"
        >
          <p className="font-mono text-[11px] tracking-[0.23em] uppercase text-[#00e5c3]">
            01 / PORTOFOLIO
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.05em] leading-[1.02] text-[#f1f7f5] font-heading">
            Tentang <span className="text-[#00e5c3]">Saya</span>
          </h2>
          <p className="text-sm text-[#899792] font-sans">
            {personalInfo.major}, {personalInfo.campus}
          </p>
        </motion.div>

        {/* Split Grid: Left Bio & Metrics, Right Circular Orbital Portrait */}
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column (7 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
            className="lg:col-span-7 space-y-6 order-2 lg:order-1"
          >
            <div className="space-y-4">
              <h3 className="text-xl sm:text-2xl font-bold text-[#f1f7f5] font-heading tracking-tight">
                {personalInfo.name}
              </h3>
              <p className="text-[#b7c4c0] text-sm sm:text-[15px] leading-[1.8] font-sans max-w-[62ch]">
                Fokus merancang antarmuka visual kreatif, media komunikasi digital, serta mengembangkan sistem aplikasi mobile yang terhubung perangkat IoT cerdas.
              </p>
            </div>

            {/* Checkmark Mono Badges (daffaputra.id About detail) */}
            <div className="flex flex-wrap gap-x-6 gap-y-2.5 pt-1">
              {highlights.map((item) => (
                <span key={item} className="inline-flex items-center gap-2 font-mono text-xs text-[#b7c4c0]">
                  <Check size={13} className="text-[#00e5c3]" aria-hidden="true" />
                  <span>{item}</span>
                </span>
              ))}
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
                  className="px-3 py-1.5 rounded-[8px] text-xs font-mono bg-[#0e1613] border border-[#ddfff6]/[0.09] text-[#b7c4c0]"
                >
                  {chip}
                </span>
              ))}
            </div>

            {/* Instagram & Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={personalInfo.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-[8px] bg-[#0e1613] border border-[#ddfff6]/[0.12] hover:border-[#00e5c3]/50 text-[#f1f7f5] text-xs font-mono transition-[border-color,transform] duration-150 active:scale-[0.98] group"
              >
                <Instagram size={14} className="text-[#00e5c3]" aria-hidden="true" />
                <span className="text-[#899792]">Instagram:</span>
                <span className="text-[#f1f7f5] group-hover:text-[#00e5c3] transition-colors">
                  {personalInfo.instagram.handle}
                </span>
                <ArrowUpRight size={13} className="text-[#899792] group-hover:text-[#00e5c3]" aria-hidden="true" />
              </a>

              <a
                href="#portfolio"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-[8px] bg-[#00e5c3]/10 border border-[#00e5c3]/35 hover:bg-[#00e5c3] text-[#00e5c3] hover:text-[#06201b] text-xs font-heading font-semibold transition-colors duration-150"
              >
                <span>Lihat Karya &amp; Sertifikat</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            </div>

            {/* Architectural Inline Metric Strip */}
            <div className="rounded-[10px] bg-[#0e1613]/80 border border-[#ddfff6]/[0.09] grid sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#ddfff6]/[0.09] mt-4">
              {metrics.map((m) => (
                <div key={m.title} className="p-5 flex flex-col justify-between gap-1.5">
                  <span className="text-2xl sm:text-3xl font-bold font-heading text-[#f1f7f5] tabular-nums tracking-tight">
                    {m.value}
                  </span>
                  <div>
                    <h4 className="text-xs font-semibold font-heading text-[#00e5c3]">
                      {m.title}
                    </h4>
                    <p className="text-[11px] text-[#899792] font-sans mt-0.5">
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
                className="absolute inset-0 rounded-full border border-dashed border-[#00e5c3]/25 pointer-events-none"
                style={{ transform: 'rotate(-14deg) scale(1.02)' }}
              />
              {/* Corner Coordinate */}
              <span className="hidden sm:block absolute top-2 right-2 font-mono text-[10px] text-[#899792]/70 tracking-widest">
                01 / 04
              </span>
              {/* Corner L-Bracket */}
              <div className="absolute top-5 left-5 w-5 h-5 border-t-2 border-l-2 border-[#00e5c3]/60 pointer-events-none" />

              {/* Circular Interactive Portrait Stage */}
              <div
                ref={stageRef}
                onPointerMove={handlePointerMove}
                onPointerEnter={() => setIsHovered(true)}
                onPointerLeave={handlePointerLeave}
                className="relative w-72 h-72 sm:w-[350px] sm:h-[350px] rounded-full overflow-hidden cursor-crosshair select-none group bg-[#0d1311] border border-[#00e5c3]/30 shadow-[0_24px_60px_rgba(0,0,0,0.6)]"
              >
                {/* Layer 1: Kayla Cutout */}
                <img
                  src="/images/kayla-cutout.png"
                  alt="Foto Kayla Alia Atarani"
                  width={350}
                  height={350}
                  className="absolute inset-0 w-full h-full object-contain object-bottom z-10 transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.03]"
                />

                {/* Layer 2: Spider-Man Miles Morales Suit */}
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

              {/* Floating Orbital Mono Chips */}
              <div className="hidden sm:flex items-center gap-2 absolute top-14 -right-2 z-30 px-3 py-1.5 rounded-[8px] bg-[#0e1613]/95 border border-[#ddfff6]/15 font-mono text-[10px] tracking-[0.14em] text-[#f1f7f5] shadow-lg pointer-events-none">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00e5c3]" />
                <span>D4 TRPL POLINELA</span>
              </div>
              <div className="hidden sm:flex items-center gap-2 absolute bottom-12 -left-4 z-30 px-3 py-1.5 rounded-[8px] bg-[#0e1613]/95 border border-[#ddfff6]/15 font-mono text-[10px] text-[#b7c4c0] shadow-lg pointer-events-none">
                <span className="text-[#00e5c3]">&lt;/&gt;</span>
                <span>build / design / ship</span>
              </div>
            </div>

            <p className="mt-2 font-mono text-[11px] text-[#899792] text-center">
              Arahkan kursor ke foto untuk efek Spider-Man
            </p>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
