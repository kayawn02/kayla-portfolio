import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowRight, Github, Linkedin, MessageSquare, Mail, Instagram, MapPin } from 'lucide-react';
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
          
          {/* Left Column: daffaputra.id Stacked Display Typography & CTAs (7 cols) */}
          <div className="lg:col-span-7 space-y-5 text-left">
            
            {/* Status Dot + Mono Intro */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
              className="inline-flex items-center gap-2.5 font-mono text-xs tracking-[0.18em] text-[#00e5c3]"
            >
              <span className="w-2 h-2 rounded-full bg-[#00e5c3] animate-pulse" aria-hidden="true" />
              <span>halo, saya</span>
            </motion.div>

            {/* Stacked Display H1 (Solid Top + Hollow Outline Bottom) */}
            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.06, ease: [0.23, 1, 0.32, 1] }}
              className="font-heading font-bold uppercase tracking-[-0.06em] leading-[0.86] select-none"
              style={{ fontSize: 'clamp(2.6rem, 8.2vw, 7.2rem)' }}
            >
              <span className="block text-[#f1f7f5]">KAYLA</span>
              <span className="block hero-outline-text mt-1">ATARANI</span>
            </motion.h1>

            {/* Typewriter Role Line */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.12, ease: [0.23, 1, 0.32, 1] }}
              className="flex items-center gap-2 text-base sm:text-lg font-medium text-[#b7c4c0] min-h-[2rem] font-heading pt-1"
            >
              <span>Seorang</span>
              <span className="font-bold text-[#00e5c3]">{currentText}</span>
              <span className="w-[2px] h-5 bg-[#00e5c3] animate-pulse inline-block" aria-hidden="true" />
            </motion.div>

            {/* Bio Description */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.16, ease: [0.23, 1, 0.32, 1] }}
              className="text-[#899792] text-sm sm:text-[15px] leading-[1.75] max-w-[56ch] font-sans"
            >
              UI/UX Designer &amp; Mobile Developer. Mahasiswa D4 Teknologi Rekayasa Perangkat Lunak Polinela yang berfokus membangun produk digital yang fungsional, intuitif, dan berdampak nyata.
            </motion.p>

            {/* Inline Mono Metadata */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="flex flex-wrap items-center gap-5 font-mono text-xs text-[#899792] pt-1"
            >
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={13} className="text-[#00e5c3]" aria-hidden="true" />
                <span>{personalInfo.location}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="text-[#00e5c3]">&lt;/&gt;</span>
                <span>{personalInfo.major}</span>
              </span>
            </motion.div>

            {/* Action Buttons (8px radius, Mint Primary + Obsidian Outline Secondary) */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.24, ease: [0.23, 1, 0.32, 1] }}
              className="flex flex-wrap items-center gap-3.5 pt-2 font-heading"
            >
              <a
                href="#portfolio"
                className="inline-flex items-center justify-center gap-2 bg-[#00e5c3] hover:bg-[#63f6dc] text-[#06201b] px-6 min-h-[46px] rounded-[8px] font-semibold text-xs tracking-wide shadow-[0_11px_28px_rgba(0,229,195,0.12)] hover:shadow-[0_14px_34px_rgba(0,229,195,0.25)] hover:-translate-y-0.5 active:scale-[0.97] transition-[background-color,box-shadow,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]"
              >
                <span>Lihat Karya</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 bg-[#0e1613]/80 hover:bg-[#111917] border border-[#ddfff6]/[0.12] hover:border-[#00e5c3]/45 text-[#f1f7f5] px-6 min-h-[46px] rounded-[8px] font-semibold text-xs tracking-wide hover:-translate-y-0.5 active:scale-[0.97] transition-[background-color,border-color,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]"
              >
                <span>Hubungi Saya</span>
                <ArrowRight size={14} className="text-[#00e5c3]" aria-hidden="true" />
              </a>
            </motion.div>

            {/* Circular Icon-Only Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.28 }}
              className="flex items-center gap-2.5 pt-3"
            >
              {socialLinks.map(({ label, href, Icon, external }) => (
                <a
                  key={label}
                  href={href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noopener noreferrer' : undefined}
                  className="w-11 h-11 rounded-full bg-[#0e1613] border border-[#ddfff6]/[0.1] hover:border-[#00e5c3]/60 flex items-center justify-center text-[#899792] hover:text-[#00e5c3] transition-[border-color,color,transform] duration-150 hover:-translate-y-0.5 active:scale-[0.95]"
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
