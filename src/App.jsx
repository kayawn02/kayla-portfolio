import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import GooeyNav from './components/GooeyNav';
import SpecularButton from './components/SpecularButton';
import HalftoneReveal from './components/HalftoneReveal';
import FlexCarousel from './components/FlexCarousel';
import GlowCursor from './components/GlowCursor';
import Preloader from './components/Preloader';
import ProjectModal from './components/ProjectModal';
import MusicPlayer from './components/MusicPlayer';
import { playClickSound, setClickSoundEnabled } from './utils/clickSound';
import {
  FigmaLogo,
  FlutterLogo,
  DartLogo,
  Esp32Logo,
  ArduinoLogo,
  FirebaseLogo,
  CanvaLogo,
  TailwindLogo,
  Html5Logo,
  Css3Logo,
  WordPressLogo,
  GitLogo,
  GitHubLogo,
  VSCodeLogo
} from './components/TechLogos';

import { projects } from './data/projects';
import { certificates, achievements } from './data/certificates';
import { experiences } from './data/experience';
import { logos, socialMediaPosts } from './data/designs';
import { personalInfo } from './data/socials';

// Monogram K geometris kustom (potongan bilah diagonal, bukan lingkaran default).
function BrandMark({ className = 'w-7 h-7' }) {
  return (
    <svg className={className} viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="k-blade" x1="18" y1="6" x2="34" y2="22" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#73D9C2" />
          <stop offset="100%" stopColor="#16A6B6" />
        </linearGradient>
      </defs>
      <path d="M8 6H15V34H8V6Z" fill="#ffffff" />
      <path d="M27.5 6H35.5L21 20.5L16.5 16L27.5 6Z" fill="url(#k-blade)" />
      <path d="M16.5 21.5L22 17L35.5 34H26.5L16.5 21.5Z" fill="#ffffff" />
    </svg>
  );
}

