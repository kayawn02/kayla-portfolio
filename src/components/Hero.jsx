import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Github, Linkedin, MessageSquare, Mail, Instagram } from 'lucide-react';
import { personalInfo } from '../data/socials';
import Lanyard3D from './Lanyard3D';

const roles = [
  'UI/UX Designer',
  'Mobile App Developer (Flutter)',
  'IoT & Embedded System Enthusiast',
  'Software Engineering Student'
];

export default function Hero({ isReady = true }) {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [cursorGlow, setCursorGlow] = useState({ x: 50, y: 45, active: false });

  useEffect(() => {
    const fullText = roles[currentRoleIndex];
    const speed = isDeleting ? 35 : 75;

    const timer = setTimeout(() => {
      if (!isDeleting && currentText === fullText) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && currentText === '') {
        setIsDeleting(false);
        setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
      } else {
        setCurrentText(
          isDeleting
            ? fullText.substring(0, currentText.length - 1)
            : fullText.substring(0, currentText.length + 1)
        );
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentRoleIndex]);

  const handleHeroMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setCursorGlow({ x, y, active: true });
  };

  const socialLinks = [
    { label: 'Instagram', href: personalInfo.instagram.url, Icon: Instagram, external: true },
    { label: 'GitHub', href: 'https://github.com/kayawn02', Icon: Github, external: true },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/kaylaatarani', Icon: Linkedin, external: true },
    { label: 'WhatsApp', href: personalInfo.whatsappUrl, Icon: MessageSquare, external: true },
    { label: 'Email', href: `mailto:${personalInfo.email}`, Icon: Mail, external: false },
  ];

  return (
    <section
      id="hero"
      onMouseMove={handleHeroMouseMove}
      onMouseLeave={() => setCursorGlow((prev) => ({ ...prev, active: false }))}
      className="relative min-h-screen flex items-center justify-center px-5 sm:px-8 pt-24 pb-14 overflow-hidden"
    >
      {/* Interactive Cursor Spotlight Field */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-500"
        style={{
          opacity: cursorGlow.active ? 1 : 0.4,
          background: `radial-gradient(650px circle at ${cursorGlow.x}% ${cursorGlow.y}%, rgba(115, 217, 194, 0.14), rgba(22, 166, 182, 0.08) 38%, transparent 72%)`,
        }}
      />

      <div className="max-w-[1260px] mx-auto w-full relative z-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-6 items-center">
          
          {/* Left Column (7 cols) - Coordinated POP Entrance on isReady */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            <div className="overflow-hidden">
              <motion.h1
                initial={{ opacity: 0, y: 40, scale: 0.92 }}
                animate={isReady ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 40, scale: 0.92 }}
                transition={{ type: 'spring', stiffness: 220, damping: 18, delay: 0.05 }}
                className="font-heading font-bold uppercase tracking-[-0.06em] leading-[0.88] select-none origin-left"
                style={{ fontSize: 'clamp(2.8rem, 8.2vw, 7.2rem)' }}
              >
                <span className="block text-[#E5FFF5]">KAYLA</span>
                <span className="block hero-outline-text mt-1">ATARANI</span>
              </motion.h1>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={isReady ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 20, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 210, damping: 20, delay: 0.14 }}
              className="flex items-center gap-2 text-lg sm:text-xl font-medium text-[#B8D4F0] min-h-[2rem] font-heading"
            >
              <span className="font-bold text-[#73D9C2]">{currentText}</span>
              <span className="w-[2px] h-5 bg-[#16A6B6] animate-pulse inline-block" aria-hidden="true" />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.45, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
              className="text-[#B8D4F0] text-sm sm:text-[15px] leading-[1.75] max-w-[54ch] font-sans"
            >
              Mahasiswa D4 Teknologi Rekayasa Perangkat Lunak di Politeknik Negeri Lampung. Fokus pada desain UI/UX, pengembangan aplikasi mobile Flutter, dan sistem IoT.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.94 }}
              animate={isReady ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 20, scale: 0.94 }}
              transition={{ type: 'spring', stiffness: 220, damping: 18, delay: 0.26 }}
              className="flex flex-wrap items-center gap-3.5 pt-1 font-heading"
            >
              <a
                href="#portfolio"
                className="inline-flex items-center justify-center gap-2 bg-[#16A6B6] hover:bg-[#73D9C2] text-[#05132E] px-6 min-h-[46px] rounded-[8px] font-semibold text-xs tracking-wide shadow-[0_12px_30px_rgba(22,166,182,0.28)] hover:-translate-y-0.5 active:scale-[0.97] transition-[background-color,box-shadow,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]"
              >
                <span>Lihat Karya</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center bg-[#0B2352]/80 hover:bg-[#174EA6]/45 border border-[#73D9C2]/30 hover:border-[#73D9C2] text-[#E5FFF5] px-6 min-h-[46px] rounded-[8px] font-semibold text-xs tracking-wide hover:-translate-y-0.5 active:scale-[0.97] transition-[background-color,border-color,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]"
              >
                Hubungi Saya
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={isReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              transition={{ duration: 0.45, delay: 0.32, ease: [0.23, 1, 0.32, 1] }}
              className="pt-2"
            >
              <a
                href="#portfolio"
                className="inline-flex flex-wrap items-center gap-x-4 gap-y-1 px-4 py-2.5 rounded-[10px] bg-[#0B2352]/65 border border-[#73D9C2]/20 hover:border-[#16A6B6] text-xs font-mono text-[#B8D4F0] hover:text-[#E5FFF5] transition-[border-color,color] duration-150"
              >
                <span className="text-[#73D9C2] font-semibold">Juara 1 UI/UX Point Project 3.0</span>
                <span className="text-[#174EA6]" aria-hidden="true">&bull;</span>
                <span>Juara 3 AITEC VIII Nasional</span>
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={isReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.45, delay: 0.38 }}
              className="flex items-center gap-2.5 pt-1"
            >
              {socialLinks.map(({ label, href, Icon, external }) => (
                <a
                  key={label}
                  href={href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noopener noreferrer' : undefined}
                  className="w-11 h-11 rounded-full bg-[#0B2352]/85 border border-[#174EA6]/60 hover:border-[#73D9C2] flex items-center justify-center text-[#B8D4F0] hover:text-[#73D9C2] transition-[border-color,color,transform] duration-150 hover:-translate-y-0.5 active:scale-[0.95]"
                  aria-label={label}
                  title={label}
                >
                  <Icon size={16} aria-hidden="true" />
                </a>
              ))}
            </motion.div>

          </div>

          {/* Right Column: Orbital Focal Stage + 3D Interactive Lanyard Pop-Drop */}
          <motion.div
            initial={{ opacity: 0, y: -55, scale: 0.86 }}
            animate={isReady ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: -55, scale: 0.86 }}
            transition={{ type: 'spring', stiffness: 170, damping: 16, delay: 0.14 }}
            className="lg:col-span-5 flex justify-center relative"
          >
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-[340px] h-[340px] sm:w-[440px] sm:h-[440px] rounded-full border border-[#73D9C2]/15 animate-[spin_28s_linear_infinite]" />
              <div className="absolute w-[280px] h-[280px] sm:w-[360px] sm:h-[360px] rounded-full border border-dashed border-[#16A6B6]/25 animate-[spin_22s_linear_infinite_reverse]" />
              <div
                className="absolute w-72 h-72 rounded-full blur-[90px] opacity-35"
                style={{ background: 'radial-gradient(circle, #16A6B6 0%, #174EA6 60%, transparent 100%)' }}
              />
            </div>

            <div className="relative z-10 w-full">
              <Lanyard3D />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
