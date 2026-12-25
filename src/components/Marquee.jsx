import React from 'react';
import { motion } from 'framer-motion';

const items = [
  'Figma',
  'Flutter',
  'Dart',
  'ESP32 Mikrokontroler',
  'Arduino',
  'HTML5 & CSS3',
  'WordPress',
  'Git & GitHub',
  'Canva',
  'UI/UX Design',
  'Interactive Prototyping',
  'Smart Agriculture IoT',
];

export default function Marquee() {
  const doubled = [...items, ...items];

  return (
    <div className="relative py-3.5 border-y border-[#4A74A7]/25 bg-[#0A182E] overflow-hidden font-heading">
      <motion.div
        className="flex gap-8 whitespace-nowrap"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
      >
        {doubled.map((item, i) => (
          <span
            key={i}
            className="text-xs font-medium tracking-normal text-[#A9C1DC] flex items-center gap-8"
          >
            <span className="hover:text-[#F0F6FC] transition-colors duration-150">{item}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#38bdf8]/70" aria-hidden="true" />
          </span>
        ))}
      </motion.div>
    </div>
  );
}
