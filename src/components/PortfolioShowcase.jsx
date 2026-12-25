import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Award,
  Trophy,
  Code2,
  Eye,
  Download,
  X,
  Cpu,
  Palette,
  ArrowUpRight
} from 'lucide-react';
import { projects } from '../data/projects';
import { certificates, achievements } from '../data/certificates';
import DesignModal from './DesignModal';
import ProjectModal from './ProjectModal';
import GraphicDesignShowcase from './GraphicDesignShowcase';
import { playNavClickSound } from '../utils/sound';
import {
  FigmaLogo,
  FlutterLogo,
  DartLogo,
  Esp32Logo,
  ArduinoLogo,
  Html5Logo,
  Css3Logo,
  TailwindLogo,
  FirebaseLogo,
  WordPressLogo,
  GitLogo,
  GitHubLogo,
  CanvaLogo,
  VSCodeLogo
} from './TechLogos';

const toolLogoMap = {
  'Figma': FigmaLogo,
  'Flutter': FlutterLogo,
  'Dart': DartLogo,
  'ESP32': Esp32Logo,
  'Arduino': ArduinoLogo,
  'Canva': CanvaLogo,
  'HTML5': Html5Logo,
  'CSS3': Css3Logo,
  'Tailwind CSS': TailwindLogo,
  'Firebase': FirebaseLogo,
  'Git': GitLogo,
  'GitHub': GitHubLogo,
  'WordPress': WordPressLogo,
  'VS Code': VSCodeLogo,
};

const leftTechTools = [
  { name: 'Figma', role: 'UI/UX & Prototyping', Logo: FigmaLogo },
  { name: 'Canva', role: 'Desain Grafis', Logo: CanvaLogo },
  { name: 'Flutter', role: 'Aplikasi Mobile', Logo: FlutterLogo },
  { name: 'Dart', role: 'Bahasa Mobile', Logo: DartLogo },
  { name: 'ESP32', role: 'Mikrokontroler IoT', Logo: Esp32Logo },
  { name: 'Arduino', role: 'Firmware & Sensor', Logo: ArduinoLogo },
  { name: 'HTML5', role: 'Struktur Web', Logo: Html5Logo },
];

const rightTechTools = [
  { name: 'CSS3', role: 'Styling Web', Logo: Css3Logo },
  { name: 'Tailwind CSS', role: 'Framework CSS', Logo: TailwindLogo },
  { name: 'WordPress', role: 'Platform CMS', Logo: WordPressLogo },
  { name: 'Firebase', role: 'Realtime Database', Logo: FirebaseLogo },
  { name: 'Git', role: 'Version Control', Logo: GitLogo },
  { name: 'GitHub', role: 'Repositori Kode', Logo: GitHubLogo },
  { name: 'VS Code', role: 'Code Editor', Logo: VSCodeLogo },
];

const tabsConfig = [
  { id: 'Projects', label: 'Projects', icon: Code2 },
  { id: 'Designs', label: 'Graphic Design', icon: Palette },
  { id: 'Certificates', label: 'Certificates', icon: Award },
  { id: 'Achievements', label: 'Achievements', icon: Trophy },
  { id: 'Tech Stack', label: 'Tech Stack', icon: Cpu },
];

const certCategories = [
  'Semua',
  'Prestasi & Lomba',
  'Pelatihan & Bootcamp',
  'Kepanitiaan & Organisasi'
];

