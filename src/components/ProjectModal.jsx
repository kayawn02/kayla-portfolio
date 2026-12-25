import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FigmaLogo,
  FlutterLogo,
  DartLogo,
  Esp32Logo,
  ArduinoLogo,
  FirebaseLogo,
  Html5Logo,
  Css3Logo,
  WordPressLogo,
  GitLogo,
  GitHubLogo,
  CanvaLogo,
  VSCodeLogo
} from './TechLogos';

const toolLogoMap = {
  Figma: FigmaLogo,
  Flutter: FlutterLogo,
  Dart: DartLogo,
  ESP32: Esp32Logo,
  Arduino: ArduinoLogo,
  Firebase: FirebaseLogo,
  Canva: CanvaLogo,
  HTML5: Html5Logo,
  CSS3: Css3Logo,
  Git: GitLogo,
  GitHub: GitHubLogo,
  WordPress: WordPressLogo,
  'VS Code': VSCodeLogo
};

const EASE = [0.22, 1, 0.36, 1];

// Tiap blok muncul berurutan saat halaman detail dibuka.
const item = i => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay: 0.15 + i * 0.08, ease: EASE }
});

export default function ProjectModal({ project, isOpen = true, onClose }) {
  const scrollRef = useRef(null);

  useEffect(() => {
    if (!project || !isOpen) return;
    const handleKeyDown = e => {
      if (e.key === 'Escape') onClose();
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    scrollRef.current?.focus();
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, isOpen, onClose]);

  if (!project) return null;

  const d = project.details || {};
  const [name, ...rest] = project.title.split(':');
  const subtitle = rest.join(':').trim();

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={scrollRef}
          tabIndex={-1}
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
          initial={{ opacity: 0, clipPath: 'inset(100% 0 0 0)' }}
          animate={{ opacity: 1, clipPath: 'inset(0% 0 0 0)' }}
          exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
          transition={{ duration: 0.65, ease: EASE }}
          className="fixed inset-0 z-[120] overflow-y-auto outline-none text-white"
          style={{
            background:
              'radial-gradient(ellipse at 80% 0%, rgba(23,78,166,0.45), transparent 55%), radial-gradient(ellipse at 0% 100%, rgba(22,166,182,0.18), transparent 50%), #02040b'
          }}
        >
          {/* Bar atas */}
          <div className="sticky top-0 z-10 bg-[#02040b]/80 backdrop-blur-xl border-b border-white/10">
            <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
              <span className="font-display font-bold text-sm text-white/80 truncate">{name}</span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup detail projek"
                className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full bg-white text-[#030a1c] text-sm font-bold hover:bg-[#E5FFF5] transition-colors"
              >
                Tutup
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>

          <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-12 md:pt-20 pb-20">
            {/* Judul */}
            <motion.p {...item(0)} className="text-sm font-semibold text-[#73D9C2]">
              {project.category} · {project.year}
            </motion.p>
            <motion.h2
              {...item(1)}
              className="mt-3 font-display font-extrabold tracking-[-0.04em] leading-[0.95] text-5xl sm:text-7xl md:text-8xl"
            >
              {name}
            </motion.h2>
            {subtitle && (
              <motion.p {...item(2)} className="mt-4 font-display text-xl md:text-2xl font-semibold text-white/70 max-w-3xl">
                {subtitle}
              </motion.p>
            )}

            {/* Gambar utama */}
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.35, ease: EASE }}
              className="mt-10 md:mt-14 rounded-3xl overflow-hidden border border-white/10 bg-[#030a1c]"
            >
              <img
                src={project.thumbnail}
                alt={project.title}
                width="1600"
                height="1000"
                className="w-full aspect-[16/9] object-cover"
              />
            </motion.div>

            {/* Ringkasan + info */}
            <div className="mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-12 gap-10">
              <motion.div {...item(4)} className="md:col-span-7">
                <p className="text-lg md:text-xl leading-relaxed text-white/80">{project.summary}</p>
                {project.award && (
                  <p className="mt-6 font-display text-lg font-bold text-transparent bg-clip-text"
                    style={{ backgroundImage: 'linear-gradient(90deg, #5b8def, #16A6B6 55%, #73D9C2)' }}
                  >
                    {project.award}
                  </p>
                )}
              </motion.div>

              <motion.dl {...item(5)} className="md:col-span-5 glass rounded-3xl p-6 space-y-5 text-sm">
                <div>
                  <dt className="text-white/50">Peran</dt>
                  <dd className="mt-1 font-semibold text-white">{project.role}</dd>
                </div>
                <div>
                  <dt className="text-white/50">Tools</dt>
                  <dd className="mt-2 flex flex-wrap gap-2">
                    {project.tools?.map(toolName => {
                      const Icon = toolLogoMap[toolName];
                      return (
                        <span
                          key={toolName}
                          title={toolName}
                          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/12 text-xs text-white/80"
                        >
                          {Icon && <Icon className="w-4 h-4" />}
                          {toolName}
                        </span>
                      );
                    })}
                  </dd>
                </div>
                {(project.github || project.demo) && (
                  <div className="pt-1 flex flex-wrap gap-2">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center min-h-[44px] px-5 rounded-full bg-white text-[#030a1c] text-sm font-bold hover:bg-[#E5FFF5] transition-colors"
                      >
                        GitHub
                      </a>
                    )}
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center min-h-[44px] px-5 rounded-full border border-white/20 text-white text-sm font-bold hover:border-[#73D9C2]/60 transition-colors"
                      >
                        {project.demo.includes('figma.com') ? 'Prototype Figma' : 'Demo'}
                      </a>
                    )}
                  </div>
                )}
              </motion.dl>
            </div>

            {/* Fitur utama: judul + satu kalimat */}
            {d.fiturUtama && (
              <div className="mt-16 md:mt-24">
                <motion.h3 {...item(6)} className="font-display text-3xl md:text-4xl font-extrabold tracking-tight">
                  Fitur Utama
                </motion.h3>
                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-px rounded-3xl overflow-hidden border border-white/10 bg-white/10">
                  {d.fiturUtama.map((f, i) => (
                    <motion.div
                      key={f.judul}
                      {...item(7 + i)}
                      className="bg-[#030a1c] p-6 md:p-8"
                    >
                      <span className="font-display text-sm font-bold text-[#73D9C2] tabular-nums">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <h4 className="mt-3 font-display text-lg md:text-xl font-bold text-white">{f.judul}</h4>
                      <p className="mt-2 text-sm text-white/60 leading-relaxed">{f.deskripsi}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-16 flex justify-center">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center min-h-[44px] px-6 rounded-full border border-white/20 text-sm font-bold text-white hover:border-[#73D9C2]/60 transition-colors"
              >
                Kembali ke Portofolio
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
