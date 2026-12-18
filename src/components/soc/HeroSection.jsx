import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Download,
  Eye,
  FolderKanban,
  Github,
  Linkedin,
  Mail,
  Pause,
  Play,
} from 'lucide-react';
import { createOrbits } from '../../violet/orbits';
import {
  HERO_ROLES,
  events,
  person,
  violetAssets,
} from '../../data/socPortfolioAdapter';
import HackerTerminal from './HackerTerminal';
import MagneticButton from '../common/MagneticButton';

export default function HeroSection({ onOpenResume, onNavigateSection }) {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );
  const [paused, setPaused] = useState(prefersReducedMotion);
  const manualPauseRef = useRef(false);
  const [roleIdx, setRoleIdx] = useState(0);
  const [typedRole, setTypedRole] = useState(HERO_ROLES[0]);
  const [deletingRole, setDeletingRole] = useState(false);
  const [eventIdx, setEventIdx] = useState(0);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const canvasRef = useRef(null);
  const titleRef = useRef(null);
  const heroRef = useRef(null);

  const profileUrl = violetAssets['profile.webp'] || '';
  const resumeUrl = violetAssets['RajaSekhar_Resume.pdf'] || '';

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMotionPrefChange = (e) => {
      setPrefersReducedMotion(e.matches);
      if (e.matches) {
        setPaused(true);
      } else if (!manualPauseRef.current) {
        setPaused(false);
      }
    };
    mq.addEventListener('change', onMotionPrefChange);
    return () => mq.removeEventListener('change', onMotionPrefChange);
  }, []);

  const handleTogglePause = useCallback(() => {
    setPaused((prev) => {
      const next = !prev;
      manualPauseRef.current = next;
      return next;
    });
  }, []);

  // Single-line responsive name fitter matching original fitTitle()
  const fitTitle = useCallback(() => {
    const el = titleRef.current;
    if (!el || !el.parentElement) return;
    const maxWidth = el.parentElement.clientWidth;
    el.style.fontSize = '84px';
    const range = document.createRange();
    range.selectNodeContents(el);
    const measured = Math.max(1, range.getBoundingClientRect().width);
    const nextSize = Math.min(68, Math.max(22, 84 * ((maxWidth - 4) / measured)));
    el.style.fontSize = `${nextSize}px`;
  }, []);

  useEffect(() => {
    fitTitle();
    document.fonts?.ready?.then(() => fitTitle());
    window.addEventListener('resize', fitTitle, { passive: true });
    return () => window.removeEventListener('resize', fitTitle);
  }, [fitTitle]);

  // Dual rotating purple orbital bands canvas (starts automatically on load, continuous opposite directions)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const draw = createOrbits(canvas);

    let raf = 0;
    let last = 0;
    let clock = 0;
    let inView = true;
    let disposed = false;

    const renderFrame = () => {
      const angle = paused ? Math.PI * 1.36 : (clock * Math.PI) / 8;
      draw(angle);
      const nextIdx = Math.floor(clock / 2.6) % events.length;
      setEventIdx((prev) => (prev === nextIdx ? prev : nextIdx));
    };

    const tick = (now) => {
      if (disposed || paused || !inView || document.hidden) return;
      if (!last) last = now;
      if (now - last >= 31) {
        clock += Math.min(now - last, 100) / 1000;
        last = now;
        renderFrame();
      }
      raf = requestAnimationFrame(tick);
    };

    const syncLoop = () => {
      cancelAnimationFrame(raf);
      renderFrame();
      if (!disposed && !paused && inView && !document.hidden) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };

    const io = new IntersectionObserver(([entry]) => {
      inView = Boolean(entry?.isIntersecting);
      syncLoop();
    });
    io.observe(canvas);

    const onResize = () => renderFrame();
    const onVisibility = () => syncLoop();

    window.addEventListener('resize', onResize, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    syncLoop();

    return () => {
      disposed = true;
      io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [paused]);

  // Rotating 4 professional role titles
  useEffect(() => {
    if (paused) {
      setTypedRole(HERO_ROLES[roleIdx]);
      return undefined;
    }

    const current = HERO_ROLES[roleIdx];
    const doneTyping = !deletingRole && typedRole.length === current.length;
    const cleared = deletingRole && typedRole.length === 0;
    const wait = doneTyping ? 1600 : deletingRole ? 34 : 62;

    const timer = setTimeout(() => {
      if (doneTyping) {
        setDeletingRole(true);
      } else if (cleared) {
        setDeletingRole(false);
        setRoleIdx((prev) => (prev + 1) % HERO_ROLES.length);
      } else if (!deletingRole) {
        setTypedRole(current.slice(0, typedRole.length + 1));
      } else {
        setTypedRole(current.slice(0, typedRole.length - 1));
      }
    }, wait);

    return () => clearTimeout(timer);
  }, [typedRole, deletingRole, roleIdx, paused]);

  const handleMouseMove = (e) => {
    if (paused || prefersReducedMotion || window.innerWidth < 1024 || !heroRef.current) {
      return;
    }
    const rect = heroRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    setParallax({ x: nx * 12, y: ny * 8 });
  };

  const handleMouseLeave = () => setParallax({ x: 0, y: 0 });

  const activeToast = events[eventIdx];
  const toastTag = ['', 'ERROR 403', 'ALERT / AUTH', '', 'RESOLVED', ''][eventIdx];

  return (
    <section
      id="home"
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative overflow-hidden border-b border-white/[0.07] py-5 sm:py-8 lg:py-8"
      style={{
        background:
          'radial-gradient(ellipse 38% 58% at 74% 50%, rgba(139, 92, 246, 0.2), transparent), radial-gradient(ellipse 32% 58% at 14% 32%, rgba(168, 85, 247, 0.12), transparent)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-6 items-center min-h-[calc(100vh-120px)]">
          {/* Left Column: Intro, Single-line Name, Roles, Terminal & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left space-y-3.5 sm:space-y-4 z-10 min-w-0">
            {/* Green Pulsing Open to Work Indicator */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#0D0B16]/90 border border-[#8B5CF6]/35">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#22C55E] opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#22C55E]" />
              </span>
              <span className="font-mono text-xs text-[#C4B5FD] tracking-wide">
                Open to Work · SOC &amp; Cybersecurity Roles
              </span>
            </div>

            <div className="w-full min-w-0 space-y-2">
              <p className="font-mono text-xs sm:text-sm uppercase tracking-[0.2em] text-[#C4B5FD]">
                // &nbsp; HELLO, I’M
              </p>
              <h1
                ref={titleRef}
                className="font-display font-bold tracking-tight leading-[1.08] whitespace-nowrap text-white"
              >
                {person.name}
              </h1>
              <div className="h-8 sm:h-10 flex items-center justify-center lg:justify-start">
                <p className="font-display text-lg sm:text-2xl lg:text-[28px] font-semibold text-[#C4B5FD] tracking-tight">
                  {typedRole}
                  <span
                    aria-hidden="true"
                    className="inline-block w-[2px] h-5 sm:h-6 bg-[#A855F7] ml-1 align-middle animate-pulse"
                  />
                </p>
              </div>
            </div>

            <p className="text-sm sm:text-base text-[#A1A1AA] max-w-xl leading-relaxed">
              {person.intro}
            </p>

            {/* Primary CTA Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <MagneticButton
                type="button"
                onClick={() => onNavigateSection?.('projects')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold text-[#050508] bg-[#C4B5FD] hover:bg-white transition-colors"
              >
                <FolderKanban className="w-4 h-4" />
                View Projects
              </MagneticButton>

              <MagneticButton
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold text-white bg-[#0D0B16] border border-[#8B5CF6]/45 hover:border-[#C4B5FD] transition-colors"
              >
                <Eye className="w-4 h-4 text-[#A855F7]" />
                Preview Resume
              </MagneticButton>

              {resumeUrl && (
                <MagneticButton
                  as="a"
                  href={resumeUrl}
                  download="RajaSekhar_Resume.pdf"
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-[#8B5CF6] to-[#A855F7] hover:brightness-110 transition-all shadow-purple-soft"
                >
                  <Download className="w-4 h-4" />
                  Download Resume
                </MagneticButton>
              )}
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3">
              <a
                href={person.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="p-2.5 rounded-xl bg-[#0D0B16] border border-[#8B5CF6]/30 text-[#C4B5FD] hover:text-white hover:border-[#A855F7] transition-colors"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={person.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="p-2.5 rounded-xl bg-[#0D0B16] border border-[#8B5CF6]/30 text-[#C4B5FD] hover:text-white hover:border-[#A855F7] transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${person.email}`}
                aria-label="Email S. Raja Sekhar Reddy"
                className="p-2.5 rounded-xl bg-[#0D0B16] border border-[#8B5CF6]/30 text-[#C4B5FD] hover:text-white hover:border-[#A855F7] transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>

            {/* Interactive Simulated SOC Terminal (hidden on mobile) */}
            <div className="hidden md:block w-full">
              <HackerTerminal
                paused={paused}
                onTogglePause={handleTogglePause}
                currentEvent={activeToast}
                onNavigateSection={onNavigateSection}
                onOpenResume={onOpenResume}
              />
            </div>
          </div>

          {/* Right Column: Dual Rotating Purple Orbits + Original Suit Portrait */}
          <div className="lg:col-span-5 flex flex-col items-center select-none">
            <div className="relative flex items-end justify-center w-full h-[360px] sm:h-[430px] lg:h-[500px]">
              {/* Ambient radial glow strictly behind portrait */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-4 rounded-full blur-3xl opacity-75"
                style={{
                  background:
                    'radial-gradient(ellipse at 50% 52%, rgba(139, 92, 246, 0.36), rgba(168, 85, 247, 0.14) 45%, transparent 74%)',
                }}
              />

              {/* Subtle holographic scan beam behind portrait (never over face) */}
              {!paused && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-10 top-6 h-24 z-0 bg-gradient-to-b from-transparent via-[#8B5CF6]/15 to-transparent hero-scan-line"
                />
              )}

              {/* Rotating Orbital Bands Canvas (orbits.js) */}
              <canvas
                ref={canvasRef}
                aria-hidden="true"
                data-orbit-running={!paused ? 'true' : 'false'}
                width={1000}
                height={820}
                className="pointer-events-none absolute inset-0 w-full h-full object-contain z-0"
                style={{
                  transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0)`,
                  transition: 'transform 0.2s ease-out',
                }}
              />

              {/* Original Formal Suit Portrait (smooth fade-in + scale-up, never obscures face) */}
              {profileUrl && (
                <motion.img
                  src={profileUrl}
                  alt="S. Raja Sekhar Reddy in a dark formal suit"
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.65, ease: 'easeOut' }}
                  className="relative z-10 h-[94%] w-auto max-w-full object-contain object-bottom portrait-bottom-fade"
                  loading="eager"
                  decoding="async"
                />
              )}

              {/* Simulated Alert Toast Badge (never overlaps face — positioned at upper-right corner) */}
              {activeToast?.[2] && !paused && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute right-2 top-8 sm:top-12 z-20 px-3 py-2 rounded-xl bg-[#0D0B16]/95 border text-left shadow-xl"
                  style={{ borderColor: activeToast[3] }}
                >
                  <span
                    className="block font-mono text-[10px] font-bold tracking-wider"
                    style={{ color: activeToast[3] }}
                  >
                    {toastTag} · SIMULATED
                  </span>
                  <span className="block font-mono text-[11px] text-white mt-0.5">
                    {activeToast[2]}
                  </span>
                </div>
              )}
            </div>

            {/* Visible Pause / Resume Control for Orbital Rings (Desktop & Mobile) */}
            <button
              type="button"
              data-orbit-toggle="hero"
              onClick={handleTogglePause}
              aria-pressed={paused}
              aria-label={paused ? 'Resume orbital ring animation' : 'Pause orbital ring animation'}
              className="mt-2 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-mono text-[#C4B5FD] bg-[#0D0B16]/90 border border-[#8B5CF6]/40 hover:border-[#C4B5FD] hover:text-white shadow-lg transition-colors"
            >
              {paused ? (
                <>
                  <Play className="w-3.5 h-3.5 text-[#22C55E]" /> Resume
                </>
              ) : (
                <>
                  <Pause className="w-3.5 h-3.5 text-[#A855F7]" /> Pause
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
