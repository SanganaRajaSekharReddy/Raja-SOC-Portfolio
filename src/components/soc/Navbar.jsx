import { useEffect, useState } from 'react';
import { Download, Eye, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { person, violetAssets } from '../../data/socPortfolioAdapter';
import MagneticButton from '../common/MagneticButton';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'soc-lab', label: 'SOC Lab' },
  { id: 'about', label: 'About' },
  { id: 'credentials', label: 'Credentials' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ activeSection, onOpenResume }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  const resumeUrl = violetAssets['RajaSekhar_Resume.pdf'] || '';
  const shieldUrl = violetAssets['sr-shield.webp'] || '';

  useEffect(() => {
    const onScroll = () => {
      const top = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(top > 20);
      setScrollProgress(docHeight > 0 ? Math.min(1, top / docHeight) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const scrollTo = (id) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`sticky top-0 z-30 transition-colors duration-300 ${
        scrolled
          ? 'bg-[#050508]/85 backdrop-blur-xl border-b border-[#8B5CF6]/25'
          : 'bg-[#050508]/60 backdrop-blur-md border-b border-white/[0.06]'
      }`}
    >
      {/* Top Scroll Progress Bar */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#8B5CF6] via-[#A855F7] to-[#22D3EE] origin-left"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />

      <nav
        aria-label="Primary Navigation"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-3"
      >
        {/* SR Shield 02 Brand */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            scrollTo('home');
          }}
          className="flex items-center gap-3 group shrink-0 focus:outline-none focus:ring-2 focus:ring-[#8B5CF6] rounded-lg"
          aria-label="S. Raja Sekhar Reddy - Home"
        >
          {shieldUrl ? (
            <img
              src={shieldUrl}
              alt=""
              width={1254}
              height={1254}
              className="w-12 h-12 md:w-[58px] md:h-[58px] object-contain shrink-0"
            />
          ) : (
            <span className="font-display text-2xl sm:text-[28px] font-bold tracking-tighter text-white leading-none">
              SR<span className="text-[#A855F7]">.</span>
            </span>
          )}
          <span className="hidden xl:flex flex-col leading-none border-l border-white/10 pl-3">
            <span className="text-xs font-semibold text-white">{person.name}</span>
            <span className="font-mono text-[10px] text-[#C4B5FD] uppercase tracking-wider mt-0.5">
              {person.role}
            </span>
          </span>
        </a>

        {/* Desktop Nav Links */}
        <ul className="hidden lg:flex items-center gap-1 px-2 py-1 rounded-full bg-[#0D0B16]/80 border border-[#8B5CF6]/20">
          {NAV_ITEMS.map((item) => {
            const active = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(item.id);
                  }}
                  aria-current={active ? 'page' : undefined}
                  className={`relative px-3 py-1.5 rounded-full text-xs font-medium transition-colors block ${
                    active ? 'text-white' : 'text-[#A1A1AA] hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="socNavIndicator"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#8B5CF6]/25 border border-[#8B5CF6]/55 -z-10"
                    />
                  )}
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Resume Actions + Mobile Toggle */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenResume}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium text-[#C4B5FD] bg-[#0D0B16] border border-[#8B5CF6]/35 hover:border-[#A855F7] transition-colors"
          >
            <Eye className="w-3.5 h-3.5" />
            Preview
          </button>

          {resumeUrl && (
            <MagneticButton
              as="a"
              href={resumeUrl}
              download="RajaSekhar_Resume.pdf"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-[#8B5CF6] to-[#A855F7] hover:brightness-110 transition-all shadow-purple-soft"
            >
              <Download className="w-3.5 h-3.5" />
              Resume
            </MagneticButton>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="lg:hidden p-2.5 rounded-xl bg-[#0D0B16] border border-[#8B5CF6]/35 text-white"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden overflow-hidden bg-[#0D0B16]/95 border-t border-[#8B5CF6]/20"
          >
            <div className="px-4 py-4 space-y-1.5 max-w-7xl mx-auto">
              <div className="grid grid-cols-2 gap-1.5">
                {NAV_ITEMS.map((item) => {
                  const active = activeSection === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollTo(item.id);
                      }}
                      className={`px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                        active
                          ? 'bg-[#8B5CF6]/25 text-white border border-[#8B5CF6]/50'
                          : 'text-[#A1A1AA] hover:text-white hover:bg-white/5'
                      }`}
                    >
                      {item.label}
                    </a>
                  );
                })}
              </div>

              <div className="grid grid-cols-2 gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenResume();
                  }}
                  className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-medium text-[#C4B5FD] bg-[#050508] border border-[#8B5CF6]/35"
                >
                  <Eye className="w-3.5 h-3.5" />
                  Preview Resume
                </button>
                {resumeUrl && (
                  <a
                    href={resumeUrl}
                    download="RajaSekhar_Resume.pdf"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-[#8B5CF6] to-[#A855F7]"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download PDF
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
