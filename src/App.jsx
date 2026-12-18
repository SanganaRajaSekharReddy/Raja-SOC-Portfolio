import { useCallback, useEffect, useState } from 'react';
import emailjs from '@emailjs/browser';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/soc/Navbar';
import HeroSection from './components/soc/HeroSection';
import ProjectsSection from './components/soc/ProjectsSection';
import SocDashboardSection from './components/soc/SocDashboardSection';
import SkillsSection from './components/soc/SkillsSection';
import AboutTimelineSection from './components/soc/AboutTimelineSection';
import CertificationsSection from './components/soc/CertificationsSection';
import ContactSection from './components/soc/ContactSection';
import ResumeModal from './components/soc/ResumeModal';
import BackToTop from './components/common/BackToTop';
import { person, violetAssets } from './data/socPortfolioAdapter';

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim();
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim();
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim();
const EMAILJS_READY = Boolean(SERVICE_ID && TEMPLATE_ID && PUBLIC_KEY);

const SECTIONS = [
  'home',
  'projects',
  'skills',
  'soc-lab',
  'about',
  'credentials',
  'contact',
];

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [resumeOpen, setResumeOpen] = useState(false);
  const [skillSelectedProject, setSkillSelectedProject] = useState(null);

  const handleEmailJSSend = useCallback(({ name, email, subject, message }) => {
    return emailjs.send(
      SERVICE_ID,
      TEMPLATE_ID,
      {
        from_name: name,
        from_email: email,
        reply_to: email,
        subject,
        message,
        to_name: person.name,
        to_email: person.email,
      },
      { publicKey: PUBLIC_KEY }
    );
  }, []);

  useEffect(() => {
    const els = SECTIONS.map((id) => document.getElementById(id)).filter(Boolean);
    if (!els.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-30% 0px -45% 0px', threshold: [0.1, 0.25, 0.5] }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const navigateToSection = useCallback((id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#050508] text-white soc-grid-bg">
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 soc-aurora"
        />

        <a
          href="#projects"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#8B5CF6] focus:text-white"
        >
          Skip to projects
        </a>

        <Navbar
          activeSection={activeSection}
          onOpenResume={() => setResumeOpen(true)}
        />

        <main className="relative">
          <HeroSection
            onOpenResume={() => setResumeOpen(true)}
            onNavigateSection={navigateToSection}
          />
          <ProjectsSection
            externalProject={skillSelectedProject}
            onClearExternalProject={() => setSkillSelectedProject(null)}
          />
          <SkillsSection onOpenProject={(proj) => setSkillSelectedProject(proj)} />
          <SocDashboardSection />
          <AboutTimelineSection />
          <CertificationsSection />
          <ContactSection
            sendMessage={EMAILJS_READY ? handleEmailJSSend : undefined}
          />
        </main>

        <footer className="relative z-10 border-t border-white/[0.08] bg-[#050508]/90">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A1A1AA]">
            <div className="flex items-center gap-2.5">
              {violetAssets['sr-shield.webp'] ? (
                <img
                  src={violetAssets['sr-shield.webp']}
                  alt=""
                  width={1254}
                  height={1254}
                  loading="lazy"
                  decoding="async"
                  className="w-7 h-7 object-contain"
                />
              ) : (
                <span className="font-display text-lg font-bold text-white">
                  SR<span className="text-[#A855F7]">.</span>
                </span>
              )}
              <span>
                {person.name} · {person.role}
              </span>
            </div>
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                navigateToSection('home');
              }}
              className="font-mono text-[#C4B5FD] hover:text-white"
            >
              Back to top ↑
            </a>
          </div>
        </footer>

        <BackToTop />
        <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      </div>
    </MotionConfig>
  );
}
