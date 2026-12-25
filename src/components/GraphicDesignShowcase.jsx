import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Maximize2, X, Eye } from 'lucide-react';
import { designCategories, logos, socialMediaPosts } from '../data/designs';
import { playNavClickSound, playCardHoverSound } from '../utils/sound';

function LogoMedallion3D({ logo, cardBgClass, imageBgClass, textMutedClass, titleClass, onZoom }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0, active: false, mx: 50, my: 50 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    setTilt({
      x: -y * 9,
      y: x * 9,
      active: true,
      mx: ((e.clientX - rect.left) / rect.width) * 100,
      my: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  const handleMouseLeave = () => {
    setTilt((prev) => ({ ...prev, x: 0, y: 0, active: false }));
  };

  return (
    <div style={{ perspective: 1000 }}>
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onMouseEnter={() => playCardHoverSound()}
        animate={{
          rotateX: tilt.x,
          rotateY: tilt.y,
          y: tilt.active ? -6 : 0,
        }}
        transition={{ type: 'spring', stiffness: 320, damping: 24 }}
        style={{ transformStyle: 'preserve-3d' }}
        className={`group relative rounded-[16px] border p-5 flex flex-col justify-between transition-colors duration-200 overflow-hidden ${cardBgClass}`}
      >
        {/* Specular Cyan Glare */}
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-200"
          style={{
            opacity: tilt.active ? 1 : 0,
            background: `radial-gradient(220px circle at ${tilt.mx}% ${tilt.my}%, rgba(115, 217, 194, 0.2), transparent 70%)`,
          }}
        />

        {/* Top Accent Beam */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#16A6B6] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200" />

        <div className="flex items-center justify-between mb-4 relative z-10" style={{ transform: 'translateZ(12px)' }}>
          <span className="px-2.5 py-1 rounded-[6px] text-[10px] font-mono uppercase bg-[#174EA6]/30 border border-[#16A6B6]/40 text-[#73D9C2]">
            {logo.badge}
          </span>
          <span className={`text-[11px] font-mono tabular-nums ${textMutedClass}`}>
            {logo.year}
          </span>
        </div>

        {/* 3D Orbital Medallion Stage */}
        <div
          className="relative aspect-square w-full flex items-center justify-center my-2"
          style={{ transform: 'translateZ(26px)' }}
        >
          <div className="absolute inset-0 rounded-full border border-dashed border-[#73D9C2]/25 group-hover:border-[#73D9C2]/70 animate-[spin_22s_linear_infinite] transition-colors pointer-events-none" />
          <div className="absolute inset-2 rounded-full border border-[#16A6B6]/20 group-hover:border-[#16A6B6]/60 animate-[spin_16s_linear_infinite_reverse] transition-colors pointer-events-none" />

          <div
            onClick={onZoom}
            role="button"
            tabIndex={0}
            aria-label={`Perbesar logo ${logo.title}`}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onZoom();
              }
            }}
            className={`relative w-[84%] h-[84%] rounded-full overflow-hidden border p-5 flex items-center justify-center cursor-zoom-in transition-transform duration-300 group-hover:scale-105 ${imageBgClass}`}
          >
            <img
              src={logo.image}
              alt={logo.title}
              className="w-full h-full object-contain"
            />
          </div>
        </div>

        <div className="space-y-1.5 pt-3 relative z-10" style={{ transform: 'translateZ(14px)' }}>
          <h4 className={`text-base font-bold font-heading leading-snug ${titleClass}`}>
            {logo.title}
          </h4>
          <p className={`text-xs font-sans line-clamp-2 leading-relaxed ${textMutedClass}`}>
            {logo.summary}
          </p>
        </div>

        <div className="pt-4 mt-4 border-t border-[#73D9C2]/15 flex items-center justify-between text-xs relative z-10" style={{ transform: 'translateZ(10px)' }}>
          <span className={`font-mono ${textMutedClass}`}>{logo.tool}</span>
          <button
            type="button"
            onClick={onZoom}
            className="text-[#16A6B6] hover:text-[#73D9C2] flex items-center gap-1 font-semibold font-heading"
          >
            <Eye size={12} aria-hidden="true" />
            <span>Detail</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
}

export default function GraphicDesignShowcase() {
  const [activeCategory, setActiveCategory] = useState('Sosial Media');
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [lightboxImage, setLightboxImage] = useState(null);
  const [logoBgMode, setLogoBgMode] = useState('blue');

  const totalSlides = socialMediaPosts.length;
  const currentPost = socialMediaPosts[currentSlideIndex] || socialMediaPosts[0];
  const prevSlideIndex = (currentSlideIndex - 1 + totalSlides) % totalSlides;
  const nextSlideIndex = (currentSlideIndex + 1) % totalSlides;
  const prevPost = socialMediaPosts[prevSlideIndex] || socialMediaPosts[0];
  const nextPost = socialMediaPosts[nextSlideIndex] || socialMediaPosts[0];

  const handlePrevSlide = () => {
    playNavClickSound();
    setCurrentSlideIndex((prev) => (prev === 0 ? totalSlides - 1 : prev - 1));
  };

  const handleNextSlide = () => {
    playNavClickSound();
    setCurrentSlideIndex((prev) => (prev === totalSlides - 1 ? 0 : prev + 1));
  };

  const handleSelectSlide = (idx) => {
    playNavClickSound();
    setCurrentSlideIndex(idx);
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setLightboxImage(null);
        return;
      }
      if (activeCategory !== 'Sosial Media') return;
      if (e.key === 'ArrowLeft') handlePrevSlide();
      if (e.key === 'ArrowRight') handleNextSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeCategory, totalSlides]);

  return (
    <div className="space-y-8">
      
      {/* Category Switcher: Sosial Media & Logo */}
      <div className="flex justify-center">
        <div className="inline-flex p-1 rounded-[10px] bg-[#0B2352]/80 border border-[#73D9C2]/15">
          {designCategories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  playNavClickSound();
                  setActiveCategory(cat);
                }}
                className={`px-5 py-2 rounded-[7px] text-xs font-heading font-semibold transition-colors duration-150 ${
                  isActive
                    ? 'bg-[#16A6B6] text-[#05132E]'
                    : 'text-[#8EB2D9] hover:text-[#E5FFF5]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* ========================================================
          SOSIAL MEDIA: FANNED 3-CARD DECK CAROUSEL (IMAGE 1 STYLE)
         ======================================================== */}
      {activeCategory === 'Sosial Media' && (
        <div className="space-y-6">
          {/* Top Counter & Zoom */}
          <div className="flex items-center justify-between px-1">
            <span className="px-3 py-1 rounded-[6px] text-xs font-mono bg-[#0B2352] border border-[#73D9C2]/20 text-[#E5FFF5] tabular-nums">
              {String(currentSlideIndex + 1).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={() => setLightboxImage(currentPost.image)}
              className="w-10 h-10 rounded-full bg-[#0B2352] border border-[#73D9C2]/25 hover:border-[#16A6B6] text-[#B8D4F0] hover:text-[#E5FFF5] flex items-center justify-center transition-colors duration-150"
              title="Perbesar gambar"
              aria-label="Perbesar gambar"
            >
              <Maximize2 size={15} aria-hidden="true" />
            </button>
          </div>

          {/* Fanned 3-Card Stage */}
          <div className="relative flex items-center justify-center gap-4 lg:gap-6 py-4 min-h-[380px] sm:min-h-[460px]">
            
            {/* Circular Prev Button */}
            <button
              type="button"
              onClick={handlePrevSlide}
              className="z-30 w-11 h-11 rounded-full bg-[#0B2352] hover:bg-[#174EA6] border border-[#73D9C2]/30 hover:border-[#16A6B6] text-[#E5FFF5] flex items-center justify-center shadow-lg transition-[background-color,border-color,transform] duration-150 active:scale-[0.95] shrink-0"
              aria-label="Karya sebelumnya"
              title="Karya sebelumnya"
            >
              <ChevronLeft size={20} aria-hidden="true" />
            </button>

            {/* 3 Fanned Cards Container */}
            <div className="flex items-center justify-center gap-4 lg:gap-6 w-full max-w-5xl">
              
              {/* Left Tilted Card (Desktop) */}
              <button
                type="button"
                onClick={handlePrevSlide}
                aria-label="Pilih karya sebelumnya"
                className="hidden md:flex w-[250px] lg:w-[290px] aspect-[4/5] rounded-[16px] bg-[#061534] border border-[#174EA6]/60 hover:border-[#16A6B6]/70 overflow-hidden items-center justify-center p-3 shadow-xl opacity-75 hover:opacity-95 transition-[transform,opacity,border-color] duration-200 -rotate-[4.5deg] translate-y-3 shrink-0"
              >
                <img
                  src={prevPost.image}
                  alt=""
                  className="max-w-full max-h-full object-contain pointer-events-none"
                />
              </button>

              {/* Center Active Card */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentPost.id}
                  initial={{ opacity: 0, scale: 0.96, y: 8 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: -8 }}
                  transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
                  onClick={() => setLightboxImage(currentPost.image)}
                  role="button"
                  tabIndex={0}
                  aria-label="Perbesar karya desain aktif"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setLightboxImage(currentPost.image);
                    }
                  }}
                  className="relative w-full max-w-[360px] sm:max-w-[400px] aspect-[4/5] rounded-[18px] bg-[#061534] border-2 border-[#16A6B6]/80 shadow-[0_24px_60px_rgba(3,12,32,0.55)] overflow-hidden flex items-center justify-center p-4 cursor-zoom-in group shrink-0"
                >
                  <img
                    src={currentPost.image}
                    alt="Karya Desain Grafis"
                    className="max-w-full max-h-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <span className="absolute bottom-3 right-3 p-2 rounded-[8px] bg-[#071A3D]/90 border border-[#16A6B6]/50 text-[#E5FFF5] opacity-0 group-hover:opacity-100 transition-opacity duration-150 pointer-events-none">
                    <Maximize2 size={14} aria-hidden="true" />
                  </span>
                </motion.div>
              </AnimatePresence>

              {/* Right Tilted Card (Desktop) */}
              <button
                type="button"
                onClick={handleNextSlide}
                aria-label="Pilih karya berikutnya"
                className="hidden md:flex w-[250px] lg:w-[290px] aspect-[4/5] rounded-[16px] bg-[#061534] border border-[#174EA6]/60 hover:border-[#16A6B6]/70 overflow-hidden items-center justify-center p-3 shadow-xl opacity-75 hover:opacity-95 transition-[transform,opacity,border-color] duration-200 rotate-[4.5deg] translate-y-3 shrink-0"
              >
                <img
                  src={nextPost.image}
                  alt=""
                  className="max-w-full max-h-full object-contain pointer-events-none"
                />
              </button>

            </div>

            {/* Circular Next Button */}
            <button
              type="button"
              onClick={handleNextSlide}
              className="z-30 w-11 h-11 rounded-full bg-[#0B2352] hover:bg-[#174EA6] border border-[#73D9C2]/30 hover:border-[#16A6B6] text-[#E5FFF5] flex items-center justify-center shadow-lg transition-[background-color,border-color,transform] duration-150 active:scale-[0.95] shrink-0"
              aria-label="Karya berikutnya"
              title="Karya berikutnya"
            >
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          </div>

          {/* Bottom Horizontal Thumbnails Rail */}
          <div className="pt-4 border-t border-[#73D9C2]/15">
            <div className="flex gap-2.5 overflow-x-auto pb-2 px-1">
              {socialMediaPosts.map((post, idx) => {
                const isSelected = idx === currentSlideIndex;
                return (
                  <button
                    key={post.id}
                    type="button"
                    onClick={() => handleSelectSlide(idx)}
                    aria-label={`Pilih karya ${idx + 1}`}
                    className={`relative flex-shrink-0 w-16 h-16 sm:w-20 sm:h-20 rounded-[10px] overflow-hidden border transition-[border-color,opacity] duration-150 p-1 bg-[#05132E] ${
                      isSelected
                        ? 'border-[#16A6B6] ring-2 ring-[#16A6B6]/50 opacity-100'
                        : 'border-[#174EA6]/40 hover:border-[#73D9C2]/60 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={post.image}
                      alt=""
                      className="w-full h-full object-contain"
                      loading="lazy"
                    />
                    <span className="absolute bottom-1 right-1 px-1 rounded bg-[#071A3D]/90 text-[9px] font-mono text-[#E5FFF5] tabular-nums">
                      {idx + 1}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================
          LOGO COLLECTION
         ======================================================== */}
      {activeCategory === 'Logo' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-[12px] bg-[#0B2352]/80 border border-[#73D9C2]/15">
            <span className="text-xs font-heading font-semibold text-[#E5FFF5]">
              Koleksi Logo &amp; Identitas Visual
            </span>

            <div className="flex items-center gap-1.5 bg-[#05132E] p-1 rounded-[8px] border border-[#174EA6]/40 text-xs font-heading">
              <span className="px-2 text-[#8EB2D9]">Latar:</span>
              {[
                { id: 'blue', label: 'Biru' },
                { id: 'navy', label: 'Gelap' },
                { id: 'light', label: 'Terang' }
              ].map((mode) => (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => {
                    playNavClickSound();
                    setLogoBgMode(mode.id);
                  }}
                  className={`px-3 py-1 rounded-[6px] transition-colors ${
                    logoBgMode === mode.id
                      ? 'bg-[#16A6B6] text-[#05132E] font-semibold'
                      : 'text-[#8EB2D9] hover:text-[#E5FFF5]'
                  }`}
                >
                  {mode.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {logos.map((logo) => {
              const cardBgClass =
                logoBgMode === 'light'
                  ? 'bg-[#F0F7FF] text-[#071A3D] border-[#174EA6]/25'
                  : logoBgMode === 'navy'
                  ? 'bg-[#05132E] border-[#174EA6]/50 text-[#E5FFF5]'
                  : 'bg-[#0B2352]/80 border-[#73D9C2]/15 text-[#E5FFF5]';

              const imageBgClass =
                logoBgMode === 'light'
                  ? 'bg-white border-[#071A3D]/15'
                  : 'bg-[#061534] border-[#174EA6]/40';

              const textMutedClass = logoBgMode === 'light' ? 'text-[#174EA6]' : 'text-[#8EB2D9]';
              const titleClass = logoBgMode === 'light' ? 'text-[#071A3D]' : 'text-[#E5FFF5]';

              return (
                <LogoMedallion3D
                  key={logo.id}
                  logo={logo}
                  cardBgClass={cardBgClass}
                  imageBgClass={imageBgClass}
                  textMutedClass={textMutedClass}
                  titleClass={titleClass}
                  onZoom={() => setLightboxImage(logo.image)}
                />
              );
            })}
          </div>
        </div>
      )}

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxImage(null)}
            className="fixed inset-0 z-[120] bg-[#040D21]/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Pratinjau desain"
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl max-h-[85vh] w-full flex flex-col items-center justify-center"
            >
              <img
                src={lightboxImage}
                alt="Pratinjau desain ukuran penuh"
                className="max-w-full max-h-[80vh] object-contain rounded-[12px] border border-[#16A6B6]/40 bg-[#05132E]"
              />
              <button
                type="button"
                onClick={() => setLightboxImage(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#071A3D] border border-[#73D9C2]/30 text-[#E5FFF5] hover:border-[#16A6B6] flex items-center justify-center transition-colors"
                aria-label="Tutup pratinjau"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