// Tentang Saya: kartu editorial dengan rel vertikal ABOUT di kiri + judul miring & 3 baris sorotan di kanan.
function AboutSection({ onDownloadCV, downloadingCV }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleCardMove = e => {
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    setTilt({ rx: -py * 7, ry: px * 9 });
  };

  const highlights = [
    {
      title: 'D4 TRPL Polinela',
      sub: 'Teknologi Rekayasa Perangkat Lunak (2024 - Sekarang)',
      badge: 'Polinela',
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M22 10L12 5 2 10l10 5 10-5z" />
          <path d="M6 12v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5" />
        </svg>
      )
    },
    {
      title: '2+ Projek Rekayasa',
      sub: 'Aplikasi Mobile Flutter, Desain UI/UX & Sistem IoT ESP32',
      badge: 'Flutter & IoT',
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      )
    },
    {
      title: `${certificates.length} Sertifikat & Prestasi`,
      sub: 'Juara 1 UI/UX ITERA & Juara 3 Nasional AITEC VIII',
      badge: 'Nasional',
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <circle cx="12" cy="8" r="5" />
          <path d="M8.5 12.5L7 21l5-2.5L17 21l-1.5-8.5" />
        </svg>
      )
    }
  ];

  return (
    <section id="about" className="scroll-mt-20 relative py-20 sm:py-32 px-5 sm:px-8 overflow-hidden">
      {/* Teks latar belakang halus */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute -top-6 left-4 sm:left-8 font-display font-extrabold text-[28vw] sm:text-[18vw] leading-none tracking-tighter text-white/[0.03]"
      >
        ABOUT
      </div>

      <div className="relative max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Kolom kiri: kartu profil editorial dengan rel vertikal ABOUT */}
          <Reveal delay={60} className="lg:col-span-5 flex justify-center lg:justify-start">
            <motion.div
              onMouseMove={handleCardMove}
              onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
              animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
              transition={{ type: 'spring', stiffness: 220, damping: 20 }}
              style={{ transformPerspective: 1000 }}
              className="w-full max-w-[390px] rounded-[24px] overflow-hidden border border-white/15 bg-[#061229] shadow-[0_28px_70px_rgba(2,6,18,0.75)]"
            >
              {/* Area atas: rel kiri vertikal + foto */}
              <div className="relative grid grid-cols-[52px_1fr] bg-gradient-to-br from-[#173668] via-[#0e2348] to-[#081630]">
                {/* Rel vertikal kiri */}
                <div className="bg-[#061229] border-r border-white/10 py-5 flex flex-col items-center justify-between select-none">
                  <span
                    className="text-[10px] font-bold tracking-[0.22em] text-white/55 uppercase"
                    style={{ writingMode: 'vertical-rl' }}
                  >
                    KA · 01
                  </span>
                  <div className="flex flex-col items-center gap-1.5 font-display font-extrabold text-sm sm:text-base tracking-widest text-white">
                    <span>A</span>
                    <span>B</span>
                    <span>O</span>
                    <span>U</span>
                    <span>T</span>
                  </div>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#73D9C2]" aria-hidden="true" />
                </div>

                {/* Foto Kayla dengan pita nama diagonal di bawah */}
                <div className="relative pt-5 px-3 flex flex-col justify-end min-h-[320px] sm:min-h-[360px]">
                  <img
                    src="/images/kayla-hero-cutout.png"
                    alt={personalInfo.name}
                    width="560"
                    height="690"
                    className="w-full h-[300px] sm:h-[340px] object-contain object-bottom mx-auto drop-shadow-[0_14px_24px_rgba(2,6,18,0.55)]"
                    loading="lazy"
                  />
                  {/* Pita diagonal bertakik */}
                  <div
                    className="absolute bottom-0 right-0 left-0 bg-[#061229] pt-4 pb-3 pr-5 pl-8 text-right"
                    style={{ clipPath: 'polygon(14% 0, 100% 0, 100% 100%, 0 100%, 0 28%)' }}
                  >
                    <p className="font-display font-extrabold text-base sm:text-lg text-white leading-tight">
                      UI/UX &amp; Mobile Dev
                    </p>
                    <p className="text-xs font-semibold text-[#73D9C2] mt-0.5">
                      {personalInfo.name}
                    </p>
                  </div>
                </div>
              </div>

              {/* Strip bawah bergaris halus */}
              <div
                className="px-5 py-4 border-t border-white/10 grid grid-cols-2 gap-4 bg-[#050f23]"
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(-45deg, rgba(255,255,255,0.025) 0, rgba(255,255,255,0.025) 2px, transparent 2px, transparent 10px)'
                }}
              >
                <div>
                  <p className="text-[10px] font-bold tracking-[0.18em] uppercase text-[#73D9C2]">
                    Fokus
                  </p>
                  <p className="mt-1 text-xs sm:text-sm font-semibold text-white">
                    UI/UX, Flutter &amp; IoT
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-bold tracking-[0.18em] uppercase text-[#73D9C2]">
                    Pendekatan
                  </p>
                  <p className="mt-1 text-xs sm:text-sm font-semibold text-white">
                    Rapi, presisi &amp; fungsional
                  </p>
                </div>
              </div>
            </motion.div>
          </Reveal>

          {/* Kolom kanan: judul besar miring + bio + 3 kartu sorotan + Unduh CV */}
          <Reveal delay={140} className="lg:col-span-7">
            <h2 className="font-display font-extrabold tracking-[-0.03em] leading-[1.06] text-3xl sm:text-5xl md:text-[54px] text-white">
              Merancang antarmuka{' '}
              <span
                className="italic font-semibold text-transparent bg-clip-text block sm:inline pr-1"
                style={ACCENT_TEXT}
              >
                dan aplikasi mobile dari konsep hingga jadi.
              </span>
            </h2>

            <p className="mt-5 text-sm sm:text-base md:text-lg text-white/75 leading-relaxed max-w-2xl">
              {personalInfo.bio}
            </p>

            {/* 3 baris sorotan horizontal */}
            <div className="mt-7 space-y-3">
              {highlights.map(item => (
                <motion.div
                  key={item.title}
                  initial={false}
                  whileHover={{ x: 6 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                  className="glass rounded-2xl px-4 sm:px-5 py-4 flex items-center justify-between gap-4 hover:border-[#73D9C2]/40 transition-colors"
                >
                  <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
                    <span className="w-10 h-10 rounded-xl bg-white/[0.06] border border-white/10 text-[#73D9C2] flex items-center justify-center shrink-0">
                      {item.icon}
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-display font-bold text-sm sm:text-base text-white">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-white/60 truncate sm:whitespace-normal">
                        {item.sub}
                      </p>
                    </div>
                  </div>
                  <span className="hidden sm:inline-flex shrink-0 px-3 py-1 rounded-full text-xs font-bold bg-white text-[#030a1c]">
                    {item.badge}
                  </span>
                </motion.div>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onDownloadCV}
                disabled={downloadingCV}
                className="inline-flex items-center justify-center min-h-[44px] px-6 rounded-full bg-white text-[#030a1c] font-bold text-sm hover:bg-[#E5FFF5] transition-colors whitespace-nowrap"
              >
                {downloadingCV ? 'Mengunduh...' : 'Unduh CV'}
              </button>
              <a
                href={personalInfo.instagram.url}
                target="_blank"
                rel="noreferrer"
                className="glass inline-flex items-center justify-center min-h-[44px] px-5 rounded-full text-sm font-semibold text-[#73D9C2] hover:text-white hover:border-[#73D9C2]/45 transition-colors whitespace-nowrap"
              >
                {personalInfo.instagram.handle}
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

// Aksen tunggal: biru ke tosca dari palet #174EA6 / #16A6B6 / #73D9C2.
const ACCENT_TEXT = {
  backgroundImage: 'linear-gradient(90deg, #5b8def 0%, #16A6B6 55%, #73D9C2 100%)'
};

const SKILLS = [
  { name: 'Figma', level: 94, note: 'UI/UX & Prototyping', Logo: FigmaLogo },
  { name: 'Canva', level: 95, note: 'Desain Grafis & Media', Logo: CanvaLogo },
  { name: 'Flutter', level: 88, note: 'Mobile App Dev', Logo: FlutterLogo },
  { name: 'Tailwind CSS', level: 88, note: 'Web Interface', Logo: TailwindLogo },
  { name: 'Dart', level: 86, note: 'App Architecture', Logo: DartLogo },
  { name: 'Firebase', level: 85, note: 'Realtime Telemetry', Logo: FirebaseLogo },
  { name: 'ESP32', level: 84, note: 'IoT Microcontroller', Logo: Esp32Logo },
  { name: 'Arduino', level: 82, note: 'Sensor & Firmware', Logo: ArduinoLogo }
];

const MARQUEE_TOOLS = [
  { name: 'Figma', Logo: FigmaLogo },
  { name: 'Canva', Logo: CanvaLogo },
  { name: 'Flutter', Logo: FlutterLogo },
  { name: 'Dart', Logo: DartLogo },
  { name: 'ESP32', Logo: Esp32Logo },
  { name: 'Arduino', Logo: ArduinoLogo },
  { name: 'Firebase', Logo: FirebaseLogo },
  { name: 'Tailwind CSS', Logo: TailwindLogo },
  { name: 'HTML5', Logo: Html5Logo },
  { name: 'CSS3', Logo: Css3Logo },
  { name: 'WordPress', Logo: WordPressLogo },
  { name: 'Git', Logo: GitLogo },
  { name: 'GitHub', Logo: GitHubLogo },
  { name: 'VS Code', Logo: VSCodeLogo }
];

// Muncul setiap kali masuk layar, baik saat scroll ke bawah maupun ke atas.
// Elemen yang keluar lewat atas akan masuk lagi dari atas, yang keluar lewat bawah masuk dari bawah.
function Reveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null);
  const [pos, setPos] = useState('below');

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setPos('in');
        else setPos(e.boundingClientRect.top < 0 ? 'above' : 'below');
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const shown = pos === 'in';
  const offset = pos === 'above' ? 'translateY(-40px) scale(0.98)' : 'translateY(48px) scale(0.98)';

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: shown ? 1 : 0,
        transform: shown ? 'translateY(0) scale(1)' : offset,
        filter: shown ? 'blur(0px)' : 'blur(6px)',
        transition: `opacity .8s ease ${shown ? delay : 0}ms, transform .9s cubic-bezier(.2,.8,.2,1) ${shown ? delay : 0}ms, filter .8s ease ${shown ? delay : 0}ms`
      }}
    >
      {children}
    </div>
  );
}