// Interactive 3D Parallax Project Showcase Card
function ProjectCard3D({ proj, idx, onSelect }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0, active: false, mx: 50, my: 50 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    setTilt({
      x: -y * 7,
      y: x * 7,
      active: true,
      mx: ((e.clientX - rect.left) / rect.width) * 100,
      my: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  const handleMouseLeave = () => {
    setTilt((prev) => ({ ...prev, x: 0, y: 0, active: false }));
  };

  return (
    <div style={{ perspective: 1100 }}>
      <motion.div
        role="button"
        tabIndex={0}
        aria-label={`Buka detail projek ${proj.title}`}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={() => onSelect(proj)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelect(proj);
          }
        }}
        animate={{
          rotateX: tilt.x,
          rotateY: tilt.y,
          y: tilt.active ? -6 : 0,
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 24 }}
        style={{ transformStyle: 'preserve-3d' }}
        className="group relative rounded-[16px] overflow-hidden flex flex-col justify-between cursor-pointer select-none bg-[#0B2352]/85 border border-[#174EA6]/60 hover:border-[#16A6B6] shadow-[0_22px_55px_rgba(3,12,32,0.4)] transition-colors duration-200"
      >
        {/* Dynamic Cursor Spotlight Glare */}
        <div
          className="absolute inset-0 pointer-events-none z-30 transition-opacity duration-200"
          style={{
            opacity: tilt.active ? 1 : 0,
            background: `radial-gradient(320px circle at ${tilt.mx}% ${tilt.my}%, rgba(115, 217, 194, 0.18), transparent 70%)`,
          }}
        />

        {/* Top Animated Accent Beam */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#73D9C2] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20" />

        <div>
          {/* 3D Floating Preview Stage */}
          <div
            className="relative h-60 sm:h-64 w-full bg-[#05132E] overflow-hidden flex items-center justify-center border-b border-[#73D9C2]/15 p-5"
            style={{ transform: 'translateZ(22px)' }}
          >
            <img
              src={proj.thumbnail}
              alt={proj.title}
              className="w-full h-full object-contain transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.05]"
            />

            <div className="absolute inset-0 bg-[#05132E]/65 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
              <span className="px-4 py-2 rounded-[8px] bg-[#16A6B6] text-[#05132E] text-xs font-heading font-semibold flex items-center gap-2">
                <Eye size={14} aria-hidden="true" />
                <span>Lihat Detail</span>
              </span>
            </div>
          </div>

          <div className="p-6 space-y-3.5 relative z-10" style={{ transform: 'translateZ(14px)' }}>
            <div className="flex items-center justify-between font-mono text-[11px]">
              <span className="uppercase tracking-[0.16em] text-[#73D9C2]">
                {proj.category}
              </span>
              <span className="text-[#8EB2D9] tabular-nums">
                {String(idx + 1).padStart(2, '0')} &middot; {proj.year}
              </span>
            </div>

            {proj.award && (
              <p className="text-xs font-heading font-semibold text-[#73D9C2]">
                {proj.id === 'fertiflow' ? 'Juara 3 AITEC Nasional' : 'Juara 1 UI/UX Point Project 3.0'}
              </p>
            )}

            <h3 className="text-xl sm:text-2xl font-bold text-[#E5FFF5] group-hover:text-[#73D9C2] transition-colors font-heading leading-snug">
              {proj.id === 'fertiflow' ? 'FertiFlow: Smart Irrigation System' : 'SangSmart: Agriculture Platform'}
            </h3>

            <p className="text-[#B8D4F0] text-xs sm:text-sm leading-relaxed font-sans line-clamp-2">
              {proj.id === 'fertiflow'
                ? 'Sistem otomasi irigasi dan telemetri kelembapan tanah berbasis IoT ESP32 & Flutter.'
                : 'Aplikasi mobile pertanian pisang dengan fitur edukasi budidaya, monitoring lahan, dan konsultasi.'}
            </p>

            <div className="pt-1 flex items-center gap-2 flex-wrap">
              {proj.tools?.map((toolName) => {
                const IconComponent = toolLogoMap[toolName];
                return (
                  <span
                    key={toolName}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[6px] bg-[#071A3D] border border-[#174EA6]/50 text-[11px] font-mono text-[#B8D4F0]"
                  >
                    {IconComponent && <IconComponent className="w-3.5 h-3.5 object-contain" />}
                    <span>{toolName}</span>
                  </span>
                );
              })}
            </div>
          </div>
        </div>

        <div className="px-6 py-4 border-t border-[#73D9C2]/15 flex items-center justify-between text-xs relative z-10" style={{ transform: 'translateZ(10px)' }}>
          <span className="text-[#8EB2D9] font-mono">
            Peran: <strong className="text-[#E5FFF5] font-medium">{proj.role}</strong>
          </span>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelect(proj);
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[8px] bg-[#071A3D] border border-[#174EA6]/60 group-hover:border-[#16A6B6] text-[#E5FFF5] group-hover:text-[#73D9C2] font-heading font-semibold transition-colors"
          >
            <span>Detail Lengkap</span>
            <ArrowUpRight size={13} aria-hidden="true" />
          </button>
        </div>
      </motion.div>
    </div>
  );
}

// Interactive 3D Holographic Certificate Card
function CertificateCard3D({ cert, onSelect }) {
  const cardRef = useRef(null);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });
  const isTopAward = cert.badge.includes('Juara 1') || cert.badge.includes('Juara 3');

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((centerY - y) / centerY) * 10;
    const rotateY = ((x - centerX) / centerX) * 10;

    setRotate({ x: rotateX, y: rotateY });
    setGlare({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
      opacity: 0.3,
    });
  };

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
    setGlare((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div style={{ perspective: 1000 }}>
      <motion.div
        ref={cardRef}
        role="button"
        tabIndex={0}
        aria-label={`Lihat sertifikat ${cert.title}`}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={() => onSelect(cert)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelect(cert);
          }
        }}
        animate={{
          rotateX: rotate.x,
          rotateY: rotate.y,
        }}
        transition={{ type: 'spring', stiffness: 350, damping: 25 }}
        style={{ transformStyle: 'preserve-3d' }}
        className={`group relative rounded-[12px] overflow-hidden flex flex-col justify-between cursor-pointer transition-colors duration-200 select-none bg-[#0B2352]/85 ${
          isTopAward
            ? 'border border-[#16A6B6]/70 hover:border-[#73D9C2]'
            : 'border border-[#174EA6]/50 hover:border-[#16A6B6]'
        }`}
      >
        {/* Dynamic Holographic Glare */}
        <div
          className="absolute inset-0 pointer-events-none z-30 transition-opacity duration-300"
          style={{
            opacity: glare.opacity,
            background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(115, 217, 194, 0.32) 0%, rgba(22, 166, 182, 0.14) 32%, transparent 70%)`,
          }}
        />

        {/* Certificate Visual Frame */}
        <div
          className="relative h-52 sm:h-56 w-full bg-[#05132E] overflow-hidden flex items-center justify-center p-3.5 border-b border-[#73D9C2]/15"
          style={{ transform: 'translateZ(20px)' }}
        >
          <img
            src={cert.thumbnail}
            alt={cert.title}
            className="max-h-full max-w-full object-contain rounded-md group-hover:scale-[1.04] transition-transform duration-300"
            loading="lazy"
          />

          <div className="absolute inset-0 bg-[#05132E]/65 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
            <span className="px-4 py-1.5 rounded-[8px] bg-[#16A6B6] text-[#05132E] text-xs font-heading font-semibold flex items-center gap-1.5">
              <Eye size={14} aria-hidden="true" />
              <span>Lihat Dokumen</span>
            </span>
          </div>

          <div
            className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none"
            style={{ transform: 'translateZ(30px)' }}
          >
            <span
              className={`px-2.5 py-1 rounded-md text-[10px] font-mono uppercase tracking-wider border ${
                isTopAward
                  ? 'bg-[#071A3D]/95 text-[#73D9C2] border-[#16A6B6]/60'
                  : 'bg-[#071A3D]/90 text-[#B8D4F0] border-[#174EA6]/60'
              }`}
            >
              {cert.badge}
            </span>
            <span className="px-2 py-0.5 rounded text-[10px] font-mono text-[#B8D4F0] bg-[#071A3D]/90 border border-[#174EA6]/50 tabular-nums">
              {cert.year}
            </span>
          </div>
        </div>

        {/* Minimal Info (Title + Organizer only) */}
        <div className="p-5 space-y-1.5" style={{ transform: 'translateZ(15px)' }}>
          <h4 className="text-base font-bold text-[#E5FFF5] group-hover:text-[#73D9C2] transition-colors line-clamp-1 leading-snug font-heading">
            {cert.title}
          </h4>
          <p className="text-xs text-[#8EB2D9] line-clamp-1 font-sans">
            {cert.event || cert.organizer}
          </p>
        </div>

        {/* Card Footer */}
        <div
          className="px-5 py-3.5 border-t border-[#73D9C2]/10 flex items-center justify-between text-xs"
          style={{ transform: 'translateZ(10px)' }}
        >
          <span className="text-[11px] text-[#8EB2D9] font-mono">
            {cert.level}
          </span>
          <span className="text-[#73D9C2] font-semibold flex items-center gap-1 shrink-0 font-heading">
            <span>Perbesar</span>
            <ArrowUpRight size={13} aria-hidden="true" />
          </span>
        </div>
      </motion.div>
    </div>
  );
}

export default function PortfolioShowcase() {
  const [activeTab, setActiveTab] = useState('Projects');
  const [modalProject, setModalProject] = useState(null);
  const [selectedCert, setSelectedCert] = useState(null);
  const [selectedDesign, setSelectedDesign] = useState(null);
  const [activeCertCategory, setActiveCertCategory] = useState('Semua');

  const handleTabChange = (tabId) => {
    playNavClickSound();
    setActiveTab(tabId);
  };

  useEffect(() => {
    if (!selectedCert) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedCert]);

  const filteredCerts = certificates.filter(
    (c) => activeCertCategory === 'Semua' || c.category === activeCertCategory
  );

  return (
    <section id="portfolio" className="py-24 px-5 sm:px-8 relative">
      <div className="max-w-[1260px] mx-auto">
        
        {/* Clean Section Header (No robotic numbers) */}
        <div className="mb-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2">
            <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.04em] leading-[1.05] text-[#E5FFF5] font-heading">
              Karya &amp; <span className="text-[#73D9C2]">Prestasi</span>
            </h2>
            <p className="text-[#8EB2D9] text-sm max-w-lg font-sans">
              Projek aplikasi, desain grafis, sertifikat, dan teknologi yang saya gunakan.
            </p>
          </div>

          {/* Segmented Tab Bar */}
          <div
            role="tablist"
            aria-label="Kategori Portofolio"
            className="inline-flex p-1 rounded-[10px] bg-[#0B2352]/90 border border-[#174EA6]/60 flex-wrap gap-1 self-start lg:self-auto"
          >
            {tabsConfig.map((tab) => {
              const isActive = activeTab === tab.id;
              const TabIcon = tab.icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleTabChange(tab.id)}
                  className={`relative flex items-center gap-2 px-3.5 sm:px-4 py-2.5 rounded-[7px] text-xs font-medium font-heading transition-colors duration-150 ${
                    isActive ? 'text-[#05132E] font-semibold' : 'text-[#8EB2D9] hover:text-[#E5FFF5]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="portfolio-tab-pill"
                      className="absolute inset-0 bg-[#16A6B6] rounded-[7px]"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <TabIcon size={14} className="relative z-10" aria-hidden="true" />
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Content Display */}
        <div className="relative min-h-[480px]">
          <AnimatePresence>
            
            {/* ===================== PROJECTS TAB ===================== */}
            {activeTab === 'Projects' && (
              <motion.div
                key="projects"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
                className="grid md:grid-cols-2 gap-7"
              >
                {projects.map((proj, idx) => (
                  <ProjectCard3D
                    key={proj.id}
                    proj={proj}
                    idx={idx}
                    onSelect={setModalProject}
                  />
                ))}
              </motion.div>
            )}

            {/* ===================== GRAPHIC DESIGN TAB (FANNED 3-CARD DECK) ===================== */}
            {activeTab === 'Designs' && (
              <motion.div
                key="designs"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
              >
                <GraphicDesignShowcase />
              </motion.div>
            )}

            {/* ===================== CERTIFICATES TAB ===================== */}
            {activeTab === 'Certificates' && (
              <motion.div
                key="certificates"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
                className="space-y-8"
              >
                <div className="flex flex-wrap justify-start sm:justify-center gap-2">
                  {certCategories.map((cat) => {
                    const isSelected = activeCertCategory === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => {
                          playNavClickSound();
                          setActiveCertCategory(cat);
                        }}
                        className={`px-4 py-2 rounded-[8px] text-xs font-mono transition-colors duration-150 ${
                          isSelected
                            ? 'bg-[#16A6B6] text-[#05132E] font-semibold'
                            : 'bg-[#0B2352] border border-[#174EA6]/50 text-[#8EB2D9] hover:text-[#E5FFF5] hover:border-[#16A6B6]'
                        }`}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredCerts.map((cert, idx) => (
                    <CertificateCard3D
                      key={cert.id}
                      cert={cert}
                      idx={idx}
                      onSelect={setSelectedCert}
                    />
                  ))}
                </div>
              </motion.div>
            )}

            {/* ===================== ACHIEVEMENTS TAB ===================== */}
            {activeTab === 'Achievements' && (
              <motion.div
                key="achievements"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
                className="grid md:grid-cols-3 gap-6"
              >
                {achievements.map((item) => {
                  const targetCert = certificates.find((c) => c.id === item.certId) || item;
                  const isFirst = item.rank === '01';

                  return (
                    <div
                      key={item.id}
                      role="button"
                      tabIndex={0}
                      aria-label={`Lihat piagam ${item.title}`}
                      onClick={() => setSelectedCert(targetCert)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedCert(targetCert);
                        }
                      }}
                      className={`dp-card p-6 flex flex-col justify-between cursor-pointer select-none ${
                        isFirst ? 'border-[#16A6B6]/70' : ''
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <span className="text-[11px] font-mono font-semibold px-2.5 py-1 rounded-md uppercase border border-[#16A6B6]/50 bg-[#16A6B6]/15 text-[#73D9C2]">
                            {item.rankBadge}
                          </span>
                          <span className="text-xs font-mono text-[#8EB2D9] tabular-nums">
                            {item.year}
                          </span>
                        </div>

                        <div className="relative h-40 w-full rounded-[8px] bg-[#05132E] border border-[#174EA6]/40 overflow-hidden flex items-center justify-center p-2 my-3 group">
                          <img
                            src={targetCert.thumbnail}
                            alt={item.title}
                            className="max-h-full max-w-full object-contain rounded transition-transform duration-300 group-hover:scale-105"
                          />
                        </div>

                        <div className="flex items-baseline justify-between mt-3 mb-1">
                          <span className="text-3xl sm:text-4xl font-bold tracking-tight font-heading text-[#73D9C2]">
                            {item.rank === '01' ? '#1' : item.rank === '03' ? '#3' : 'OC'}
                          </span>
                          <span className="text-[10px] font-mono text-[#B8D4F0] uppercase tracking-widest px-2 py-0.5 rounded bg-[#071A3D] border border-[#174EA6]/50">
                            {item.scope}
                          </span>
                        </div>

                        <div className="space-y-1 mt-2">
                          <h4 className="text-base sm:text-lg font-bold text-[#E5FFF5] leading-snug font-heading">
                            {item.title}
                          </h4>
                          <p className="text-xs text-[#8EB2D9] leading-relaxed font-sans">
                            {item.event} &middot; {item.organizer}
                          </p>
                        </div>
                      </div>

                      <div className="mt-5 pt-3.5 border-t border-[#73D9C2]/15 flex items-center justify-between text-xs">
                        <span className="text-[11px] font-mono text-[#B8D4F0] bg-[#071A3D] border border-[#174EA6]/50 px-2.5 py-1 rounded">
                          {item.project}
                        </span>
                        <span className="text-[#73D9C2] font-semibold flex items-center gap-1 shrink-0 font-heading">
                          <span>Lihat</span>
                          <ArrowUpRight size={13} aria-hidden="true" />
                        </span>
                      </div>
                    </div>
                  );
                })}
              </motion.div>
            )}

            {/* ===================== TECH STACK (CIRCUIT HUB - BLUE THEME) ===================== */}
            {activeTab === 'Tech Stack' && (
              <motion.div
                key="techarsenal"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
                className="space-y-8"
              >
                <div className="relative grid lg:grid-cols-12 gap-6 items-center">
                  
                  {/* Left Column */}
                  <div className="lg:col-span-5 space-y-3 relative z-10">
                    {leftTechTools.map((tool) => {
                      const ToolLogo = tool.Logo;
                      return (
                        <div
                          key={tool.name}
                          className="min-h-[70px] px-4 py-3 rounded-[10px] bg-[#0B2352]/80 hover:bg-[#10306D] border border-[#174EA6]/50 hover:border-[#16A6B6] flex items-center gap-4 transition-[background-color,border-color,transform] duration-200 hover:translate-x-1"
                        >
                          <div className="w-10 h-10 rounded-[8px] bg-[#05132E] border border-[#174EA6]/50 flex items-center justify-center p-2 shrink-0">
                            <ToolLogo className="w-full h-full object-contain" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-[#E5FFF5] font-heading truncate">
                              {tool.name}
                            </p>
                            <p className="text-xs text-[#8EB2D9] font-mono truncate">
                              {tool.role}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Center Microchip Hub */}
                  <div className="lg:col-span-2 flex flex-col items-center justify-center relative py-4">
                    <svg
                      className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none"
                      viewBox="0 0 180 420"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path d="M0 40 H60 V210 H90" stroke="rgba(22,166,182,0.38)" strokeWidth="1.5" className="tech-cable-flow" />
                      <path d="M0 150 H45 V210 H90" stroke="rgba(115,217,194,0.28)" strokeWidth="1.5" className="tech-cable-flow" />
                      <path d="M0 270 H45 V210 H90" stroke="rgba(115,217,194,0.28)" strokeWidth="1.5" className="tech-cable-flow" />
                      <path d="M0 380 H60 V210 H90" stroke="rgba(22,166,182,0.38)" strokeWidth="1.5" className="tech-cable-flow" />

                      <path d="M180 40 H120 V210 H90" stroke="rgba(22,166,182,0.38)" strokeWidth="1.5" className="tech-cable-flow" />
                      <path d="M180 150 H135 V210 H90" stroke="rgba(115,217,194,0.28)" strokeWidth="1.5" className="tech-cable-flow" />
                      <path d="M180 270 H135 V210 H90" stroke="rgba(115,217,194,0.28)" strokeWidth="1.5" className="tech-cable-flow" />
                      <path d="M180 380 H120 V210 H90" stroke="rgba(22,166,182,0.38)" strokeWidth="1.5" className="tech-cable-flow" />
                    </svg>

                    <div className="relative z-10 w-32 h-32 rounded-2xl bg-[#0B2352] border border-[#16A6B6]/70 shadow-[0_0_32px_rgba(22,166,182,0.22)] flex flex-col items-center justify-center text-center p-3">
                      <span className="font-heading text-xs font-bold tracking-wider uppercase text-[#73D9C2]">
                        TECH STACK
                      </span>
                      <span className="font-mono text-[11px] text-[#B8D4F0] mt-1">
                        14 Tools
                      </span>
                    </div>
                  </div>

                  {/* Right Column */}
                  <div className="lg:col-span-5 space-y-3 relative z-10">
                    {rightTechTools.map((tool) => {
                      const ToolLogo = tool.Logo;
                      return (
                        <div
                          key={tool.name}
                          className="min-h-[70px] px-4 py-3 rounded-[10px] bg-[#0B2352]/80 hover:bg-[#10306D] border border-[#174EA6]/50 hover:border-[#16A6B6] flex items-center gap-4 transition-[background-color,border-color,transform] duration-200 hover:-translate-x-1"
                        >
                          <div className="w-10 h-10 rounded-[8px] bg-[#05132E] border border-[#174EA6]/50 flex items-center justify-center p-2 shrink-0">
                            <ToolLogo className="w-full h-full object-contain" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-[#E5FFF5] font-heading truncate">
                              {tool.name}
                            </p>
                            <p className="text-xs text-[#8EB2D9] font-mono truncate">
                              {tool.role}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>

        {/* Fullscreen Certificate Preview Modal */}
        <AnimatePresence>
          {selectedCert && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-50 bg-[#040D21]/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
              onClick={() => setSelectedCert(null)}
            >
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label={selectedCert.title}
                initial={{ scale: 0.96, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.96, opacity: 0 }}
                transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
                onClick={(e) => e.stopPropagation()}
                className="bg-[#0B2352] border border-[#16A6B6]/55 rounded-[12px] max-w-4xl w-full overflow-hidden shadow-[0_24px_60px_rgba(3,12,32,0.85)] flex flex-col"
              >
                <div className="p-4 sm:px-6 sm:py-4 border-b border-[#73D9C2]/15 flex items-center justify-between bg-[#071A3D]">
                  <div>
                    <span className="px-2.5 py-1 rounded text-[10px] font-mono bg-[#16A6B6]/15 text-[#73D9C2] border border-[#16A6B6]/40 uppercase tracking-wider">
                      {selectedCert.badge} &bull; {selectedCert.category}
                    </span>
                    <h3 className="text-base sm:text-lg font-bold text-[#E5FFF5] mt-1.5 font-heading">
                      {selectedCert.title}
                    </h3>
                    <p className="text-xs text-[#8EB2D9] mt-0.5 font-sans">
                      {selectedCert.organizer} &bull; {selectedCert.date || selectedCert.year}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedCert(null)}
                    aria-label="Tutup pratinjau sertifikat"
                    className="w-10 h-10 rounded-lg bg-[#0B2352] border border-[#174EA6]/60 hover:border-[#16A6B6] text-[#8EB2D9] hover:text-[#E5FFF5] flex items-center justify-center transition-colors duration-150"
                  >
                    <X size={18} aria-hidden="true" />
                  </button>
                </div>

                <div className="p-4 sm:p-6 bg-[#05132E] flex items-center justify-center overflow-auto max-h-[70vh]">
                  <img
                    src={selectedCert.thumbnail}
                    alt={selectedCert.title}
                    className="max-h-[62vh] w-auto object-contain rounded-[8px] border border-[#174EA6]/40"
                  />
                </div>

                <div className="p-4 sm:px-6 sm:py-3.5 border-t border-[#73D9C2]/15 bg-[#071A3D] flex flex-wrap items-center justify-between gap-3">
                  <div className="text-xs text-[#8EB2D9] space-y-0.5 font-mono">
                    <p>
                      No. Registrasi:{' '}
                      <span className="text-[#E5FFF5] font-semibold">
                        {selectedCert.regNumber || 'Terdaftar'}
                      </span>
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <a
                      href={selectedCert.downloadUrl || selectedCert.thumbnail}
                      download
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[8px] bg-[#16A6B6] hover:bg-[#73D9C2] text-[#05132E] text-xs font-semibold transition-colors font-heading"
                    >
                      <Download size={14} aria-hidden="true" />
                      <span>Unduh Dokumen Asli</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSelectedCert(null)}
                      className="px-4 py-2 rounded-[8px] bg-[#0B2352] border border-[#174EA6]/60 hover:border-[#16A6B6] text-[#B8D4F0] text-xs font-semibold transition-colors font-heading"
                    >
                      Tutup
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Fullscreen Design Modal */}
        <DesignModal
          design={selectedDesign}
          onClose={() => setSelectedDesign(null)}
        />

        {/* Fullscreen Project Case Study Modal */}
        <ProjectModal
          project={modalProject}
          onClose={() => setModalProject(null)}
        />

      </div>
    </section>
  );
}
