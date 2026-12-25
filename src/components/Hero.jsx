import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, MessageSquare, Mail, Instagram } from 'lucide-react';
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
    <section id="hero" className="relative min-h-screen flex items-center justify-center px-6 pt-28 pb-16 overflow-hidden">
      <div className="max-w-6xl mx-auto w-full relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Heading, Typewriter, Bio, CTAs (7 cols) */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Main Title (No eyebrow kicker, solid Starlight White typography) */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
            >
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-[-0.03em] text-[#F0F6FC] leading-[1.08] font-heading">
                Kayla Alia Atarani
              </h1>
            </motion.div>

            {/* Typewriter Line */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.08, ease: [0.23, 1, 0.32, 1] }}
              className="flex items-center gap-2 text-lg sm:text-xl font-semibold text-[#A9C1DC] h-8 font-heading"
            >
              <span className="text-[#38bdf8]">{currentText}</span>
              <span className="w-[2px] h-5 bg-[#38bdf8] animate-pulse inline-block" aria-hidden="true" />
            </motion.div>

            {/* Bio Description */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.14, ease: [0.23, 1, 0.32, 1] }}
              className="text-[#A9C1DC] text-sm sm:text-base leading-relaxed max-w-[60ch] font-sans"
            >
              UI/UX Designer &amp; Mobile Developer. Mahasiswa D4 Teknologi Rekayasa Perangkat Lunak Polinela yang berfokus membangun produk digital yang fungsional, intuitif, dan berdampak nyata.
            </motion.p>

            {/* Action Buttons (One deliberate primary accent, one secondary) */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
              className="flex flex-wrap items-center gap-4 pt-2 font-heading"
            >
              <a
                href="#portfolio"
                className="inline-flex items-center justify-center bg-[#38bdf8] hover:bg-[#5ccbfa] text-[#081426] px-6 py-3.5 rounded-full font-bold text-sm shadow-[0_6px_20px_rgba(56,189,248,0.28)] transition-[background-color,transform,box-shadow] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97]"
              >
                Lihat Karya
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center bg-[#0D1D35] hover:bg-[#142A44] border border-[#4A74A7]/40 hover:border-[#38bdf8]/60 text-[#F0F6FC] px-6 py-3.5 rounded-full font-semibold text-sm transition-[background-color,border-color,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97]"
              >
                Hubungi Saya
              </a>
            </motion.div>

            {/* Social Links Strip (Harmonized Celestial Palette, 44px tap targets) */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.26 }}
              className="flex items-center gap-3 pt-4 text-xs text-[#7A97B8] font-heading"
            >
              <span className="font-medium mr-1">Terhubung</span>
              <div className="flex items-center gap-2">
                {socialLinks.map(({ label, href, Icon, external }) => (
                  <a
                    key={label}
                    href={href}
                    target={external ? '_blank' : undefined}
                    rel={external ? 'noopener noreferrer' : undefined}
                    className="w-11 h-11 rounded-full bg-[#0D1D35] border border-[#4A74A7]/30 hover:border-[#38bdf8] flex items-center justify-center text-[#A9C1DC] hover:text-[#38bdf8] transition-[border-color,color,transform] duration-200 active:scale-[0.95]"
                    aria-label={label}
                    title={label}
                  >
                    <Icon size={16} aria-hidden="true" />
                  </a>
                ))}
              </div>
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