// Judul section: satu kata beraksen miring, tanpa label kecil di atasnya.
function SectionHead({ title, accent, sub, right, className = '' }) {
  return (
    <Reveal className={className}>
      <div className="flex items-end justify-between gap-6 flex-wrap">
        <div className="max-w-3xl">
          <h2 className="font-display text-4xl md:text-6xl font-extrabold tracking-[-0.03em] leading-[1.06] text-white">
            {title}{' '}
            <span className="italic font-semibold text-transparent bg-clip-text pr-1" style={ACCENT_TEXT}>
              {accent}
            </span>
          </h2>
          {sub && <p className="mt-4 text-base md:text-lg max-w-xl text-white/60">{sub}</p>}
        </div>
        {right}
      </div>
    </Reveal>
  );
}

function SegTabs({ tabs, value, onChange, label }) {
  return (
    <div role="tablist" aria-label={label} className="glass inline-flex p-1 rounded-full self-start">
      {tabs.map(tab => (
        <button
          key={tab.id}
          type="button"
          role="tab"
          aria-selected={value === tab.id}
          onClick={() => onChange(tab.id)}
          className={`min-h-[40px] px-4 sm:px-5 rounded-full text-xs sm:text-sm font-semibold transition-colors duration-300 ${
            value === tab.id ? 'bg-white text-[#030a1c]' : 'text-white/65 hover:text-white'
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}

function SkillCard({ skill, index }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      entries => {
        if (entries.some(e => e.isIntersecting)) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const duration = 1000;
    const start = performance.now() + index * 70;
    const tick = now => {
      const t = Math.max(0, Math.min(1, (now - start) / duration));
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(Math.round(skill.level * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, skill.level, index]);

  const radius = 32;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - (inView ? skill.level / 100 : 0));
  const { Logo } = skill;
  const gradId = `skill-grad-${index}`;

  return (
    <div ref={ref} className="glass glass-hover group rounded-2xl sm:rounded-3xl p-4 sm:p-6 h-full">
      <div className="flex items-center justify-between gap-2 sm:gap-4">
        <div className="relative w-14 h-14 sm:w-20 sm:h-20 flex items-center justify-center shrink-0">
          <svg className="w-14 h-14 sm:w-20 sm:h-20 -rotate-90" viewBox="0 0 80 80" aria-hidden="true">
            <defs>
              <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#174EA6" />
                <stop offset="100%" stopColor="#73D9C2" />
              </linearGradient>
            </defs>
            <circle cx="40" cy="40" r={radius} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="5" />
            <circle
              cx="40"
              cy="40"
              r={radius}
              fill="none"
              stroke={`url(#${gradId})`}
              strokeWidth="5"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              style={{ transition: 'stroke-dashoffset 1.1s cubic-bezier(0.22,1,0.36,1)' }}
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <Logo className="w-5 h-5 sm:w-7 sm:h-7" />
            </div>
          </div>
        </div>
        <span className="font-display text-xl sm:text-3xl font-bold tracking-tight text-white tabular-nums">{value}%</span>
      </div>
      <div className="mt-4 sm:mt-5 pt-3 sm:pt-4 border-t border-white/10">
        <h3 className="font-display font-bold text-sm sm:text-lg text-white">{skill.name}</h3>
        <p className="text-xs sm:text-sm text-white/55 mt-0.5 line-clamp-1">{skill.note}</p>
      </div>
    </div>
  );
}

// Timeline pengalaman: garis atas ke bawah yang terisi mengikuti scroll (pola dari referensi).
function ExperienceTimeline({ items = [] }) {
  const wrap = useRef(null);
  const fill = useRef(null);
  const head = useRef(null);
  const itemRefs = useRef([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    let last = -1;
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = wrap.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const y = Math.min(r.height, Math.max(0, window.innerHeight * 0.62 - r.top));
      if (fill.current) fill.current.style.height = `${y}px`;
      if (head.current) {
        head.current.style.transform = `translate(-50%, ${y}px)`;
        head.current.style.opacity = y > 0 && y < r.height ? 1 : 0;
      }
      let n = 0;
      itemRefs.current.forEach(it => {
        if (it && it.offsetTop + 14 <= y) n++;
      });
      if (n !== last) {
        last = n;
        setActive(n);
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [items]);

  return (
    <div ref={wrap} className="relative">
      <div aria-hidden="true" className="absolute top-0 bottom-0 left-2 md:left-[13.25rem] w-px bg-white/10">
        <div
          ref={fill}
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[2px] rounded-full"
          style={{ height: 0, background: 'linear-gradient(to bottom, #174EA6, #16A6B6, #73D9C2)' }}
        />
        <div
          ref={head}
          className="absolute top-0 left-1/2 -mt-1.5 w-3 h-3 rounded-full bg-[#73D9C2]"
          style={{ opacity: 0, boxShadow: '0 0 18px 4px rgba(115,217,194,.55)' }}
        />
      </div>

      {items.map((e, i) => {
        const on = i < active;
        return (
          <div
            key={e.id}
            ref={el => (itemRefs.current[i] = el)}
            className="relative pl-10 md:pl-0 md:grid md:grid-cols-[12rem_1fr] md:gap-x-10 pb-12 md:pb-16 last:pb-0"
            style={{
              opacity: on ? 1 : 0.3,
              transform: on ? 'translateY(0)' : 'translateY(14px)',
              transition: 'opacity .7s ease, transform .7s cubic-bezier(.2,.8,.2,1)'
            }}
          >
            <span
              aria-hidden="true"
              className="absolute top-1.5 left-0 md:left-[12.75rem] w-4 h-4 rounded-full border-2 transition-all duration-500"
              style={{
                background: on ? '#73D9C2' : '#02040b',
                borderColor: on ? '#73D9C2' : 'rgba(255,255,255,.25)',
                boxShadow: on ? '0 0 14px rgba(115,217,194,.6)' : 'none'
              }}
            />
            <span className="block text-sm font-semibold text-white/60 md:text-right pt-1 mb-3 md:mb-0 tabular-nums">
              {e.period}
            </span>
            <div className="glass rounded-3xl p-6 md:p-8 max-w-3xl">
              <h3 className="font-display text-xl md:text-3xl font-bold tracking-tight text-white">{e.role}</h3>
              <p className="mt-1 text-sm md:text-base text-[#73D9C2]">
                {e.organization} · {e.institution}
              </p>
              <p className="mt-4 text-base leading-relaxed text-white/65">{e.summary}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {e.tags.map(t => (
                  <span key={t} className="px-3 py-1 rounded-full border border-white/15 text-xs text-white/70">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// Teks raksasa yang otomatis pas selebar layar.
function FitText({ text }) {
  const containerRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const resize = () => {
      const container = containerRef.current;
      const el = textRef.current;
      if (!container || !el) return;
      el.style.fontSize = '100px';
      const ratio = container.clientWidth / Math.max(1, el.scrollWidth);
      el.style.fontSize = `${Math.floor(100 * ratio * 0.96)}px`;
    };
    resize();
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, [text]);

  return (
    <div ref={containerRef} className="w-full overflow-hidden select-none" aria-hidden="true">
      <div
        ref={textRef}
        className="font-display font-extrabold tracking-tighter leading-[0.85] whitespace-nowrap text-center text-transparent bg-clip-text"
        style={{ backgroundImage: 'linear-gradient(180deg, rgba(255,255,255,0.16), rgba(255,255,255,0.02))' }}
      >
        {text}
      </div>
    </div>
  );
}

// Sticky Stacking Split Cards (terinspirasi muhamad-rusdiana.vercel.app)
function ProjectStackShowcase({ items, onSelect }) {
  const total = String(items.length).padStart(2, '0');
  const panelBgs = ['bg-[#06142e]', 'bg-[#0a1d3d]'];

  return (
    <div className="mt-10 sm:mt-12 space-y-6 sm:space-y-8">
      {items.map((proj, idx) => {
        const [shortTitle] = proj.title.split(':');
        const num = String(idx + 1).padStart(2, '0');
        const topOffset = 92 + idx * 32;

        return (
          <article
            key={proj.id}
            style={{ top: `${topOffset}px`, zIndex: 10 + idx }}
            className="lg:sticky rounded-[26px] sm:rounded-[30px] overflow-hidden border border-white/15 shadow-[0_24px_70px_rgba(2,6,18,0.7)] grid grid-cols-1 lg:grid-cols-12 bg-[#040d21] transition-transform duration-300"
          >
            {/* Kiri: cover 16:9 utuh + badge nomor projek */}
            <div className="relative lg:col-span-7 aspect-[16/9] lg:aspect-auto lg:min-h-[380px] overflow-hidden bg-[#030a1c]">
              <img
                src={proj.thumbnail}
                alt={proj.title}
                width="1600"
                height="900"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <span className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full text-[11px] font-bold tracking-[0.16em] uppercase bg-[#030a1c]/85 border border-white/15 text-white backdrop-blur-md">
                PROJECT {num} / {total}
              </span>
            </div>

            {/* Kanan: panel detail ringkas bergaya split card */}
            <div className={`lg:col-span-5 ${panelBgs[idx % panelBgs.length]} p-6 sm:p-8 lg:p-9 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-white/10`}>
              <div>
                <div className="flex items-center justify-between text-[11px] font-bold tracking-[0.18em] uppercase text-white/55">
                  <span>SELECTED WORK · {num}</span>
                  <span className="text-[#73D9C2]">{proj.year}</span>
                </div>

                <p className="mt-6 text-xs font-bold tracking-[0.16em] uppercase text-[#73D9C2]">
                  {proj.category}
                </p>
                <h3 className="mt-1.5 font-display font-extrabold text-3xl sm:text-4xl tracking-[-0.03em] text-white">
                  {shortTitle}
                </h3>
                <p className="mt-4 text-sm sm:text-base text-white/70 leading-relaxed">
                  {proj.summary}
                </p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {(proj.tools || []).map(tech => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-full text-xs border border-white/15 bg-white/[0.04] text-white/80"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-7 pt-5 border-t border-white/10 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => onSelect(proj)}
                  className="inline-flex items-center justify-center min-h-[42px] px-5 rounded-full bg-white text-[#030a1c] text-xs font-extrabold tracking-wide uppercase hover:bg-[#E5FFF5] transition-colors whitespace-nowrap"
                >
                  Lihat Detail
                </button>
                {proj.github && (
                  <a
                    href={proj.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center min-h-[42px] px-4 rounded-full border border-white/15 text-xs font-semibold text-white/85 hover:border-[#73D9C2]/50 hover:text-white transition-colors whitespace-nowrap"
                  >
                    GitHub
                  </a>
                )}
                {proj.demo && (
                  <a
                    href={proj.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center min-h-[42px] px-4 rounded-full border border-white/15 text-xs font-semibold text-[#73D9C2] hover:border-[#73D9C2]/60 transition-colors whitespace-nowrap"
                  >
                    Prototype
                  </a>
                )}
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}

function CloseIcon() {
  return (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M18 6L6 18M6 6l12 12" />
    </svg>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const ready = !loading;
  const [activeNav, setActiveNav] = useState('about');
  const [menuOpen, setMenuOpen] = useState(false);
  const [workTab, setWorkTab] = useState('projects');
  const [galleryTab, setGalleryTab] = useState('sosial');
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedCert, setSelectedCert] = useState(null);
  const [selectedLogo, setSelectedLogo] = useState(null);
  const [photoLocked, setPhotoLocked] = useState(false);
  const [coarsePointer, setCoarsePointer] = useState(false);
  const [soundOn, setSoundOn] = useState(true);
  const [downloadingCV, setDownloadingCV] = useState(false);

  const heroSectionRef = useRef(null);

  const handleToggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    setClickSoundEnabled(next);
    if (next) playClickSound();
  };

  const handleDownloadCV = async () => {
    if (downloadingCV) return;
    setDownloadingCV(true);
    try {
      const res = await fetch(personalInfo.cvPath);
      if (!res.ok) throw new Error('CV fetch failed');
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'Kayla-Alia-Atarani-CV.pdf';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1500);
    } catch {
      window.open(personalInfo.cvPath, '_blank', 'noopener,noreferrer');
    } finally {
      setDownloadingCV(false);
    }
  };

  // Suara klik halus setiap menekan tombol, tautan, atau tab interaktif.
  useEffect(() => {
    const onPointerDown = e => {
      const target = e.target?.closest?.('button, a, [role="button"], [role="tab"]');
      if (target && !target.hasAttribute('disabled')) {
        playClickSound();
      }
    };
    document.addEventListener('pointerdown', onPointerDown, { passive: true });
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, []);

  const navItems = [
    { id: 'about', label: 'About' },
    { id: 'skill', label: 'Skills' },
    { id: 'work', label: 'Portofolio' },
    { id: 'gallery', label: 'Galeri' },
    { id: 'experience', label: 'Pengalaman' }
  ];

  useEffect(() => {
    setCoarsePointer(window.matchMedia('(pointer: coarse)').matches);
  }, []);

  // Setiap kali website dibuka atau di-refresh, mulai dari paling atas.
  useEffect(() => {
    if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual';
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (!loading) window.scrollTo(0, 0);
  }, [loading]);

  // Kunci scroll selama loading berjalan.
  useEffect(() => {
    document.body.style.overflow = loading ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [loading]);

  // Efek scroll hero + penanda section aktif.
  useEffect(() => {
    const root = document.documentElement;
    let raf = 0;

    const update = () => {
      raf = 0;
      const heroEl = heroSectionRef.current;
      if (heroEl) {
        const rect = heroEl.getBoundingClientRect();
        const scrollable = Math.max(1, heroEl.offsetHeight - window.innerHeight);
        const progress = Math.max(0, Math.min(1, -rect.top / scrollable));
        root.style.setProperty('--cs', (1 + progress * 0.12).toFixed(4));
        root.style.setProperty('--cty', `${(-progress * 24).toFixed(2)}px`);
        root.style.setProperty('--bgo', Math.max(0, 1 - progress * 1.4).toFixed(4));
        root.style.setProperty('--btx', `${(-progress * 60).toFixed(2)}px`);
        setPhotoLocked(progress > 0.72);
      }

      const sections = ['hero', 'about', 'skill', 'work', 'gallery', 'experience', 'contact'];
      const mid = window.innerHeight * 0.45;
      for (const id of sections) {
        const el = document.getElementById(id);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.top <= mid && r.bottom >= mid) {
          if (id !== 'hero' && id !== 'contact') setActiveNav(id);
          break;
        }
      }
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // Escape menutup lightbox sertifikat, logo, dan menu mobile.
  useEffect(() => {
    const onKeyDown = e => {
      if (e.key === 'Escape') {
        setSelectedCert(null);
        setSelectedLogo(null);
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const carouselItems = socialMediaPosts.map(item => ({
    src: item.image,
    alt: item.title,
    title: item.title
  }));

  // Animasi "pop" saat hero muncul setelah loading.
  const pop = (delay, extra = '') => ({
    className: `transition-all duration-[900ms] ${
      ready ? 'opacity-100 translate-y-0 scale-100 blur-0' : 'opacity-0 translate-y-10 scale-[0.96] blur-sm'
    } ${extra}`,
    style: { transitionDelay: `${delay}ms`, transitionTimingFunction: 'cubic-bezier(.22,1.2,.36,1)' }
  });

  return (
    <div className="relative min-h-screen text-white selection:bg-[#16A6B6] selection:text-white">
      {loading && <Preloader onComplete={() => setLoading(false)} />}

      {/* Latar gradasi biru dan hitam yang bergerak */}
      <div className="aurora" aria-hidden="true">
        <span className="aurora__blob aurora__blob--a" />
        <span className="aurora__blob aurora__blob--b" />
        <span className="aurora__blob aurora__blob--c" />
      </div>

      <GlowCursor
        color="#5b8def"
        theme="dark"
        intensity={1.1}
        trailWidth={3}
        linger={1.2}
        glow={1}
        clickBurst
        enabled={ready && !coarsePointer}
        style={{ position: 'fixed', inset: 0, zIndex: 9990, pointerEvents: 'none' }}
      />

      {/* Navbar melayang */}
      <header
        className={`fixed top-4 sm:top-6 left-0 right-0 z-50 px-4 sm:px-8 pointer-events-none transition-all duration-700 ${
          ready ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-6'
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
          <a
            href="#hero"
            className="group pointer-events-auto inline-flex items-center gap-2.5 min-h-[44px] px-3.5 rounded-full bg-[#030a1c]/75 border border-white/10 backdrop-blur-xl text-white hover:border-[#73D9C2]/45 transition-colors"
          >
            <BrandMark className="w-6 h-6 transition-transform duration-300 group-hover:scale-110" />
            <span className="font-display font-bold text-sm tracking-tight whitespace-nowrap">Kayla Atarani</span>
          </a>

          <div className="hidden md:block pointer-events-auto">
            <GooeyNav items={navItems} activeId={activeNav} />
          </div>

          <div className="flex items-center gap-2 pointer-events-auto">
            <button
              type="button"
              onClick={handleToggleSound}
              aria-label={soundOn ? 'Matikan suara klik' : 'Aktifkan suara klik'}
              title={soundOn ? 'Suara klik aktif' : 'Suara klik mati'}
              className="w-11 h-11 rounded-full bg-[#030a1c]/80 border border-white/15 backdrop-blur-xl text-white/80 hover:text-[#73D9C2] hover:border-[#73D9C2]/45 transition-colors flex items-center justify-center"
            >
              {soundOn ? (
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M11 5L6 9H2v6h4l5 4V5z" />
                  <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                  <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
                </svg>
              ) : (
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M11 5L6 9H2v6h4l5 4V5z" />
                  <line x1="23" y1="9" x2="17" y2="15" />
                  <line x1="17" y1="9" x2="23" y2="15" />
                </svg>
              )}
            </button>
            <div className="hidden md:block">
              <SpecularButton href="#contact">
                Hubungi Saya
              </SpecularButton>
            </div>
            <button
              type="button"
              onClick={() => setMenuOpen(v => !v)}
              aria-label={menuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
              aria-expanded={menuOpen}
              className="md:hidden w-11 h-11 rounded-full bg-[#030a1c]/80 border border-white/15 backdrop-blur-xl text-white flex items-center justify-center"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                {menuOpen ? <path d="M18 6L6 18M6 6l12 12" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="md:hidden mt-3 max-w-xs ml-auto pointer-events-auto rounded-3xl bg-[#030a1c]/95 border border-white/15 p-3">
            <nav className="flex flex-col gap-1" aria-label="Navigasi mobile">
              {navItems.map(item => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMenuOpen(false)}
                  className={`px-4 py-3 rounded-2xl text-sm font-semibold transition-colors ${
                    activeNav === item.id ? 'bg-white text-[#030a1c]' : 'text-white/75 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="mt-1 px-4 py-3 rounded-2xl text-sm font-semibold bg-gradient-to-r from-[#174EA6] to-[#16A6B6] text-white text-center"
              >
                Hubungi Saya
              </a>
            </nav>
          </div>
        )}
      </header>

      <main className="relative z-10">
        {/* HERO: nama di kiri, foto utuh di kanan, rapi di desktop maupun HP */}
        <section id="hero" ref={heroSectionRef} className="relative min-h-[100svh] h-auto md:h-[200vh]">
          <div className="relative md:sticky top-0 min-h-[100svh] md:h-[100svh] w-full overflow-hidden">
            <div className="relative min-h-[100svh] md:h-full max-w-7xl mx-auto px-5 sm:px-8 pt-24 md:pt-20 pb-8 md:pb-6 flex flex-col justify-between md:grid md:grid-cols-[1.02fr_0.98fr] md:items-center gap-6 md:gap-8">
              <div
                className="relative z-10 will-change-transform"
                style={{ opacity: 'var(--bgo, 1)', transform: 'translateY(var(--btx, 0px))' }}
              >
                <h1 className="font-display font-extrabold uppercase tracking-[-0.045em] leading-[0.88] text-[14vw] sm:text-[12vw] md:text-[8.6vw] xl:text-[8.2rem]">
                  <span {...pop(80, 'block')}>Kayla</span>
                  <span
                    {...pop(200, 'block text-transparent')}
                    style={{
                      ...pop(200).style,
                      WebkitTextStroke: '1.5px rgba(229,255,245,0.85)'
                    }}
                  >
                    Atarani
                  </span>
                </h1>

                <div {...pop(340, 'mt-4 md:mt-7 flex items-center gap-3')}>
                  <span className="h-px w-8 sm:w-10 bg-[#73D9C2] shrink-0" aria-hidden="true" />
                  <p className="font-display text-sm sm:text-base md:text-xl font-bold text-transparent bg-clip-text" style={ACCENT_TEXT}>
                    {personalInfo.headline}
                  </p>
                </div>

                <p {...pop(440, 'mt-3 sm:mt-4 max-w-md text-sm md:text-base leading-relaxed text-white/70')}>
                  Mahasiswa D4 Teknologi Rekayasa Perangkat Lunak di Politeknik Negeri Lampung. Fokus pada desain UI/UX, pengembangan aplikasi mobile Flutter, dan sistem IoT.
                </p>

                <div {...pop(540, 'mt-5 md:mt-8 flex flex-wrap items-center gap-3')}>
                  <a
                    href="#work"
                    className="inline-flex items-center justify-center min-h-[44px] px-6 rounded-full bg-white text-[#030a1c] text-sm font-bold hover:bg-[#E5FFF5] transition-colors"
                  >
                    Lihat Karya
                  </a>
                  <a
                    href="#contact"
                    className="glass inline-flex items-center justify-center min-h-[44px] px-6 rounded-full text-sm font-bold text-white hover:border-[#73D9C2]/40 transition-colors"
                  >
                    Hubungi Saya
                  </a>
                </div>
              </div>

              {/* Foto setengah badan (pinggang ke atas): proporsional, sejajar teks di kiri, rapi di HP */}
              <div className="relative min-h-0 flex items-center justify-center md:justify-end">
                <div {...pop(260, 'relative h-[360px] sm:h-[440px] md:h-[min(74vh,660px)] md:-mt-4 flex items-center justify-center')}>
                  <div
                    className="relative h-full flex items-center justify-center will-change-transform"
                    style={{ transform: 'scale(var(--cs, 1)) translateY(var(--cty, 0px))' }}
                  >
                    {/* Bulatan cahaya biru lembut tepat di tengah di belakang foto */}
                    <div
                      aria-hidden="true"
                      className="absolute left-1/2 top-[48%] -translate-x-1/2 -translate-y-1/2 w-[108%] aspect-square rounded-full pointer-events-none"
                      style={{
                        background:
                          'radial-gradient(circle, rgba(22,166,182,0.32) 0%, rgba(23,78,166,0.22) 42%, transparent 72%)'
                      }}
                    />
                    <HalftoneReveal
                      srcA="/images/kayla-hero-cutout.png"
                      srcB="/images/spiderman-hero-aligned.png"
                      aspect="1125 / 1390"
                      ready={ready}
                      disabled={photoLocked}
                      label="Ganti foto Kayla dan Spider-Man"
                      className="relative h-full max-w-full focus-visible:ring-2 focus-visible:ring-[#73D9C2] rounded-3xl"
                      style={{
                        WebkitMaskImage: 'linear-gradient(to bottom, #000 76%, transparent 100%)',
                        maskImage: 'linear-gradient(to bottom, #000 76%, transparent 100%)'
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div
              className="absolute bottom-5 left-1/2 -translate-x-1/2 hidden md:flex items-center gap-2 text-xs text-white/50"
              style={{ opacity: 'var(--bgo, 1)' }}
            >
              <span>Scroll</span>
              <span className="block w-px h-6 bg-gradient-to-b from-white/50 to-transparent" aria-hidden="true" />
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <AboutSection onDownloadCV={handleDownloadCV} downloadingCV={downloadingCV} />

        {/* SKILLS */}
        <section id="skill" className="scroll-mt-20 relative py-20 sm:py-32 px-5 sm:px-8">
          <div className="max-w-7xl mx-auto">
            <SectionHead title="Tools &" accent="Teknologi" sub="Yang saya pakai untuk desain, aplikasi mobile, dan IoT." />

            <div className="mt-10 sm:mt-12 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
              {SKILLS.map((skill, index) => (
                <Reveal key={skill.name} delay={index * 50}>
                  <SkillCard skill={skill} index={index} />
                </Reveal>
              ))}
            </div>
          </div>

          <div className="mt-14 overflow-hidden border-y border-white/10 py-5">
            <div className="flex items-center gap-12 w-max" style={{ animation: 'marquee 32s linear infinite' }}>
              {[...MARQUEE_TOOLS, ...MARQUEE_TOOLS].map((tool, i) => {
                const ToolIcon = tool.Logo;
                return (
                  <div key={`${tool.name}-${i}`} className="flex items-center gap-2.5 text-sm font-semibold text-white/70 whitespace-nowrap">
                    <ToolIcon className="w-6 h-6" />
                    <span>{tool.name}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* WORK */}
        <section id="work" className="scroll-mt-20 relative py-24 sm:py-32 px-5 sm:px-8">
          <div className="max-w-7xl mx-auto">
            <SectionHead
              title="Karya &"
              accent="Prestasi"
              sub="Projek aplikasi, sertifikat, dan pencapaian lomba."
              right={
                <SegTabs
                  label="Kategori portofolio"
                  value={workTab}
                  onChange={setWorkTab}
                  tabs={[
                    { id: 'projects', label: 'Projek' },
                    { id: 'certificates', label: 'Sertifikat' },
                    { id: 'achievements', label: 'Pencapaian' }
                  ]}
                />
              }
            />

            {workTab === 'projects' && (
              <ProjectStackShowcase items={projects} onSelect={setSelectedProject} />
            )}

            {workTab === 'certificates' && (
              <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
                {certificates.map((cert, idx) => (
                  <Reveal key={cert.id} delay={idx * 50}>
                    <button
                      type="button"
                      onClick={() => setSelectedCert(cert)}
                      className="glass glass-hover text-left group rounded-3xl overflow-hidden flex flex-col h-full w-full"
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-white/5">
                        <img
                          src={cert.thumbnail}
                          alt={cert.title}
                          width="1600"
                          height="1000"
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                          loading="lazy"
                        />
                      </div>
                      <div className="p-5 flex-1 flex flex-col">
                        <span className="text-xs font-semibold text-[#73D9C2]">{cert.badge}</span>
                        <h3 className="mt-1.5 font-display font-bold text-base text-white line-clamp-2">{cert.title}</h3>
                        <p className="mt-auto pt-3 text-xs text-white/50">{cert.date}</p>
                      </div>
                    </button>
                  </Reveal>
                ))}
              </div>
            )}

            {workTab === 'achievements' && (
              <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
                {achievements.map((ach, idx) => {
                  const linkedCert = certificates.find(c => c.id === ach.certId);
                  return (
                    <Reveal key={ach.id} delay={idx * 80}>
                      <div className="glass glass-hover rounded-3xl p-6 sm:p-7 flex flex-col h-full">
                        <div className="flex items-baseline justify-between gap-3">
                          <span className="font-display text-5xl font-extrabold text-transparent bg-clip-text" style={ACCENT_TEXT}>
                            {ach.rank}
                          </span>
                          <span className="text-xs font-semibold text-white/60">{ach.year}</span>
                        </div>
                        <p className="mt-4 text-sm font-semibold text-[#73D9C2]">{ach.rankBadge}</p>
                        <h3 className="mt-1 font-display font-bold text-lg text-white">{ach.title}</h3>
                        <p className="mt-2 text-sm text-white/55">
                          {ach.organizer} · {ach.scope}
                        </p>
                        <div className="mt-auto pt-6 flex items-center justify-between border-t border-white/10">
                          <span className="text-xs text-white/50">{ach.project}</span>
                          {linkedCert && (
                            <button
                              type="button"
                              onClick={() => setSelectedCert(linkedCert)}
                              className="min-h-[40px] text-xs font-bold text-white hover:text-[#73D9C2] transition-colors"
                            >
                              Lihat Sertifikat
                            </button>
                          )}
                        </div>
                      </div>
                    </Reveal>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* GALLERY */}
        <section id="gallery" className="scroll-mt-20 relative py-24 sm:py-32 px-5 sm:px-8">
          <div className="max-w-7xl mx-auto">
            <SectionHead
              title="Desain"
              accent="Grafis"
              sub="Publikasi media sosial dan logo."
              right={
                <SegTabs
                  label="Kategori desain grafis"
                  value={galleryTab}
                  onChange={setGalleryTab}
                  tabs={[
                    { id: 'sosial', label: 'Sosial Media' },
                    { id: 'logo', label: 'Logo' }
                  ]}
                />
              }
            />

            {galleryTab === 'sosial' ? (
              <div className="mt-12">
                <FlexCarousel
                  items={carouselItems}
                  preset="liquid"
                  intro="rise"
                  cardHeight={0.55}
                  gap={16}
                  radius={18}
                  squeeze={0.2}
                  focusOnClick
                  captions={false}
                  autoplay
                  interval={4}
                />
              </div>
            ) : (
              <div className="mt-10 sm:mt-12 grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6">
                {logos.map((logo, idx) => (
                  <Reveal key={logo.id} delay={idx * 70}>
                    <button
                      type="button"
                      onClick={() => setSelectedLogo(logo)}
                      aria-label={`Lihat logo ${logo.title}`}
                      className="glass glass-hover group rounded-2xl sm:rounded-3xl p-4 sm:p-7 flex flex-col items-center w-full h-full"
                    >
                      <div className="relative w-28 h-28 sm:w-40 sm:h-40">
                        <span
                          aria-hidden="true"
                          className="absolute inset-0 rounded-full border border-dashed border-white/20 transition-transform duration-[1200ms] ease-out group-hover:rotate-180"
                        />
                        <div className="absolute inset-2.5 sm:inset-3 rounded-full bg-white p-2.5 sm:p-3 overflow-hidden transition-transform duration-500 group-hover:scale-105">
                          <img
                            src={logo.image}
                            alt={logo.title}
                            width="320"
                            height="320"
                            className="w-full h-full object-contain rounded-full"
                            loading="lazy"
                          />
                        </div>
                      </div>
                      <h3 className="mt-4 sm:mt-6 font-display font-bold text-sm sm:text-base text-white text-center">{logo.title}</h3>
                    </button>
                  </Reveal>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="scroll-mt-20 relative py-24 sm:py-36 px-5 sm:px-8">
          <div className="max-w-6xl mx-auto">
            <SectionHead
              title="Pengalaman &"
              accent="Organisasi"
              sub="Peran organisasi, kepanitiaan, dan kegiatan akademik."
              className="mb-12 md:mb-16"
            />
            <ExperienceTimeline items={experiences} />
          </div>
        </section>
      </main>

      {/* FOOTER & KONTAK */}
      <footer id="contact" className="relative z-10 pt-20 pb-8 px-5 sm:px-8 border-t border-white/10 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-14 border-b border-white/10">
            <div className="lg:col-span-7">
              <h2 className="font-display font-extrabold text-4xl md:text-6xl tracking-[-0.03em] leading-[1.06] text-white">
                Mari{' '}
                <span className="italic font-semibold text-transparent bg-clip-text pr-1" style={ACCENT_TEXT}>
                  Terhubung
                </span>
              </h2>
              <p className="mt-4 text-base text-white/60 max-w-md">
                Terbuka untuk magang, kolaborasi desain, dan projek aplikasi.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="inline-flex items-center min-h-[44px] px-5 rounded-full bg-white text-[#030a1c] text-sm font-bold hover:bg-[#E5FFF5] transition-colors"
                >
                  {personalInfo.email}
                </a>
                <a
                  href={personalInfo.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="glass inline-flex items-center min-h-[44px] px-5 rounded-full text-white text-sm font-bold hover:border-[#73D9C2]/40 transition-colors"
                >
                  WhatsApp
                </a>
                <button
                  type="button"
                  onClick={handleDownloadCV}
                  disabled={downloadingCV}
                  className="glass inline-flex items-center min-h-[44px] px-5 rounded-full text-white text-sm font-bold hover:border-[#73D9C2]/40 transition-colors"
                >
                  {downloadingCV ? 'Mengunduh...' : 'Unduh CV'}
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-6 text-sm">
              <div>
                <h3 className="text-xs font-semibold text-white/45">Navigasi</h3>
                <ul className="mt-3 space-y-2.5 text-white/75">
                  {navItems.map(item => (
                    <li key={item.id}>
                      <a href={`#${item.id}`} className="hover:text-[#73D9C2] transition-colors">
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-xs font-semibold text-white/45">Sosial</h3>
                <ul className="mt-3 space-y-2.5 text-white/75">
                  {personalInfo.socials.map(social => (
                    <li key={social.name}>
                      <a href={social.url} target="_blank" rel="noreferrer" className="hover:text-[#73D9C2] transition-colors">
                        {social.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="pt-8 pb-4">
            <FitText text="KAYLA ATARANI" />
          </div>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/45">
            <span>© {new Date().getFullYear()} {personalInfo.name}</span>
            <span>{personalInfo.location}</span>
          </div>
        </div>
      </footer>

      {selectedProject && (
        <ProjectModal project={selectedProject} isOpen={Boolean(selectedProject)} onClose={() => setSelectedProject(null)} />
      )}

      {selectedCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedCert.title}
          className="fixed inset-0 z-[100] bg-black/80 flex items-center justify-center p-4"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="relative max-w-3xl w-full max-h-[90vh] overflow-y-auto rounded-3xl bg-[#050d22] border border-white/15 p-5 sm:p-7 text-white"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-xs font-semibold text-[#73D9C2]">
                  {selectedCert.event} · {selectedCert.date}
                </span>
                <h3 className="mt-1 font-display font-bold text-xl sm:text-2xl">{selectedCert.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                aria-label="Tutup pratinjau sertifikat"
                className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center shrink-0"
              >
                <CloseIcon />
              </button>
            </div>

            <div className="mt-4 rounded-2xl overflow-hidden bg-black/40 border border-white/10 flex items-center justify-center">
              <img src={selectedCert.thumbnail} alt={selectedCert.title} className="w-full max-h-[58vh] object-contain" />
            </div>

            <p className="mt-4 text-sm text-white/75 leading-relaxed">{selectedCert.description}</p>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/10">
              <span className="text-xs text-white/50">No. Reg: {selectedCert.regNumber}</span>
              <a
                href={selectedCert.downloadUrl}
                download
                className="inline-flex items-center min-h-[40px] px-4 rounded-full bg-white text-[#030a1c] text-xs font-bold hover:bg-[#E5FFF5] transition-colors"
              >
                Unduh Sertifikat
              </a>
            </div>
          </div>
        </div>
      )}

      {selectedLogo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedLogo.title}
          className="fixed inset-0 z-[100] bg-black/80 flex items-center justify-center p-4"
          onClick={() => setSelectedLogo(null)}
        >
          <div
            className="relative max-w-md w-full rounded-3xl bg-[#050d22] border border-white/15 p-7 text-white text-center"
            onClick={e => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedLogo(null)}
              aria-label="Tutup pratinjau logo"
              className="absolute top-4 right-4 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center"
            >
              <CloseIcon />
            </button>
            <div className="mx-auto w-52 h-52 rounded-full bg-white p-4 flex items-center justify-center">
              <img src={selectedLogo.image} alt={selectedLogo.title} className="w-full h-full object-contain rounded-full" />
            </div>
            <h3 className="mt-6 font-display font-bold text-2xl">{selectedLogo.title}</h3>
            <p className="mt-1 text-sm text-[#73D9C2]">
              {selectedLogo.organization} · {selectedLogo.year}
            </p>
          </div>
        </div>
      )}

      <MusicPlayer />
    </div>
  );
}
