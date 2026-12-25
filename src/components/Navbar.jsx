import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, Volume2, VolumeX } from 'lucide-react';
import { personalInfo } from '../data/socials';
import { playNavClickSound, toggleSound } from '../utils/sound';

const navLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Portofolio', href: '#portfolio' },
  { label: 'Pengalaman', href: '#experience' },
  { label: 'Kontak', href: '#contact' },
];

export default function Navbar({ onNavigate, isReady = true }) {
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
      setScrolled(window.scrollY > 36);

      const sections = ['hero', 'about', 'portfolio', 'experience', 'contact'];
      for (const s of sections) {
        const el = document.getElementById(s);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 240 && rect.bottom >= 240) {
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
      <motion.header
        initial={{ y: -48, opacity: 0 }}
        animate={isReady ? { y: 0, opacity: 1 } : { y: -48, opacity: 0 }}
        transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${
          scrolled
            ? 'bg-[#071A3D]/80 backdrop-blur-[18px] border-b border-[#73D9C2]/15'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-[1260px] mx-auto px-5 sm:px-8 h-[76px] flex items-center justify-between gap-6">
          
          {/* Left Wordmark */}
          <a
            href="#hero"
            onClick={handleNavClick}
            className="flex items-center gap-3 group"
          >
            <div className="w-8 h-8 rounded-lg bg-[#0B2352] border border-[#16A6B6]/50 flex items-center justify-center font-heading font-bold text-sm text-[#E5FFF5] group-hover:border-[#73D9C2] transition-colors duration-200">
              K
            </div>
            <span className="font-heading font-bold text-sm tracking-tight text-[#E5FFF5]">
              Kayla <span className="text-[#73D9C2]">Atarani</span>
            </span>
          </a>

          {/* Center-Right Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-7">
            <nav aria-label="Navigasi utama" className="flex items-center gap-6">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.replace('#', '');
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={handleNavClick}
                    className={`relative py-2 text-xs font-medium transition-colors duration-150 ${
                      isActive ? 'text-[#E5FFF5]' : 'text-[#8EB2D9] hover:text-[#E5FFF5]'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#16A6B6] rounded-full"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                  </a>
                );
              })}
            </nav>

            <div className="flex items-center gap-2.5 pl-3 border-l border-[#73D9C2]/15">
              <button
                type="button"
                onClick={() => {
                  const next = toggleSound();
                  setHasSound(next);
                }}
                title={hasSound ? 'Bisukan Suara' : 'Aktifkan Suara'}
                aria-label={hasSound ? 'Bisukan Suara' : 'Aktifkan Suara'}
                className="w-9 h-9 rounded-lg bg-[#0B2352] border border-[#174EA6]/50 hover:border-[#16A6B6] flex items-center justify-center text-[#8EB2D9] hover:text-[#73D9C2] transition-colors duration-150 active:scale-[0.96]"
              >
                {hasSound ? (
                  <Volume2 size={14} className="text-[#73D9C2]" aria-hidden="true" />
                ) : (
                  <VolumeX size={14} aria-hidden="true" />
                )}
              </button>

              <a
                href={personalInfo.cvPath}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playNavClickSound()}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0B2352] border border-[#174EA6]/60 hover:border-[#16A6B6] text-xs font-medium text-[#E5FFF5] hover:text-[#73D9C2] transition-[border-color,color,transform] duration-150 active:scale-[0.97]"
              >
                <span>CV</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => {
              playNavClickSound();
              setMobileOpen(!mobileOpen);
            }}
            className="md:hidden w-11 h-11 rounded-[10px] bg-[#0B2352] border border-[#16A6B6]/50 flex items-center justify-center text-[#E5FFF5] active:scale-[0.96] transition-transform duration-150"
            aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </motion.header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            className="fixed inset-0 z-40 bg-[#05132E]/98 backdrop-blur-xl flex flex-col justify-center px-7 pt-20"
          >
            <nav aria-label="Navigasi seluler" className="flex flex-col gap-3 max-w-sm mx-auto w-full">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.replace('#', '');
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => {
                      playNavClickSound();
                      setMobileOpen(false);
                    }}
                    className={`flex items-center justify-between px-4 py-3.5 rounded-lg border transition-colors duration-150 ${
                      isActive
                        ? 'bg-[#16A6B6]/15 border-[#16A6B6] text-[#73D9C2]'
                        : 'bg-[#0B2352]/60 border-[#174EA6]/40 text-[#E5FFF5] hover:border-[#16A6B6]/50'
                    }`}
                  >
                    <span className="font-heading text-lg font-semibold">{link.label}</span>
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                );
              })}

              <a
                href={personalInfo.cvPath}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  playNavClickSound();
                  setMobileOpen(false);
                }}
                className="mt-3 flex items-center justify-center gap-2 bg-[#16A6B6] hover:bg-[#73D9C2] text-[#05132E] font-semibold py-3.5 rounded-lg text-sm transition-colors duration-150 active:scale-[0.98]"
              >
                <span>Download CV (PDF)</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
