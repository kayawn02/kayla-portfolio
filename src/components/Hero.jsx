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

export default function Hero() {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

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

  const socialLinks = [
    { label: 'Instagram', href: personalInfo.instagram.url, Icon: Instagram, external: true },
    { label: 'GitHub', href: 'https://github.com/kayawn02', Icon: Github, external: true },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/kaylaatarani', Icon: Linkedin, external: true },
    { label: 'WhatsApp', href: personalInfo.whatsappUrl, Icon: MessageSquare, external: true },
    { label: 'Email', href: `mailto:${personalInfo.email}`, Icon: Mail, external: false },
  ];

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center px-5 sm:px-8 pt-24 pb-12 overflow-hidden">
      <div className="max-w-[1260px] mx-auto w-full relative z-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-6 items-center">
          
          {/* Left Column (7 cols) */}
          <div className="lg:col-span-7 space-y-5 text-left">
            
            {/* Stacked Display H1 (Solid Top + Hollow Outline Bottom) */}
            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
              className="font-heading font-bold uppercase tracking-[-0.06em] leading-[0.88] select-none"
              style={{ fontSize: 'clamp(2.6rem, 8.2vw, 7.2rem)' }}
            >
              <span className="block text-[#E5FFF5]">KAYLA</span>
              <span className="block hero-outline-text mt-1">ATARANI</span>
            </motion.h1>

            {/* Typewriter Role Line */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
              className="flex items-center gap-2 text-base sm:text-lg font-medium text-[#B8D4F0] min-h-[2rem] font-heading pt-1"
            >
              <span className="font-bold text-[#73D9C2]">{currentText}</span>
              <span className="w-[2px] h-5 bg-[#16A6B6] animate-pulse inline-block" aria-hidden="true" />
            </motion.div>

            {/* Clean Human Bio Description */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.15, ease: [0.23, 1, 0.32, 1] }}
              className="text-[#B8D4F0] text-sm sm:text-[15px] leading-[1.75] max-w-[56ch] font-sans"
            >
              Mahasiswa D4 Teknologi Rekayasa Perangkat Lunak di Politeknik Negeri Lampung. Fokus pada desain UI/UX, pengembangan aplikasi mobile Flutter, dan sistem IoT.
            </motion.p>

            {/* Action Buttons (8px radius, Blue-Cyan Palette) */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
              className="flex flex-wrap items-center gap-3.5 pt-2 font-heading"
            >
              <a
                href="#portfolio"
                className="inline-flex items-center justify-center gap-2 bg-[#16A6B6] hover:bg-[#73D9C2] text-[#05132E] px-6 min-h-[46px] rounded-[8px] font-semibold text-xs tracking-wide hover:-translate-y-0.5 active:scale-[0.97] transition-[background-color,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]"
              >
                <span>Lihat Karya</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center bg-[#0B2352]/80 hover:bg-[#174EA6]/40 border border-[#73D9C2]/25 hover:border-[#16A6B6] text-[#E5FFF5] px-6 min-h-[46px] rounded-[8px] font-semibold text-xs tracking-wide hover:-translate-y-0.5 active:scale-[0.97] transition-[background-color,border-color,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]"
              >
                Hubungi Saya
              </a>
            </motion.div>

            {/* Circular Icon-Only Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.25 }}
              className="flex items-center gap-2.5 pt-3"
            >
              {socialLinks.map(({ label, href, Icon, external }) => (
                <a
                  key={label}
                  href={href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noopener noreferrer' : undefined}
                  className="w-11 h-11 rounded-full bg-[#0B2352] border border-[#174EA6]/50 hover:border-[#16A6B6] flex items-center justify-center text-[#B8D4F0] hover:text-[#73D9C2] transition-[border-color,color,transform] duration-150 hover:-translate-y-0.5 active:scale-[0.95]"
                  aria-label={label}
                  title={label}
                >
                  <Icon size={16} aria-hidden="true" />
                </a>
              ))}
            </motion.div>

          </div>

          {/* Right Column: 3D Interactive Lanyard (5 cols) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.15, ease: [0.23, 1, 0.32, 1] }}
            className="lg:col-span-5 flex justify-center"
          >
            <Lanyard3D />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
