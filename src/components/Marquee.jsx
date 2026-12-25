import React from 'react';
import { motion } from 'framer-motion';

const items = [
  'FIGMA',
  'FLUTTER',
  'DART',
  'ESP32',
  'ARDUINO',
  'HTML5 & CSS3',
  'WORDPRESS',
  'GIT & GITHUB',
  'CANVA',
  'UI/UX DESIGN',
  'PROTOTYPING',
  'SMART IOT',
];

export default function Marquee() {
  const doubled = [...items, ...items];

  return (
    <div className="relative py-3.5 border-y border-[#ddfff6]/[0.09] bg-[#0a0d0c]/90 overflow-hidden">
      <motion.div
        className="flex gap-8 whitespace-nowrap"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
      >
        {doubled.map((item, i) => (
          <span
            key={i}
            className="font-mono text-[11px] font-medium tracking-[0.2em] text-[#899792] flex items-center gap-8"
          >
            <span className="hover:text-[#f1f7f5] transition-colors duration-150">{item}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#00e5c3]" aria-hidden="true" />
          </span>
        ))}
      </motion.div>
    </div>
  );
}
