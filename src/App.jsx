import React, { useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import Preloader from './components/Preloader';
import GalaxyBackground from './components/GalaxyBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import About from './components/About';
import PortfolioShowcase from './components/PortfolioShowcase';
import Experience from './components/Experience';
import CVSection from './components/CVSection';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ProjectPage from './components/ProjectPage';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [activeProject, setActiveProject] = useState(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  const handleCloseProject = () => {
    setActiveProject(null);
  };

  return (
    <>
      <AnimatePresence mode="wait">
        {loading && <Preloader onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      <div className="relative min-h-screen bg-[#071A3D] text-[#E5FFF5] font-sans antialiased selection:bg-[#16A6B6]/30 selection:text-[#E5FFF5] overflow-x-hidden">
        
        {/* Top Scroll Progress Line */}
        <motion.div
          className="fixed top-0 left-0 right-0 h-[2px] bg-[#16A6B6] z-[60] origin-left"
          style={{ scaleX }}
        />

        {/* Deep Blue-Aqua Mesh Gradient Background */}
        <GalaxyBackground />

        {/* Fixed Top Navbar */}
        <Navbar onNavigate={handleCloseProject} isReady={!loading} />

        {/* Main Content */}
        <AnimatePresence mode="wait">
          {activeProject ? (
            <ProjectPage
              key={activeProject.id}
              project={activeProject}
              onBack={handleCloseProject}
            />
          ) : (
            <main className="relative z-10">
              <Hero isReady={!loading} />
              <Marquee />
              <About />
              <PortfolioShowcase />
              <Experience />
              <CVSection />
              <Contact />
            </main>
          )}
        </AnimatePresence>

        <Footer />
      </div>
    </>
  );
}
