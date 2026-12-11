import React, { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useDeviceCapabilities } from './hooks/useDeviceCapabilities';
import { useActiveSection } from './hooks/useActiveSection';
import { disposeCachedTextures } from './utils/canvasTextures';
import LoadingScreen from './components/ui/LoadingScreen';
import CustomCursor from './components/ui/CustomCursor';
import ResumeModal from './components/ui/ResumeModal';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import HeroSection from './components/sections/HeroSection';
import AboutSection from './components/sections/AboutSection';
import SkillsSection from './components/sections/SkillsSection';
import ProjectsSection from './components/sections/ProjectsSection';
import ExperienceSection from './components/sections/ExperienceSection';
import ContactSection from './components/sections/ContactSection';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const capabilities = useDeviceCapabilities();
  const activeSection = useActiveSection();
  const lenisRef = useRef(null);
  const [resumeOpen, setResumeOpen] = useState(false);

  useEffect(() => {
    if (capabilities.prefersReducedMotion) {
      return undefined;
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const refreshTimer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 350);

    return () => {
      clearTimeout(refreshTimer);
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [capabilities.prefersReducedMotion]);

  useEffect(() => {
    return () => {
      disposeCachedTextures();
    };
  }, []);

  const handleNavigate = useCallback((sectionId) => {
    const target = document.getElementById(sectionId);
    if (!target) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: 0 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <div className="relative min-h-screen bg-[#060505] text-white">
      <LoadingScreen />
      <CustomCursor disabled={capabilities.isMobile || capabilities.prefersReducedMotion} />

      {/* Subtle ambient grain texture across entire app */}
      <div aria-hidden="true" className="noise-overlay pointer-events-none fixed inset-0 z-[5] opacity-30" />

      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onOpenResume={() => setResumeOpen(true)}
      />

      <main className="relative z-10">
        <HeroSection capabilities={capabilities} onNavigate={handleNavigate} />
        <ProjectsSection capabilities={capabilities} />
        <SkillsSection capabilities={capabilities} />
        <AboutSection capabilities={capabilities} />
        <ExperienceSection capabilities={capabilities} />
        <ContactSection capabilities={capabilities} />
      </main>

      <Footer onNavigate={handleNavigate} />

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
