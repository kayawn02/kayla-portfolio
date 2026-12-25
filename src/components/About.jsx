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

function InteractiveMetricCard({ m }) {
  const [glare, setGlare] = useState({ x: 50, y: 50, active: false });

  return (
    <div
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setGlare({
          x: ((e.clientX - rect.left) / rect.width) * 100,
          y: ((e.clientY - rect.top) / rect.height) * 100,
          active: true,
        });
      }}
      onMouseLeave={() => setGlare((prev) => ({ ...prev, active: false }))}
      className="group relative rounded-[12px] p-5 bg-[#0B2352]/80 border border-[#174EA6]/55 hover:border-[#16A6B6] overflow-hidden transition-[transform,border-color,background-color] duration-200 hover:-translate-y-1"
    >
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-200"
        style={{
          opacity: glare.active ? 1 : 0,
          background: `radial-gradient(180px circle at ${glare.x}% ${glare.y}%, rgba(115, 217, 194, 0.16), transparent 70%)`,
        }}
      />
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#73D9C2] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
      <span className="relative z-10 text-2xl sm:text-3xl font-bold font-heading text-[#E5FFF5] tabular-nums tracking-tight block">
        {m.value}
      </span>
      <h4 className="relative z-10 text-xs font-semibold font-heading text-[#73D9C2] mt-1.5">
        {m.title}
      </h4>
      <p className="relative z-10 text-[11px] text-[#8EB2D9] font-sans mt-0.5">
        {m.subtitle}
      </p>
    </div>
  );
}

export default function About() {
  const stageRef = useRef(null);
  const [hoverPos, setHoverPos] = useState({ x: 50, y: 50 });
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handlePointerMove = (e) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    const x = Math.max(0, Math.min(100, px));
    const y = Math.max(0, Math.min(100, py));
    setHoverPos({ x, y });
    setTilt({
      x: ((rect.height / 2 - (e.clientY - rect.top)) / (rect.height / 2)) * 8,
      y: (((e.clientX - rect.left) - rect.width / 2) / (rect.width / 2)) * 8,
    });
    setIsHovered(true);
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
    setTilt({ x: 0, y: 0 });
  };

  return (
    <section id="about" className="py-24 px-5 sm:px-8 relative overflow-hidden">
      <div className="max-w-[1260px] mx-auto space-y-12">
        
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

        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column (7 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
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

            <div className="flex flex-wrap gap-2">
              {[
                'Desain Grafis & UI/UX',
                'Mobile Flutter',
                'IoT ESP32',
                'Branding Media HMJ TI'
              ].map((chip) => (
                <span
                  key={chip}
                  className="px-3.5 py-1.5 rounded-[8px] text-xs font-mono bg-[#0B2352] border border-[#174EA6]/60 hover:border-[#16A6B6] hover:text-[#73D9C2] text-[#E5FFF5] transition-[border-color,color,transform] duration-150 hover:-translate-y-0.5"
                >
                  {chip}
                </span>
              ))}
            </div>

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

            {/* Interactive 3-Column Metrics */}
            <div className="grid sm:grid-cols-3 gap-4 pt-2">
              {metrics.map((m) => (
                <InteractiveMetricCard key={m.title} m={m} />
              ))}
            </div>
          </motion.div>

          {/* Right Column: 3D Tilting Orbital Portrait Stage (5 cols) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
            className="lg:col-span-5 flex flex-col items-center order-1 lg:order-2"
            style={{ perspective: 1000 }}
          >
            <motion.div
              animate={{
                rotateX: tilt.x,
                rotateY: tilt.y,
                scale: isHovered ? 1.02 : 1,
              }}
              transition={{ type: 'spring', stiffness: 280, damping: 24 }}
              style={{ transformStyle: 'preserve-3d' }}
              className="relative p-6 sm:p-8 flex items-center justify-center"
            >
              {/* Counter-Rotating Dual Orbital Rings */}
              <div className="absolute inset-0 rounded-full border border-dashed border-[#73D9C2]/30 animate-[spin_26s_linear_infinite] pointer-events-none" />
              <div className="absolute inset-3 rounded-full border border-[#16A6B6]/25 animate-[spin_18s_linear_infinite_reverse] pointer-events-none" />

              {/* Dynamic Aura Glow Behind Portrait */}
              <div
                className="absolute w-64 h-64 rounded-full blur-[70px] transition-opacity duration-300 pointer-events-none"
                style={{
                  opacity: isHovered ? 0.55 : 0.25,
                  background: 'radial-gradient(circle, #16A6B6 0%, #174EA6 65%, transparent 100%)',
                }}
              />

              {/* Circular Interactive Portrait Stage */}
              <div
                ref={stageRef}
                onPointerMove={handlePointerMove}
                onPointerEnter={() => setIsHovered(true)}
                onPointerLeave={handlePointerLeave}
                style={{ transform: 'translateZ(20px)' }}
                className="relative w-72 h-72 sm:w-[340px] sm:h-[340px] rounded-full overflow-hidden cursor-crosshair select-none group bg-[#05132E] border-2 border-[#16A6B6]/50 shadow-[0_24px_60px_rgba(3,12,32,0.65)]"
              >
                <img
                  src="/images/kayla-cutout.png"
                  alt="Foto Kayla Alia Atarani"
                  width={340}
                  height={340}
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
                    width={340}
                    height={340}
                    className="w-full h-full object-contain object-bottom filter saturate-110 contrast-105 transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.03]"
                  />
                </div>
              </div>
            </motion.div>

            <p className="mt-2 font-mono text-[11px] text-[#8EB2D9] text-center">
              Arahkan kursor ke foto
            </p>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
