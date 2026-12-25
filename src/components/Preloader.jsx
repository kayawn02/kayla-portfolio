import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FigmaLogo, FlutterLogo, Esp32Logo, ArduinoLogo, CanvaLogo } from './TechLogos';

const floatingBadges = [
  { name: 'Figma', Logo: FigmaLogo, pos: 'top-[14%] left-[12%] sm:left-[18%]', delay: 0.1, rotate: -10 },
  { name: 'Flutter', Logo: FlutterLogo, pos: 'top-[16%] right-[12%] sm:right-[18%]', delay: 0.18, rotate: 12 },
  { name: 'ESP32', Logo: Esp32Logo, pos: 'bottom-[24%] left-[10%] sm:left-[16%]', delay: 0.24, rotate: 8 },
  { name: 'Arduino', Logo: ArduinoLogo, pos: 'bottom-[18%] left-[44%] sm:left-[52%]', delay: 0.3, rotate: -6 },
  { name: 'Canva', Logo: CanvaLogo, pos: 'bottom-[26%] right-[12%] sm:right-[18%]', delay: 0.22, rotate: -12 },
];

export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        const step = Math.floor(Math.random() * 5) + 4;
        return Math.min(prev + step, 100);
      });
    }, 32);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (progress === 100) {
      const t1 = setTimeout(() => setExiting(true), 220);
      const t2 = setTimeout(() => onComplete(), 750);
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
      };
    }
  }, [progress, onComplete]);

  const paddedProgress = String(progress).padStart(3, '0');

  return (
    <motion.div
      initial={{ y: 0 }}
      animate={{ y: exiting ? '-100%' : 0 }}
      exit={{ y: '-100%' }}
      transition={{ duration: 0.55, ease: [0.77, 0, 0.175, 1] }}
      style={{
        background:
          'radial-gradient(ellipse at 50% 44%, rgba(22,166,182,0.16) 0%, rgba(23,78,166,0.12) 32%, transparent 62%), linear-gradient(145deg, #040D21, #071A3D 50%, #05132E)',
      }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center select-none overflow-hidden"
    >
      {/* Subtle Orbit Hairline Circles */}
      <div className="absolute w-[420px] h-[420px] sm:w-[540px] sm:h-[540px] rounded-full border border-[#E5FFF5]/[0.07] pointer-events-none" />
      <div className="absolute w-[720px] h-[720px] sm:w-[920px] sm:h-[920px] rounded-full border border-[#E5FFF5]/[0.04] pointer-events-none" />

      {/* 5 Floating Rounded-Square Tool Badges */}
      {floatingBadges.map(({ name, Logo, pos, delay, rotate }) => (
        <motion.div
          key={name}
          initial={{ opacity: 0, scale: 0.75, y: 12 }}
          animate={{
            opacity: exiting ? 0 : 0.92,
            scale: exiting ? 0.85 : 1,
            y: exiting ? -16 : [0, -6, 0],
            rotate: [rotate, rotate + 3, rotate],
          }}
          transition={{
            opacity: { duration: 0.35, delay },
            scale: { duration: 0.35, delay },
            y: { duration: 4, repeat: Infinity, ease: 'easeInOut', delay },
            rotate: { duration: 5, repeat: Infinity, ease: 'easeInOut', delay },
          }}
          className={`absolute ${pos} w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-[#0B2352]/90 border border-[#73D9C2]/25 shadow-[0_12px_28px_rgba(3,12,32,0.55)] flex items-center justify-center p-2.5 pointer-events-none`}
        >
          <Logo className="w-full h-full object-contain" />
        </motion.div>
      ))}

      {/* Center Mixed-Typography Headline */}
      <div className="relative z-10 flex flex-col items-center text-center px-6">
        <motion.p
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: exiting ? 0 : 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="font-mono text-[11px] tracking-[0.22em] uppercase text-[#73D9C2] mb-2"
        >
          Selamat Datang
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{
            opacity: exiting ? 0 : 1,
            y: exiting ? -18 : 0,
            letterSpacing: exiting ? '0.06em' : '-0.04em',
          }}
          transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
          className="text-5xl sm:text-7xl font-bold leading-none select-none"
        >
          <span className="font-heading text-[#E5FFF5]">Port</span>
          <span
            className="italic font-normal text-[#16A6B6]"
            style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
          >
            ofolio
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: exiting ? 0 : 1 }}
          transition={{ duration: 0.35, delay: 0.15 }}
          className="mt-4 font-heading text-sm font-medium text-[#B8D4F0]"
        >
          Kayla Alia Atarani
        </motion.p>
      </div>

      {/* Bottom Minimal Progress Line & Counter */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-64 sm:w-80 px-4">
        <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.18em] text-[#8EB2D9] mb-2">
          <span>MEMUAT</span>
          <span className="text-[#73D9C2] tabular-nums">{paddedProgress}%</span>
        </div>
        <div className="w-full h-[2px] bg-[#E5FFF5]/15 overflow-hidden rounded-full">
          <div
            className="h-full bg-[#16A6B6] transition-[width] duration-100 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </motion.div>
  );
}
