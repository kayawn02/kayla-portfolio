import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FigmaLogo, FlutterLogo, Esp32Logo, ArduinoLogo, CanvaLogo } from './TechLogos';

const floatingBadges = [
  { name: 'Figma', Logo: FigmaLogo, pos: 'top-[14%] left-[12%] sm:left-[18%]', delay: 0.1, rotate: -10 },
  { name: 'Flutter', Logo: FlutterLogo, pos: 'top-[16%] right-[12%] sm:right-[18%]', delay: 0.2, rotate: 12 },
  { name: 'ESP32', Logo: Esp32Logo, pos: 'bottom-[24%] left-[10%] sm:left-[16%]', delay: 0.28, rotate: 8 },
  { name: 'Arduino', Logo: ArduinoLogo, pos: 'bottom-[18%] left-[44%] sm:left-[52%]', delay: 0.34, rotate: -6 },
  { name: 'Canva', Logo: CanvaLogo, pos: 'bottom-[26%] right-[12%] sm:right-[18%]', delay: 0.24, rotate: -12 },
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
        const step = prev < 75 ? Math.floor(Math.random() * 4) + 2 : Math.floor(Math.random() * 3) + 2;
        return Math.min(prev + step, 100);
      });
    }, 45);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (progress === 100) {
      const t1 = setTimeout(() => setExiting(true), 320);
      const t2 = setTimeout(() => onComplete(), 920);
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
      };
    }
  }, [progress, onComplete]);

  const paddedProgress = String(progress).padStart(3, '0');

  return (
    <motion.div
      initial={{ opacity: 1, scale: 1 }}
      animate={{
        opacity: exiting ? 0 : 1,
        scale: exiting ? 1.06 : 1,
        filter: exiting ? 'blur(14px)' : 'blur(0px)',
      }}
      exit={{ opacity: 0, scale: 1.08, filter: 'blur(14px)' }}
      transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
      style={{
        background:
          'radial-gradient(ellipse at 50% 44%, rgba(22,166,182,0.22) 0%, rgba(23,78,166,0.16) 34%, transparent 64%), linear-gradient(145deg, #040D21, #071A3D 50%, #05132E)',
      }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center select-none overflow-hidden"
    >
      {/* Expanding Pulse Ring when near completion */}
      <motion.div
        animate={{
          scale: progress === 100 ? [1, 1.8] : [0.95, 1.05, 0.95],
          opacity: progress === 100 ? [0.5, 0] : [0.15, 0.3, 0.15],
        }}
        transition={{
          duration: progress === 100 ? 0.55 : 3,
          repeat: progress === 100 ? 0 : Infinity,
          ease: 'easeInOut',
        }}
        className="absolute w-[340px] h-[340px] sm:w-[460px] sm:h-[460px] rounded-full border border-[#73D9C2]/40 pointer-events-none"
      />
      <div className="absolute w-[560px] h-[560px] sm:w-[760px] sm:h-[760px] rounded-full border border-[#E5FFF5]/[0.05] pointer-events-none" />

      {/* 5 Floating Rounded-Square Tool Badges */}
      {floatingBadges.map(({ name, Logo, pos, delay, rotate }) => (
        <motion.div
          key={name}
          initial={{ opacity: 0, scale: 0.5, y: 20 }}
          animate={{
            opacity: exiting ? 0 : 0.95,
            scale: exiting ? 1.25 : 1,
            y: exiting ? -30 : [0, -8, 0],
            rotate: [rotate, rotate + 4, rotate],
          }}
          transition={{
            opacity: { duration: 0.4, delay },
            scale: { duration: 0.45, delay, type: 'spring', stiffness: 200, damping: 18 },
            y: { duration: 3.6, repeat: Infinity, ease: 'easeInOut', delay },
            rotate: { duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay },
          }}
          className={`absolute ${pos} w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#0B2352]/90 border border-[#73D9C2]/35 shadow-[0_14px_32px_rgba(3,12,32,0.6)] flex items-center justify-center p-2.5 pointer-events-none`}
        >
          <Logo className="w-full h-full object-contain" />
        </motion.div>
      ))}

      {/* Center Mixed-Typography Headline */}
      <div className="relative z-10 flex flex-col items-center text-center px-6">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: exiting ? 0 : 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="font-mono text-[11px] tracking-[0.26em] uppercase text-[#73D9C2] mb-3"
        >
          Selamat Datang
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, scale: 0.88, y: 16 }}
          animate={{
            opacity: exiting ? 0 : 1,
            scale: exiting ? 1.12 : 1,
            y: exiting ? -12 : 0,
            letterSpacing: exiting ? '0.08em' : '-0.04em',
          }}
          transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
          className="text-5xl sm:text-7xl lg:text-8xl font-bold leading-none select-none"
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
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: exiting ? 0 : 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="mt-4 font-heading text-sm sm:text-base font-medium text-[#B8D4F0] tracking-wide"
        >
          Kayla Alia Atarani
        </motion.p>
      </div>

      {/* Bottom Progress Line & Counter */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 w-64 sm:w-80 px-4">
        <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.18em] text-[#8EB2D9] mb-2">
          <span>MEMUAT</span>
          <span className="text-[#73D9C2] font-semibold tabular-nums">{paddedProgress}%</span>
        </div>
        <div className="w-full h-[3px] bg-[#E5FFF5]/15 overflow-hidden rounded-full">
          <div
            className="h-full bg-gradient-to-r from-[#174EA6] via-[#16A6B6] to-[#73D9C2] transition-[width] duration-100 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </motion.div>
  );
}
