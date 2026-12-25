import React, { useState, useRef } from 'react';
import { Instagram } from 'lucide-react';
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
    <section id="about" className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-6xl mx-auto space-y-14">
        
        {/* Main About Row */}
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          
          {/* Left: Kayla Photo with Spider-Man Interactive Hover Effect */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div
              ref={stageRef}
              onPointerMove={handlePointerMove}
              onPointerEnter={() => setIsHovered(true)}
              onPointerLeave={handlePointerLeave}
              className="relative w-72 h-96 sm:w-80 sm:h-[440px] rounded-2xl overflow-hidden cursor-crosshair select-none group bg-[#0A1628] border border-[#4A74A7]/30"
            >
              {/* Layer 1: Kayla Cutout */}
              <img
                src="/images/kayla-cutout.png"
                alt="Foto Kayla Alia Atarani"
                width={320}
                height={440}
                className="absolute inset-0 w-full h-full object-contain object-bottom z-10 transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.02]"
              />

              {/* Layer 2: Spider-Man Miles Morales Suit */}
              <div
                className="absolute inset-0 z-20 pointer-events-none transition-opacity duration-200"
                style={{
                  opacity: isHovered ? 1 : 0,
                  WebkitMaskImage: `radial-gradient(circle 150px at ${hoverPos.x}% ${hoverPos.y}%, black 0%, black 60%, transparent 100%)`,
                  maskImage: `radial-gradient(circle 150px at ${hoverPos.x}% ${hoverPos.y}%, black 0%, black 60%, transparent 100%)`,
                }}
              >
                <img
                  src="/images/spiderman-miles-morales.png"
                  alt=""
                  width={320}
                  height={440}
                  className="w-full h-full object-contain object-bottom filter saturate-110 contrast-105 transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.02]"
                />
              </div>
            </div>

            {/* Simple Instructional Caption */}
            <p className="mt-3 text-xs text-[#7A97B8] font-sans text-center">
              Arahkan kursor ke foto untuk melihat efek Spider-Man
            </p>
          </div>

          {/* Right: Editorial Bio (No eyebrow kicker, no gradient text on last word) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#F0F6FC] tracking-[-0.025em] font-heading leading-tight">
                Tentang Kayla Alia Atarani
              </h2>
              <p className="text-sm font-heading font-medium text-[#38bdf8]">
                D4 Rekayasa Perangkat Lunak, Politeknik Negeri Lampung
              </p>
            </div>

            {/* Core Capability Tags (Square-ish 10px radius for hierarchy vs pill buttons) */}
            <div className="flex flex-wrap gap-2">
              {[
                'Desain Grafis & UI/UX',
                'Mobile Flutter',
                'IoT ESP32',
                'Branding Media HMJ TI'
              ].map((chip) => (
                <span
                  key={chip}
                  className="px-3 py-1.5 rounded-lg text-xs font-heading font-medium bg-[#0D1D35] border border-[#4A74A7]/30 text-[#DCEAF7]"
                >
                  {chip}
                </span>
              ))}
            </div>

            {/* Concise One-Paragraph Human Summary */}
            <p className="text-[#A9C1DC] text-sm sm:text-base leading-relaxed font-sans max-w-[62ch]">
              Fokus merancang antarmuka visual kreatif, media komunikasi digital, serta mengembangkan sistem aplikasi mobile yang terhubung perangkat IoT cerdas.
            </p>

            {/* Instagram Profile Link */}
            <div>
              <a
                href={personalInfo.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-[#0D1D35] border border-[#4A74A7]/35 hover:border-[#38bdf8] text-[#F0F6FC] text-xs font-heading font-medium transition-[border-color,transform] duration-200 active:scale-[0.98] group"
              >
                <Instagram size={14} className="text-[#38bdf8]" aria-hidden="true" />
                <span className="text-[#7A97B8]">Instagram:</span>
                <span className="font-semibold text-[#F0F6FC] group-hover:text-[#38bdf8] transition-colors">
                  {personalInfo.instagram.handle}
                </span>
              </a>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-1 font-heading">
              <a
                href="#contact"
                className="inline-flex items-center justify-center bg-[#142A44] hover:bg-[#1B385C] text-[#F0F6FC] px-5 py-3 rounded-full text-xs font-semibold border border-[#38bdf8]/50 transition-[background-color,transform] duration-200 active:scale-[0.97]"
              >
                Hubungi Saya
              </a>
              <a
                href="#portfolio"
                className="inline-flex items-center justify-center text-xs font-semibold text-[#A9C1DC] hover:text-[#38bdf8] underline underline-offset-4 decoration-[#4A74A7]/50 hover:decoration-[#38bdf8] py-2 transition-colors duration-150"
              >
                Lihat Karya &amp; Sertifikat
              </a>
            </div>
          </div>

        </div>

        {/* Architectural Inline Metric Strip (Replaces 3 generic identical stat cards) */}
        <div className="rounded-2xl bg-[#0D1D35] border border-[#4A74A7]/25 grid sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#4A74A7]/25">
          {metrics.map((m) => (
            <div key={m.title} className="p-6 sm:p-7 flex flex-col justify-between gap-2">
              <span className="text-3xl sm:text-4xl font-black font-heading text-[#F0F6FC] tabular-nums tracking-tight">
                {m.value}
              </span>
              <div>
                <h3 className="text-sm font-bold font-heading text-[#38bdf8]">
                  {m.title}
                </h3>
                <p className="text-xs text-[#A9C1DC] font-sans mt-0.5">
                  {m.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
