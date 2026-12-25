import { useEffect, useRef, useState } from 'react';
import GooeyNav from './components/GooeyNav';
import SpecularButton from './components/SpecularButton';
import HalftoneReveal from './components/HalftoneReveal';
import FlexCarousel from './components/FlexCarousel';
import GlowCursor from './components/GlowCursor';
import IntroOpening from './components/IntroOpening';
import ProjectModal from './components/ProjectModal';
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

const ACCENT_LIGHT = { start: '#1d4ed8', end: '#38bdf8', glow: 'rgba(29,78,216,0.34)', text: '#1d4ed8' };
const ACCENT_DARK = { start: '#7ab8ff', end: '#d3ecff', glow: 'rgba(122,184,255,0.45)', text: '#93c5fd' };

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

function Reveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      entries => {
        if (entries.some(e => e.isIntersecting)) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: '0px 0px -80px 0px', threshold: 0.04 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out will-change-transform ${
        shown ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      } ${className}`}
    >
      {children}
    </div>
  );
}

function SectionHead({ eyebrow, title, sub, tone = 'light', align = 'left' }) {
  const isDark = tone === 'dark';
  return (
    <div className={align === 'center' ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl'}>
      <div
        className={`inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] ${
          isDark ? 'text-sky-300/80' : 'text-blue-700/80'
        }`}
      >
        <span
          className={`w-1.5 h-1.5 rounded-full ${isDark ? 'bg-sky-400' : 'bg-blue-600'}`}
        />
        {eyebrow}
      </div>
      <h2
        className={`mt-3 font-display font-bold tracking-tight text-3xl sm:text-4xl md:text-5xl leading-[1.08] ${
          isDark ? 'text-white' : 'text-[#111318]'
        }`}
      >
        {title}
      </h2>
      {sub && (
        <p
          className={`mt-3 text-sm sm:text-base leading-relaxed ${
            isDark ? 'text-white/60' : 'text-black/60'
          }`}
        >
          {sub}
        </p>
      )}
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
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setInView(true);
      setValue(skill.level);
      return;
    }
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
  }, [skill.level]);

  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const duration = 900;
    const start = performance.now() + index * 60;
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
    <div
      ref={ref}
      className="group relative rounded-2xl bg-white border border-black/[0.08] p-5 sm:p-6 shadow-[0_8px_30px_rgba(12,18,34,0.04)] hover:shadow-[0_18px_40px_rgba(29,78,216,0.10)] hover:border-blue-600/25 transition-all duration-300"
    >
      <div className="flex items-center justify-between gap-4">
        <div className="relative w-20 h-20 flex items-center justify-center shrink-0">
          <svg className="w-20 h-20 -rotate-90" viewBox="0 0 80 80" aria-hidden="true">
            <defs>
              <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor={ACCENT_LIGHT.start} />
                <stop offset="100%" stopColor={ACCENT_LIGHT.end} />
              </linearGradient>
            </defs>
            <circle
              cx="40"
              cy="40"
              r={radius}
              fill="none"
              stroke="rgba(17,19,24,0.08)"
              strokeWidth="5"
            />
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
              style={{ transition: 'stroke-dashoffset 1s cubic-bezier(0.22,1,0.36,1)' }}
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-9 h-9 rounded-xl bg-[#f4f6fa] flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <Logo className="w-5 h-5" />
            </div>
          </div>
        </div>

        <div className="flex-1 min-w-0 text-right">
          <span className="font-mono text-2xl sm:text-3xl font-semibold tracking-tight text-[#111318]">
            {value}%
          </span>
          <p className="mt-1 text-xs font-mono uppercase tracking-[0.14em] text-black/45">
            Proficiency
          </p>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-black/[0.06]">
        <h3 className="font-display font-bold text-base sm:text-lg text-[#111318]">
          {skill.name}
        </h3>
        <p className="text-xs sm:text-sm text-black/55 mt-0.5">{skill.note}</p>
      </div>
    </div>
  );
}

function ExperienceTimeline({ items }) {
  const [active, setActive] = useState(0);
  const current = items[active] || items[0];

  return (
    <div className="mt-10 sm:mt-14">
      <div className="relative flex items-center justify-between gap-2 sm:gap-4 overflow-x-auto pb-4">
        <div
          className="hidden sm:block absolute left-8 right-8 top-6 h-px bg-white/10"
          aria-hidden="true"
        />
        {items.map((item, idx) => {
          const isActive = idx === active;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActive(idx)}
              className="relative z-10 flex flex-col items-center text-center min-w-[110px] sm:min-w-0 sm:flex-1 group focus:outline-none"
            >
              <span
                className={`w-12 h-12 rounded-full flex items-center justify-center font-mono text-xs font-semibold transition-all duration-300 border ${
                  isActive
                    ? 'bg-gradient-to-br from-blue-600 to-sky-400 text-white border-sky-300/60 shadow-[0_0_24px_rgba(56,189,248,0.45)] scale-105'
                    : 'bg-[#0e0d12] text-white/60 border-white/15 group-hover:border-sky-400/50 group-hover:text-white'
                }`}
              >
                {item.period.slice(0, 4)}
              </span>
              <span
                className={`mt-3 text-xs font-medium transition-colors ${
                  isActive ? 'text-sky-300' : 'text-white/50 group-hover:text-white/80'
                }`}
              >
                {item.organization}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-6 rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-md p-6 sm:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
          <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-white/10 pb-5 lg:pb-0 lg:pr-8">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-sky-300/80">
              Periode
            </span>
            <p className="mt-2 font-display text-2xl sm:text-3xl font-bold text-white">
              {current.period}
            </p>
            <p className="mt-2 font-mono text-xs text-white/45 uppercase tracking-wider">
              {current.type}
            </p>
          </div>

          <div className="lg:col-span-8">
            <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
              {current.role}
            </h3>
            <p className="mt-1 text-sm font-medium text-sky-300">
              {current.organization}
            </p>
            <p className="mt-4 text-sm sm:text-base text-white/70 leading-relaxed">
              {current.description}
            </p>

            {current.highlights && current.highlights.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-2">
                {current.highlights.map(tag => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full text-xs font-mono bg-white/[0.06] border border-white/10 text-white/80"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}

            <div className="mt-8 pt-5 border-t border-white/10 flex items-center justify-between">
              <span className="font-mono text-xs text-white/45">
                {active + 1} / {items.length}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActive(prev => (prev - 1 + items.length) % items.length)}
                  aria-label="Pengalaman sebelumnya"
                  className="w-9 h-9 rounded-full border border-white/15 bg-white/[0.04] text-white/80 hover:bg-white/10 hover:text-white transition-colors flex items-center justify-center"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M15 18l-6-6 6-6" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={() => setActive(prev => (prev + 1) % items.length)}
                  aria-label="Pengalaman berikutnya"
                  className="w-9 h-9 rounded-full border border-white/15 bg-white/[0.04] text-white/80 hover:bg-white/10 hover:text-white transition-colors flex items-center justify-center"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M9 18l6-6-6-6" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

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
    <div ref={containerRef} className="w-full overflow-hidden select-none">
      <div
        ref={textRef}
        className="font-display font-bold tracking-tighter leading-[0.85] whitespace-nowrap text-white/[0.08] text-center"
      >
        {text}
      </div>
    </div>
  );
}

export default function App() {
  const [introFinished, setIntroFinished] = useState(false);
  const [activeNav, setActiveNav] = useState('about');
  const [cursorTheme, setCursorTheme] = useState('light');
  const [menuOpen, setMenuOpen] = useState(false);
  const [workTab, setWorkTab] = useState('projects');
  const [galleryTab, setGalleryTab] = useState('sosial');
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedCert, setSelectedCert] = useState(null);
  const [selectedLogo, setSelectedLogo] = useState(null);
  const [photoLocked, setPhotoLocked] = useState(false);

  const heroSectionRef = useRef(null);

  const navItems = [
    { id: 'about', label: 'About' },
    { id: 'skill', label: 'Skills' },
    { id: 'work', label: 'Portofolio' },
    { id: 'gallery', label: 'Galeri' },
    { id: 'experience', label: 'Pengalaman' }
  ];

  // Scroll-driven hero transform + active section & cursor theme tracking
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
        root.style.setProperty('--sx', progress.toFixed(4));
        root.style.setProperty('--cs', (1 + progress * 0.14).toFixed(4));
        root.style.setProperty('--cty', `${(-progress * 18).toFixed(2)}px`);
        root.style.setProperty('--bgo', Math.max(0, 1 - progress * 1.35).toFixed(4));
        setPhotoLocked(progress > 0.72);
      }

      const sections = ['hero', 'about', 'skill', 'work', 'gallery', 'experience', 'contact'];
      const mid = window.innerHeight * 0.45;
      let currentId = 'hero';
      for (const id of sections) {
        const el = document.getElementById(id);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.top <= mid && r.bottom >= mid) {
          currentId = id;
          break;
        }
      }

      if (currentId !== 'hero' && currentId !== 'contact') {
        setActiveNav(currentId);
      }
      const darkSections = new Set(['about', 'experience', 'contact']);
      setCursorTheme(darkSections.has(currentId) ? 'dark' : 'light');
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

  // Escape key closes certificate or logo lightbox
  useEffect(() => {
    const onKeyDown = e => {
      if (e.key === 'Escape') {
        setSelectedCert(null);
        setSelectedLogo(null);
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

  return (
    <div className="min-h-screen bg-[#fafaf8] text-[#111318] selection:bg-blue-600 selection:text-white">
      <IntroOpening onFinish={() => setIntroFinished(true)} oncePerSession={false} />

      <GlowCursor
        color={cursorTheme === 'dark' ? ACCENT_DARK.start : ACCENT_LIGHT.start}
        theme={cursorTheme}
        intensity={1.3}
        trailWidth={3}
        linger={1.4}
        glow={1.2}
        clickBurst
        enabled={introFinished}
        style={{ position: 'fixed', inset: 0, zIndex: 9990, pointerEvents: 'none' }}
      />

      {/* Floating Bubble Navbar */}
      <header className="fixed top-4 sm:top-6 left-0 right-0 z-50 px-4 sm:px-8 pointer-events-none">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
          <a
            href="#hero"
            className="pointer-events-auto inline-flex items-center gap-2.5 px-3.5 py-2 rounded-full bg-[#0e0d12]/80 border border-white/10 backdrop-blur-xl shadow-lg shadow-black/25 text-white hover:border-sky-400/40 transition-colors"
          >
            <span className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-600 to-sky-400 flex items-center justify-center font-display font-bold text-xs text-white">
              K
            </span>
            <span className="font-display font-semibold text-xs sm:text-sm tracking-tight">
              Kayla Atarani
            </span>
          </a>

          <div className="hidden md:block pointer-events-auto">
            <GooeyNav items={navItems} activeId={activeNav} />
          </div>

          <div className="flex items-center gap-2 pointer-events-auto">
            <SpecularButton href="#contact" className="hidden sm:inline-flex">
              Hubungi Saya
            </SpecularButton>
            <button
              type="button"
              onClick={() => setMenuOpen(v => !v)}
              aria-label={menuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
              className="md:hidden w-10 h-10 rounded-full bg-[#0e0d12]/85 border border-white/15 backdrop-blur-xl text-white flex items-center justify-center shadow-lg"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                {menuOpen ? <path d="M18 6L6 18M6 6l12 12" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="md:hidden mt-3 max-w-xs ml-auto pointer-events-auto rounded-2xl bg-[#0e0d12]/95 border border-white/15 backdrop-blur-xl p-3 shadow-2xl">
            <nav className="flex flex-col gap-1">
              {navItems.map(item => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMenuOpen(false)}
                  className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    activeNav === item.id
                      ? 'bg-white text-[#111318]'
                      : 'text-white/75 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="mt-1 px-4 py-2.5 rounded-xl text-sm font-medium bg-gradient-to-r from-blue-600 to-sky-500 text-white text-center"
              >
                Hubungi Saya
              </a>
            </nav>
          </div>
        )}
      </header>

      <main>
        {/* 1. Sticky Scroll-Expand Hero */}
        <section
          id="hero"
          ref={heroSectionRef}
          className="relative h-[200vh] bg-[#fafaf8]"
        >
          <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                opacity: 'var(--bgo, 1)',
                background:
                  'radial-gradient(circle at 50% 42%, rgba(56,189,248,0.16), rgba(29,78,216,0.06) 42%, transparent 72%)'
              }}
            />

            <div
              className="relative z-10 flex items-center justify-center will-change-transform"
              style={{
                transform: 'scale(var(--cs, 1)) translateY(var(--cty, 0px))',
                clipPath: 'inset(calc(100% * (1 - var(--intro-p, 1))) 0 0 0)'
              }}
            >
              <HalftoneReveal
                srcA="/images/kayla-cutout.png"
                srcB="/images/spiderman-miles-morales.png"
                aspect="1024 / 1178"
                ready={introFinished}
                disabled={photoLocked}
                className="h-[58vh] sm:h-[66vh] md:h-[82vh]"
              />
            </div>

            <div className="absolute inset-0 z-20 pointer-events-none flex items-center justify-center px-4">
              <h1 className="font-display font-bold uppercase tracking-tighter text-center mix-blend-difference text-white leading-[0.86] text-[13vw] sm:text-[11vw] md:text-[9.5vw] select-none">
                KAYLA
                <span className="block">ATARANI</span>
              </h1>
            </div>

            <div
              className="absolute bottom-6 left-4 sm:left-8 right-4 sm:right-8 z-20 flex flex-col sm:flex-row sm:items-end justify-between gap-3 pointer-events-none"
              style={{ opacity: 'var(--bgo, 1)' }}
            >
              <div className="max-w-sm">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-blue-700/85">
                  D4 TRPL · Politeknik Negeri Lampung
                </p>
                <p className="mt-1 text-xs sm:text-sm text-black/65">
                  Desain UI/UX, Desain Grafis, Mobile Flutter, dan IoT.
                </p>
              </div>
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-black/50">
                <span>Scroll untuk jelajahi</span>
                <span className="inline-block w-5 h-px bg-black/35" />
              </div>
            </div>
          </div>
        </section>

        {/* 2. About Section (Dark Editorial) */}
        <section
          id="about"
          className="relative bg-[#050507] text-white py-24 sm:py-32 px-4 sm:px-8 border-t border-white/10"
        >
          <div className="max-w-7xl mx-auto">
            <Reveal>
              <SectionHead
                eyebrow="01 · Tentang Saya"
                title="Kayla Alia Atarani"
                sub="Mahasiswa D4 Teknologi Rekayasa Perangkat Lunak, Politeknik Negeri Lampung"
                tone="dark"
              />
            </Reveal>

            <div className="mt-12 sm:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              <Reveal delay={80} className="lg:col-span-7">
                <p className="text-lg sm:text-xl md:text-2xl font-display font-medium text-white/90 leading-relaxed">
                  Saya mendalami perancangan antarmuka aplikasi, desain grafis publikasi, serta pengembangan aplikasi mobile berbasis Flutter yang terintegrasi dengan sistem IoT.
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {['Desain Grafis & UI/UX', 'Mobile Flutter', 'IoT ESP32', 'Branding Media HMJ TI'].map(
                    tag => (
                      <span
                        key={tag}
                        className="px-3.5 py-1.5 rounded-full text-xs font-mono bg-white/[0.06] border border-white/10 text-sky-200/90"
                      >
                        {tag}
                      </span>
                    )
                  )}
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href="#work"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white text-[#050507] font-medium text-sm hover:bg-sky-100 transition-colors"
                  >
                    Lihat Karya & Sertifikat
                  </a>
                  <a
                    href={personalInfo.cvPath}
                    download
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/20 text-white font-medium text-sm hover:border-sky-400/60 hover:bg-white/[0.05] transition-colors"
                  >
                    Unduh CV
                  </a>
                  <a
                    href={personalInfo.instagram.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-3 rounded-full text-sm font-mono text-sky-300 hover:text-white transition-colors"
                  >
                    {personalInfo.instagram.handle}
                  </a>
                </div>

                <div className="mt-10 grid grid-cols-3 gap-4 sm:gap-6 pt-8 border-t border-white/10">
                  <div>
                    <div className="font-display text-2xl sm:text-4xl font-bold text-white">
                      2+
                    </div>
                    <div className="mt-1 text-xs text-white/55">
                      Projek Rekayasa Mobile & IoT
                    </div>
                  </div>
                  <div>
                    <div className="font-display text-2xl sm:text-4xl font-bold text-white">
                      7+
                    </div>
                    <div className="mt-1 text-xs text-white/55">
                      Sertifikat Lomba & Pelatihan
                    </div>
                  </div>
                  <div>
                    <div className="font-display text-2xl sm:text-4xl font-bold text-white">
                      2024
                    </div>
                    <div className="mt-1 text-xs text-white/55">
                      D4 TRPL Polinela
                    </div>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={160} className="lg:col-span-5">
                <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
                  <dl className="divide-y divide-white/10 text-sm">
                    <div className="py-3.5 flex justify-between gap-4">
                      <dt className="font-mono text-xs uppercase tracking-wider text-white/45">
                        Nama Lengkap
                      </dt>
                      <dd className="text-right text-white font-medium">
                        {personalInfo.name}
                      </dd>
                    </div>
                    <div className="py-3.5 flex justify-between gap-4">
                      <dt className="font-mono text-xs uppercase tracking-wider text-white/45">
                        Institusi
                      </dt>
                      <dd className="text-right text-white/85">
                        Politeknik Negeri Lampung
                      </dd>
                    </div>
                    <div className="py-3.5 flex justify-between gap-4">
                      <dt className="font-mono text-xs uppercase tracking-wider text-white/45">
                        Program Studi
                      </dt>
                      <dd className="text-right text-white/85">
                        D4 Teknologi Rekayasa Perangkat Lunak
                      </dd>
                    </div>
                    <div className="py-3.5 flex justify-between gap-4">
                      <dt className="font-mono text-xs uppercase tracking-wider text-white/45">
                        Fokus Utama
                      </dt>
                      <dd className="text-right text-sky-300">
                        UI/UX, Desain Grafis, Flutter & IoT
                      </dd>
                    </div>
                    <div className="py-3.5 flex justify-between gap-4">
                      <dt className="font-mono text-xs uppercase tracking-wider text-white/45">
                        Email
                      </dt>
                      <dd className="text-right text-white/85 truncate">
                        {personalInfo.email}
                      </dd>
                    </div>
                  </dl>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* 3. Skills Section (Light) */}
        <section
          id="skill"
          className="relative bg-gradient-to-b from-white to-[#f6f6f4] py-24 sm:py-32 px-4 sm:px-8"
        >
          <div className="max-w-7xl mx-auto">
            <Reveal>
              <SectionHead
                eyebrow="02 · Keahlian"
                title="Tools & Teknologi"
                sub="Perangkat lunak dan teknologi yang saya gunakan dalam perancangan antarmuka, desain grafis, mobile, serta sistem IoT."
                tone="light"
              />
            </Reveal>

            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {SKILLS.map((skill, index) => (
                <Reveal key={skill.name} delay={index * 45}>
                  <SkillCard skill={skill} index={index} />
                </Reveal>
              ))}
            </div>

            <div className="mt-14 overflow-hidden border-y border-black/[0.08] py-4">
              <div className="flex items-center gap-10 w-max animate-[marquee_28s_linear_infinite]">
                {[...MARQUEE_TOOLS, ...MARQUEE_TOOLS].map((tool, i) => {
                  const ToolIcon = tool.Logo;
                  return (
                    <div
                      key={`${tool.name}-${i}`}
                      className="flex items-center gap-2.5 text-sm font-medium text-black/65 whitespace-nowrap"
                    >
                      <ToolIcon className="w-5 h-5" />
                      <span>{tool.name}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 4. Work Section: Projects, Certificates & Achievements (Light Stone) */}
        <section
          id="work"
          className="relative bg-gradient-to-b from-[#f6f6f4] to-[#e7e7e4] py-24 sm:py-32 px-4 sm:px-8"
        >
          <div className="max-w-7xl mx-auto">
            <Reveal>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <SectionHead
                  eyebrow="03 · Portofolio"
                  title="Projek, Sertifikat & Prestasi"
                  sub="Rekam jejak pengembangan aplikasi, sertifikasi resmi, dan capaian kompetisi."
                  tone="light"
                />

                <div className="inline-flex p-1 rounded-full bg-white border border-black/[0.08] shadow-sm self-start">
                  {[
                    { id: 'projects', label: 'Projek' },
                    { id: 'certificates', label: 'Sertifikat' },
                    { id: 'achievements', label: 'Pencapaian' }
                  ].map(tab => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setWorkTab(tab.id)}
                      className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-medium transition-all ${
                        workTab === tab.id
                          ? 'bg-[#111318] text-white shadow'
                          : 'text-black/60 hover:text-black'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>
            </Reveal>

            {workTab === 'projects' && (
              <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                {projects.map((proj, idx) => (
                  <Reveal key={proj.id} delay={idx * 80}>
                    <article className="group rounded-3xl bg-white border border-black/[0.08] overflow-hidden shadow-[0_12px_36px_rgba(12,18,34,0.05)] hover:shadow-[0_24px_50px_rgba(29,78,216,0.12)] transition-all duration-300 flex flex-col h-full">
                      <div className="relative aspect-[16/10] overflow-hidden bg-[#0e1526]">
                        <img
                          src={proj.thumbnail}
                          alt={proj.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          loading="lazy"
                        />
                        <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                          <span className="px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-wider bg-black/65 text-white backdrop-blur-md">
                            {proj.category}
                          </span>
                          <span className="px-3 py-1 rounded-full text-[11px] font-mono bg-white/90 text-[#111318]">
                            {proj.year}
                          </span>
                        </div>
                      </div>

                      <div className="p-6 sm:p-8 flex-1 flex flex-col">
                        <p className="font-mono text-xs text-blue-700 font-medium">
                          {proj.award}
                        </p>
                        <h3 className="mt-2 font-display font-bold text-xl sm:text-2xl text-[#111318]">
                          {proj.title}
                        </h3>
                        <p className="mt-2 text-sm text-black/65 leading-relaxed flex-1">
                          {proj.summary}
                        </p>

                        <div className="mt-5 flex flex-wrap gap-1.5">
                          {(proj.tools || proj.tags || []).map(tech => (
                            <span
                              key={tech}
                              className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-[#f2f4f8] text-black/75"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div className="mt-6 pt-5 border-t border-black/[0.08] flex items-center justify-between gap-4">
                          <span className="text-xs text-black/55 truncate">
                            Peran: <strong className="text-[#111318]">{proj.role}</strong>
                          </span>
                          <button
                            type="button"
                            onClick={() => setSelectedProject(proj)}
                            className="shrink-0 px-4 py-2 rounded-full bg-[#111318] text-white text-xs font-medium hover:bg-blue-700 transition-colors"
                          >
                            Lihat Detail
                          </button>
                        </div>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            )}

            {workTab === 'certificates' && (
              <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
                {certificates.map((cert, idx) => (
                  <Reveal key={cert.id} delay={idx * 45}>
                    <button
                      type="button"
                      onClick={() => setSelectedCert(cert)}
                      className="text-left group rounded-2xl bg-white border border-black/[0.08] overflow-hidden shadow-sm hover:shadow-xl hover:border-blue-600/30 transition-all duration-300 flex flex-col h-full w-full"
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#f2f4f8]">
                        <img
                          src={cert.thumbnail}
                          alt={cert.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          loading="lazy"
                        />
                        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-mono bg-[#111318]/85 text-white">
                          {cert.badge}
                        </span>
                      </div>
                      <div className="p-5 flex-1 flex flex-col">
                        <span className="font-mono text-[11px] text-blue-700">
                          {cert.event}
                        </span>
                        <h3 className="mt-1.5 font-display font-bold text-base text-[#111318] line-clamp-2">
                          {cert.title}
                        </h3>
                        <p className="mt-auto pt-3 text-xs font-mono text-black/45">
                          {cert.date}
                        </p>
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
                    <Reveal key={ach.id} delay={idx * 70}>
                      <div className="rounded-3xl bg-white border border-black/[0.08] p-6 sm:p-7 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full">
                        <div className="flex items-center justify-between">
                          <span className="font-display text-3xl font-bold text-blue-700">
                            {ach.rank}
                          </span>
                          <span className="px-3 py-1 rounded-full text-xs font-mono bg-blue-50 text-blue-700 border border-blue-200/70">
                            {ach.rankBadge}
                          </span>
                        </div>

                        <h3 className="mt-5 font-display font-bold text-lg text-[#111318]">
                          {ach.title}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-black/65">
                          {ach.event}
                        </p>
                        <p className="mt-2 text-xs text-black/50">
                          {ach.organizer} · {ach.scope}
                        </p>

                        <div className="mt-auto pt-6 flex items-center justify-between border-t border-black/[0.06]">
                          <span className="font-mono text-xs text-black/45">
                            {ach.project} ({ach.year})
                          </span>
                          {linkedCert && (
                            <button
                              type="button"
                              onClick={() => setSelectedCert(linkedCert)}
                              className="text-xs font-medium text-blue-700 hover:underline"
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

        {/* 5. Gallery Section (White + FlexCarousel) */}
        <section id="gallery" className="relative bg-white py-24 sm:py-32 px-4 sm:px-8">
          <div className="max-w-7xl mx-auto">
            <Reveal>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <SectionHead
                  eyebrow="04 · Desain Grafis"
                  title="Galeri Karya Visual"
                  sub="Karya publikasi media sosial dan identitas logo."
                  tone="light"
                />

                <div className="inline-flex p-1 rounded-full bg-[#f4f5f7] border border-black/[0.08] self-start">
                  <button
                    type="button"
                    onClick={() => setGalleryTab('sosial')}
                    className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-medium transition-all ${
                      galleryTab === 'sosial'
                        ? 'bg-[#111318] text-white shadow'
                        : 'text-black/60 hover:text-black'
                    }`}
                  >
                    Sosial Media ({socialMediaPosts.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setGalleryTab('logo')}
                    className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-medium transition-all ${
                      galleryTab === 'logo'
                        ? 'bg-[#111318] text-white shadow'
                        : 'text-black/60 hover:text-black'
                    }`}
                  >
                    Logo ({logos.length})
                  </button>
                </div>
              </div>
            </Reveal>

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
              <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {logos.map((logo, idx) => (
                  <Reveal key={logo.id} delay={idx * 60}>
                    <button
                      type="button"
                      onClick={() => setSelectedLogo(logo)}
                      className="text-left group rounded-3xl bg-[#f8f9fb] border border-black/[0.08] p-6 hover:bg-white hover:shadow-xl hover:border-blue-600/25 transition-all duration-300 flex flex-col items-center w-full h-full"
                    >
                      <div className="w-40 h-40 rounded-full bg-white border border-black/[0.06] p-3 shadow-sm flex items-center justify-center overflow-hidden group-hover:scale-105 transition-transform duration-300">
                        <img
                          src={logo.image}
                          alt={logo.title}
                          className="w-full h-full object-contain rounded-full"
                          loading="lazy"
                        />
                      </div>
                      <div className="mt-5 text-center">
                        <span className="font-mono text-[11px] uppercase tracking-wider text-blue-700">
                          {logo.badge}
                        </span>
                        <h3 className="mt-1 font-display font-bold text-base text-[#111318]">
                          {logo.title}
                        </h3>
                        <p className="mt-1 text-xs text-black/55 line-clamp-2">
                          {logo.summary}
                        </p>
                      </div>
                    </button>
                  </Reveal>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* 6. Experience Section (Dark) */}
        <section
          id="experience"
          className="relative bg-[#050507] text-white py-24 sm:py-32 px-4 sm:px-8 border-t border-white/10"
        >
          <div className="max-w-7xl mx-auto">
            <Reveal>
              <SectionHead
                eyebrow="05 · Perjalanan"
                title="Pengalaman & Organisasi"
                sub="Peran organisasi, kepanitiaan, dan kegiatan akademik."
                tone="dark"
              />
            </Reveal>

            <Reveal delay={100}>
              <ExperienceTimeline items={experiences} />
            </Reveal>
          </div>
        </section>
      </main>

      {/* 7. Footer & Contact Section (Dark + FitText) */}
      <footer
        id="contact"
        className="relative bg-[#050507] text-white pt-20 pb-8 px-4 sm:px-8 border-t border-white/10 overflow-hidden"
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-16 border-b border-white/10">
            <div className="lg:col-span-6">
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-sky-300/80">
                06 · Kontak
              </span>
              <h2 className="mt-3 font-display font-bold text-3xl sm:text-4xl md:text-5xl tracking-tight text-white">
                Mari Terhubung & Berkolaborasi
              </h2>
              <p className="mt-3 text-sm sm:text-base text-white/60 max-w-md">
                Terbuka untuk diskusi proyek UI/UX, desain grafis, pengembangan aplikasi Flutter, maupun kolaborasi IoT.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="px-5 py-3 rounded-full bg-white text-[#050507] text-sm font-medium hover:bg-sky-100 transition-colors"
                >
                  {personalInfo.email}
                </a>
                <a
                  href={personalInfo.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-5 py-3 rounded-full border border-white/20 text-white text-sm font-medium hover:border-sky-400/60 hover:bg-white/[0.05] transition-colors"
                >
                  WhatsApp
                </a>
                <a
                  href={personalInfo.cvPath}
                  download
                  className="px-5 py-3 rounded-full border border-sky-400/40 text-sky-300 text-sm font-medium hover:bg-sky-400/10 transition-colors"
                >
                  Unduh CV
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-3 gap-6 text-sm">
              <div>
                <h3 className="font-mono text-xs uppercase tracking-wider text-white/45">
                  Navigasi
                </h3>
                <ul className="mt-3 space-y-2 text-white/75">
                  {navItems.map(item => (
                    <li key={item.id}>
                      <a href={`#${item.id}`} className="hover:text-sky-300 transition-colors">
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-mono text-xs uppercase tracking-wider text-white/45">
                  Sosial
                </h3>
                <ul className="mt-3 space-y-2 text-white/75">
                  {personalInfo.socials.map(social => (
                    <li key={social.name}>
                      <a
                        href={social.url}
                        target="_blank"
                        rel="noreferrer"
                        className="hover:text-sky-300 transition-colors"
                      >
                        {social.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="col-span-2 sm:col-span-1">
                <h3 className="font-mono text-xs uppercase tracking-wider text-white/45">
                  Lokasi
                </h3>
                <p className="mt-3 text-white/75">
                  Bandar Lampung, Indonesia
                </p>
                <p className="mt-2 font-mono text-xs text-white/45">
                  {personalInfo.phone}
                </p>
              </div>
            </div>
          </div>

          <div className="pt-8 pb-4">
            <FitText text="KAYLA ATARANI" />
          </div>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-mono text-white/40">
            <span>© {new Date().getFullYear()} Kayla Alia Atarani</span>
            <span>D4 Teknologi Rekayasa Perangkat Lunak</span>
          </div>
        </div>
      </footer>

      {/* Project Detail Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          isOpen={Boolean(selectedProject)}
          onClose={() => setSelectedProject(null)}
        />
      )}

      {/* Certificate Lightbox Modal */}
      {selectedCert && (
        <div
          className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="relative max-w-3xl w-full rounded-3xl bg-[#0e0d12] border border-white/15 p-5 sm:p-7 text-white shadow-2xl"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="font-mono text-xs text-sky-300">
                  {selectedCert.event} · {selectedCert.date}
                </span>
                <h3 className="mt-1 font-display font-bold text-xl sm:text-2xl">
                  {selectedCert.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                aria-label="Tutup pratinjau sertifikat"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center shrink-0"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="mt-4 rounded-2xl overflow-hidden bg-black/40 border border-white/10 max-h-[60vh] flex items-center justify-center">
              <img
                src={selectedCert.thumbnail}
                alt={selectedCert.title}
                className="w-full h-full max-h-[60vh] object-contain"
              />
            </div>

            <p className="mt-4 text-sm text-white/75 leading-relaxed">
              {selectedCert.description}
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/10">
              <span className="font-mono text-xs text-white/50">
                No. Reg: {selectedCert.regNumber}
              </span>
              <a
                href={selectedCert.downloadUrl}
                download
                className="px-4 py-2 rounded-full bg-white text-[#050507] text-xs font-medium hover:bg-sky-100 transition-colors"
              >
                Unduh Sertifikat
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Logo Detail Lightbox Modal */}
      {selectedLogo && (
        <div
          className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setSelectedLogo(null)}
        >
          <div
            className="relative max-w-lg w-full rounded-3xl bg-[#0e0d12] border border-white/15 p-6 text-white shadow-2xl text-center"
            onClick={e => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedLogo(null)}
              aria-label="Tutup pratinjau logo"
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>

            <div className="mx-auto w-52 h-52 rounded-full bg-white p-4 flex items-center justify-center">
              <img
                src={selectedLogo.image}
                alt={selectedLogo.title}
                className="w-full h-full object-contain rounded-full"
              />
            </div>
            <span className="mt-5 inline-block font-mono text-xs text-sky-300 uppercase tracking-wider">
              {selectedLogo.badge} · {selectedLogo.year}
            </span>
            <h3 className="mt-1 font-display font-bold text-2xl">{selectedLogo.title}</h3>
            <p className="mt-2 text-sm text-white/75">{selectedLogo.summary}</p>
            <p className="mt-3 font-mono text-xs text-white/45">Tool: {selectedLogo.tool}</p>
          </div>
        </div>
      )}
    </div>
  );
}
