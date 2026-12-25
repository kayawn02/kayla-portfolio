import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Download, ArrowUpRight, Volume2, VolumeX } from 'lucide-react';
import { personalInfo } from '../data/socials';
import { playNavClickSound, toggleSound } from '../utils/sound';

const navLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Portofolio', href: '#portfolio' },
  { label: 'Pengalaman', href: '#experience' },
  { label: 'Kontak', href: '#contact' },
];

export default function Navbar({ onNavigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [hasSound, setHasSound] = useState(true);

  const handleNavClick = () => {
    playNavClickSound();
    if (onNavigate) onNavigate();
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = ['hero', 'about', 'portfolio', 'experience', 'contact'];
      for (const s of sections) {
        const el = document.getElementById(s);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 250 && rect.bottom >= 250) {
            setActiveSection(s);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 py-4 flex justify-center pointer-events-none">
        <motion.div
          initial={{ y: -40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
          className={`pointer-events-auto max-w-4xl w-full mx-auto px-5 py-2.5 rounded-full flex items-center justify-between transition-[background-color,border-color,box-shadow] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${
            scrolled
              ? 'bg-[#081426]/92 backdrop-blur-xl border border-[#4A74A7]/35 shadow-[0_12px_32px_rgba(3,9,20,0.65)]'
              : 'bg-[#081426]/75 backdrop-blur-md border border-[#4A74A7]/20'
          }`}
        >
          {/* Logo */}
          <a
            href="#hero"
            onClick={handleNavClick}
            className="flex items-center gap-2.5 group rounded-lg"
          >
            <div className="w-8 h-8 rounded-lg bg-[#142A44] border border-[#4A74A7]/40 flex items-center justify-center font-bold text-sm text-[#F0F6FC] group-hover:border-[#38bdf8] transition-[border-color,transform] duration-200 group-active:scale-[0.96]">
              K
            </div>
            <span className="font-bold text-sm tracking-tight text-[#F0F6FC] font-heading">
              Kayla<span className="text-[#38bdf8]">.dev</span>
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <nav aria-label="Navigasi utama" className="hidden md:flex items-center gap-1 bg-[#0D1D35] px-1.5 py-1 rounded-full border border-[#4A74A7]/25">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.replace('#', '');
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleNavClick}
                  className={`relative px-4 py-1.5 text-xs font-medium rounded-full transition-colors duration-200 ${
                    isActive ? 'text-[#F0F6FC] font-semibold' : 'text-[#A9C1DC] hover:text-[#F0F6FC]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 bg-[#1A3558] border border-[#38bdf8]/40 rounded-full"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Right Action: Audio + CV */}
          <div className="hidden sm:flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                const next = toggleSound();
                setHasSound(next);
              }}
              title={hasSound ? 'Bisukan Suara' : 'Aktifkan Suara'}
              className="w-9 h-9 rounded-full bg-[#0D1D35] border border-[#4A74A7]/30 hover:border-[#38bdf8]/60 flex items-center justify-center text-[#A9C1DC] hover:text-[#F0F6FC] transition-[border-color,color,transform] duration-200 active:scale-[0.95]"
              aria-label={hasSound ? 'Bisukan Suara' : 'Aktifkan Suara'}
            >
              {hasSound ? (
                <Volume2 size={14} className="text-[#38bdf8]" aria-hidden="true" />
              ) : (
                <VolumeX size={14} className="text-[#7A97B8]" aria-hidden="true" />
              )}
            </button>

            <a
              href={personalInfo.cvPath}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => playNavClickSound()}
              className="flex items-center gap-1.5 bg-[#142A44] hover:bg-[#1B385C] text-[#F0F6FC] text-xs font-semibold px-4 py-2 rounded-full border border-[#38bdf8]/45 transition-[background-color,border-color,transform] duration-200 active:scale-[0.97]"
            >
              <Download size={13} className="text-[#38bdf8]" aria-hidden="true" />
              <span>Download CV</span>
            </a>
          </div>

          {/* Mobile Menu Button (44px tap target) */}
          <button
            type="button"
            onClick={() => {
              playNavClickSound();
              setMobileOpen(!mobileOpen);
            }}
            className="md:hidden w-11 h-11 rounded-full bg-[#142A44] border border-[#4A74A7]/40 flex items-center justify-center text-[#F0F6FC] active:scale-[0.96] transition-transform duration-150"
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </motion.div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            className="fixed inset-0 z-40 bg-[#081426]/98 backdrop-blur-xl flex flex-col justify-center px-8 pt-16"
          >
            <nav aria-label="Navigasi seluler" className="flex flex-col gap-5 max-w-sm mx-auto w-full">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => {
                    playNavClickSound();
                    setMobileOpen(false);
                  }}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.03, duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
                  className="text-2xl font-bold text-[#A9C1DC] hover:text-[#F0F6FC] flex items-center justify-between border-b border-[#142A44] pb-3 transition-colors duration-150 font-heading"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight size={18} className="text-[#38bdf8]" aria-hidden="true" />
                </motion.a>
              ))}

              <a
                href={personalInfo.cvPath}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  playNavClickSound();
                  setMobileOpen(false);
                }}
                className="mt-4 flex items-center justify-center gap-2 bg-[#142A44] hover:bg-[#1B385C] text-[#F0F6FC] font-semibold py-3.5 rounded-full text-sm border border-[#38bdf8]/50 transition-colors duration-200 active:scale-[0.98]"
              >
                <Download size={16} className="text-[#38bdf8]" aria-hidden="true" />
                <span>Download CV (PDF)</span>
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
