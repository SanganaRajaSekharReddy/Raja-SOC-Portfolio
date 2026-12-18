import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  Maximize2,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { violetAssets } from '../../data/socPortfolioAdapter';
import Investigation from '../../violet/Investigation';

export default function CaseStudyModal({
  project,
  totalProjects,
  onClose,
  onPrevProject,
  onNextProject,
}) {
  const [imgIdx, setImgIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const touchStartRef = useRef(null);
  const thumbStripRef = useRef(null);

  const screenshots = project?.screenshots || [];
  const hasGallery = screenshots.length > 0;
  const hasMultiple = screenshots.length > 1;
  const currentShot = hasGallery ? screenshots[imgIdx] || screenshots[0] : null;

  // Reset to project's suggested initialImage from project-guide.json
  useEffect(() => {
    if (!project) return;
    setImgIdx(project.initialIndex || 0);
    setLightboxOpen(false);
    setZoomed(false);
  }, [project]);

  // Center active thumbnail in strip
  useEffect(() => {
    if (!thumbStripRef.current || !hasMultiple) return;
    const activeBtn = thumbStripRef.current.querySelector('[aria-pressed="true"]');
    if (activeBtn) {
      thumbStripRef.current.scrollLeft =
        activeBtn.offsetLeft -
        (thumbStripRef.current.clientWidth - activeBtn.offsetWidth) / 2;
    }
  }, [imgIdx, hasMultiple]);

  // Lock body scroll and handle keyboard navigation
  useEffect(() => {
    if (!project) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (lightboxOpen) {
          setLightboxOpen(false);
          setZoomed(false);
        } else {
          onClose();
        }
        return;
      }
      if (!hasMultiple || e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.target && e.target.tagName === 'SELECT') return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        setImgIdx((prev) => (prev + 1) % screenshots.length);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setImgIdx((prev) => (prev - 1 + screenshots.length) % screenshots.length);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, lightboxOpen, hasMultiple, screenshots.length, onClose]);

  if (!project) return null;

  const moveShot = (delta) => {
    if (!hasMultiple) return;
    setImgIdx((prev) => (prev + delta + screenshots.length) % screenshots.length);
  };

  const handleTouchStart = (e) => {
    if (!hasMultiple || zoomed || e.touches.length !== 1) {
      touchStartRef.current = null;
      return;
    }
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    };
  };

  const handleTouchEnd = (e) => {
    if (!touchStartRef.current || !hasMultiple || zoomed) return;
    const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
    const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      moveShot(dx < 0 ? 1 : -1);
    }
    touchStartRef.current = null;
  };

  const labNumber = project.number || String(project.index + 1).padStart(2, '0');
  const activeChapter = project.relatedRepos?.find(
    (r) => imgIdx >= r.start && imgIdx < r.start + r.count
  );
  const investigationPdfUrl =
    project.title === 'SafeLine + Wazuh'
      ? violetAssets['SafeLine-Wazuh-Investigation.pdf'] || ''
      : '';

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-[#030208]/90 backdrop-blur-md overflow-y-auto p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 12 }}
        transition={{ duration: 0.2 }}
        onClick={(e) => e.stopPropagation()}
        className="mx-auto w-full max-w-[1140px] rounded-2xl bg-[#08070f] border border-[#31283e] shadow-2xl overflow-hidden"
      >
        {/* Reference Case-Study Header Bar */}
        <div className="sticky top-0 z-20 px-4 sm:px-7 h-16 bg-[#08070f]/95 backdrop-blur-xl border-b border-[#31283e] flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            {violetAssets['sr-shield.webp'] ? (
              <img
                src={violetAssets['sr-shield.webp']}
                alt=""
                width={1254}
                height={1254}
                className="w-9 h-9 object-contain shrink-0"
              />
            ) : (
              <span className="font-display text-2xl font-bold tracking-tighter text-white shrink-0">
                SR<span className="text-[#c69aff]">.</span>
              </span>
            )}
            <span className="text-xs sm:text-sm font-semibold text-white truncate">
              {project.category} · Lab {labNumber} of {totalProjects}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onPrevProject}
              aria-label="Previous project"
              className="p-2 rounded-lg border border-[#493957] text-slate-200 hover:text-[#c69aff] hover:border-[#8B5CF6]"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onNextProject}
              aria-label="Next project"
              className="p-2 rounded-lg border border-[#493957] text-slate-200 hover:text-[#c69aff] hover:border-[#8B5CF6]"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            {investigationPdfUrl && (
              <a
                href={investigationPdfUrl}
                download="SafeLine-Wazuh-Investigation.pdf"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold text-white bg-[#8B5CF6]/30 border border-[#8B5CF6]/55 hover:border-[#c69aff]"
              >
                <Download className="w-3.5 h-3.5" /> Case Study PDF
              </a>
            )}

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold text-[#d4b5ff] bg-[#15111f] border border-[#554569] hover:border-[#c69aff]"
              >
                GitHub <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label="Close case study"
              className="p-2 rounded-lg border border-[#493957] text-slate-200 hover:text-white hover:border-[#c69aff]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="px-4 sm:px-8 py-6 sm:py-8 space-y-6">
          {/* Intro Split Grid matching CaseStudy.template.txt */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center pb-6 border-b border-[#31283e]">
            <div className="md:col-span-7 space-y-3">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#c69aff]">
                {project.category} &nbsp;/&nbsp; Lab {labNumber}
              </p>
              <h2
                id="case-study-title"
                className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white leading-[1.1]"
              >
                {project.title}
              </h2>
              <p className="text-[#ddd7eb] text-base sm:text-lg leading-relaxed max-w-2xl">
                {project.summary}
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {project.toolsList.map((tool) => (
                  <span
                    key={tool}
                    className="px-2.5 py-1 rounded-md text-xs font-mono bg-[#120f1c] text-[#C4B5FD] border border-[#372e46]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            {/* Decorative Cover Art (never used as investigation evidence) */}
            {project.photoCropStyle && project.photoBoardUrl && (
              <div className="hidden md:block md:col-span-5">
                <div
                  aria-hidden="true"
                  className="relative w-full aspect-[16/9] rounded-xl overflow-hidden border border-[#352649] bg-[#0c0816]"
                >
                  <img
                    src={project.photoBoardUrl}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    style={project.photoCropStyle}
                    className="absolute max-w-none"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Interactive Investigation Layout */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                {hasGallery ? 'Follow the investigation' : 'Project workflow & method'}
              </h3>
              {hasGallery && (
                <span className="text-xs text-[#c1bcd0]">
                  Select an investigation step to view the original screenshot.
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
              {/* Left Column: Investigation Steps + Implementation + Findings */}
              <div className="lg:col-span-5 space-y-3">
                {project.highlights.length > 0 && (
                  <div className="space-y-2.5">
                    {project.highlights.map((step) => {
                      const active = activeChapter
                        ? activeChapter.start === step.screenshotIndex
                        : imgIdx === step.screenshotIndex;
                      return (
                        <button
                          key={step.file}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setImgIdx(step.screenshotIndex)}
                          className={`w-full text-left grid grid-cols-[28px_1fr] gap-2.5 items-baseline rounded-xl p-4 border transition-all ${
                            active
                              ? 'border-[#ab78f9] bg-gradient-to-br from-[#28193d] to-[#141020] shadow-[inset_3px_0_0_#bc8ffb]'
                              : 'border-[#2e293a] bg-[#100e19] hover:border-[#8f6bba]'
                          }`}
                        >
                          <span className="font-mono text-xs text-[#c69aff]">
                            {step.stepNumber}
                          </span>
                          <span>
                            <strong className="block text-sm sm:text-base text-white">
                              {step.caption}
                            </strong>
                            <span className="block text-xs font-mono text-[#A1A1AA] mt-0.5">
                              Evidence #{step.screenshotIndex + 1} · {step.file}
                            </span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}

                <div className="rounded-xl bg-[#100e19] border border-[#2e293a] p-4 space-y-3 text-sm">
                  {activeChapter && (
                    <div className="pb-2 border-b border-white/[0.06]">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-[#22D3EE]">
                        Active Sub-Lab Investigation
                      </p>
                      <p className="font-display text-base font-bold text-white mt-0.5">
                        {activeChapter.title}
                      </p>
                    </div>
                  )}

                  {project.title === 'SafeLine + Wazuh' ? (
                    <Investigation
                      index={imgIdx}
                      openFrame={(targetIdx) => setImgIdx(targetIdx)}
                    />
                  ) : (
                    <>
                      <div>
                        <h4 className="font-mono text-xs uppercase tracking-wider text-[#cfa9ff] mb-1">
                          Implementation &amp; Investigation Process
                        </h4>
                        <p className="text-[#cfc7da] leading-relaxed">
                          {(activeChapter || project).method || project.work}
                        </p>
                      </div>
                      <div className="pt-2 border-t border-white/[0.06]">
                        <h4 className="font-mono text-xs uppercase tracking-wider text-[#22D3EE] mb-1">
                          Findings &amp; Key Learning Outcomes
                        </h4>
                        <p className="text-[#cfc7da] leading-relaxed">
                          {(activeChapter || project).lesson}
                        </p>
                      </div>
                    </>
                  )}

                  {project.relatedRepos?.length > 0 && (
                    <div className="pt-2 border-t border-white/[0.06] space-y-2">
                      <h4 className="font-mono text-xs uppercase tracking-wider text-[#cfa9ff]">
                        Included Lab Repositories ({project.relatedRepos.length})
                      </h4>
                      <ul className="space-y-1.5">
                        {project.relatedRepos.map((item) => (
                          <li key={item.repo}>
                            <a
                              href={item.repo}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-xs text-[#C4B5FD] hover:text-white underline underline-offset-2"
                            >
                              {item.title} <ExternalLink className="w-3 h-3 shrink-0" />
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>

              {/* Right Column: Original Screenshot Gallery OR Workflow Diagram */}
              <div className="lg:col-span-7">
                {hasGallery && currentShot ? (
                  <figure
                    onTouchStart={handleTouchStart}
                    onTouchEnd={handleTouchEnd}
                    className="overflow-hidden border border-[#372e46] rounded-xl bg-[#120f1c]"
                  >
                    <div className="px-4 py-2.5 flex items-center justify-between gap-2 border-b border-[#31283e]">
                      <small
                        aria-live="polite"
                        className="font-mono text-[11px] uppercase tracking-wider text-[#c69aff]"
                      >
                        Screenshot {imgIdx + 1} / {screenshots.length}
                      </small>
                      <button
                        type="button"
                        onClick={() => {
                          setZoomed(false);
                          setLightboxOpen(true);
                        }}
                        className="inline-flex items-center gap-1.5 text-xs text-[#e4d5fb] hover:text-white px-2 py-1 rounded-md hover:bg-white/5"
                      >
                        <Maximize2 className="w-3.5 h-3.5" />
                        Enlarge
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setZoomed(false);
                        setLightboxOpen(true);
                      }}
                      aria-label={`Enlarge ${currentShot.caption}`}
                      className="block w-full bg-[#050507] cursor-zoom-in"
                    >
                      <img
                        src={currentShot.url}
                        alt={`${project.title} — ${currentShot.caption}`}
                        loading="lazy"
                        decoding="async"
                        className="w-full aspect-[16/9] object-contain block"
                      />
                    </button>

                    <figcaption className="px-4 py-2.5 text-xs sm:text-sm text-[#e7d9ff] border-t border-white/[0.06]">
                      {currentShot.caption}
                    </figcaption>

                    {hasMultiple && (
                      <>
                        <div className="p-2.5 border-t border-[#31283e] flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => moveShot(-1)}
                            aria-label="Previous screenshot"
                            className="min-w-[42px] min-h-[42px] flex items-center justify-center rounded-lg border border-[#493957] bg-[#1a1528] text-white hover:border-[#c69aff]"
                          >
                            <ArrowLeft className="w-4 h-4" />
                          </button>

                          <select
                            aria-label="Choose project screenshot"
                            value={imgIdx}
                            onChange={(e) => setImgIdx(Number(e.target.value))}
                            className="flex-1 min-w-0 bg-[#0d0b16] border border-[#31283e] rounded-lg px-3 py-2 text-xs sm:text-sm text-[#f7f2ff] focus:outline-none focus:border-[#8B5CF6]"
                          >
                            {screenshots.map((shot, sIdx) => (
                              <option key={shot.file} value={sIdx}>
                                {sIdx + 1}. {shot.caption}
                              </option>
                            ))}
                          </select>

                          <button
                            type="button"
                            onClick={() => moveShot(1)}
                            aria-label="Next screenshot"
                            className="min-w-[42px] min-h-[42px] flex items-center justify-center rounded-lg border border-[#493957] bg-[#1a1528] text-white hover:border-[#c69aff]"
                          >
                            <ArrowRight className="w-4 h-4" />
                          </button>
                        </div>

                        {/* Thumbnail Strip */}
                        <div
                          ref={thumbStripRef}
                          className="flex gap-2 overflow-x-auto px-3 pb-3 pt-1"
                        >
                          {screenshots.map((shot, sIdx) => {
                            const active = sIdx === imgIdx;
                            return (
                              <button
                                key={shot.file}
                                type="button"
                                aria-pressed={active}
                                aria-label={shot.caption}
                                onClick={() => setImgIdx(sIdx)}
                                className={`flex-none w-20 h-12 rounded-md overflow-hidden border-2 transition-opacity ${
                                  active
                                    ? 'border-[#ca97ff] opacity-100'
                                    : 'border-transparent opacity-60 hover:opacity-100'
                                }`}
                              >
                                <img
                                  src={shot.url}
                                  alt=""
                                  loading="lazy"
                                  className="w-full h-full object-cover"
                                />
                              </button>
                            );
                          })}
                        </div>
                      </>
                    )}
                  </figure>
                ) : (
                  <div className="rounded-xl p-6 bg-gradient-to-br from-[#211534] to-[#100d1b] border border-[#403050] space-y-4">
                    <div className="flex items-center justify-between">
                      <small className="font-mono text-xs uppercase tracking-wider text-[#d1adff]">
                        Recorded Workflow Diagram
                      </small>
                      <span className="font-mono text-[11px] text-[#A1A1AA]">
                        {project.workflow.length} Stages
                      </span>
                    </div>

                    <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
                      {project.workflow.map((stepLabel, wIdx) => (
                        <li
                          key={stepLabel}
                          className="border-t-2 border-[#976dca] pt-3 space-y-1"
                        >
                          <span className="block font-mono text-xs text-[#d1adff]">
                            0{wIdx + 1}
                          </span>
                          <span className="block text-sm font-semibold text-white">
                            {stepLabel}
                          </span>
                        </li>
                      ))}
                    </ol>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Footer Strip */}
        <div className="px-4 sm:px-8 py-4 border-t border-[#31283e] flex flex-wrap items-center justify-between gap-3 text-xs text-[#c1bcd0]">
          <span>S. Raja Sekhar Reddy &nbsp;/&nbsp; Aspiring SOC Analyst</span>
          <span>{project.tools}</span>
        </div>
      </motion.div>

      {/* Fullscreen Image Lightbox */}
      <AnimatePresence>
        {lightboxOpen && currentShot && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              setLightboxOpen(false);
              setZoomed(false);
            }}
            className="fixed inset-0 z-[60] bg-[#030208]/95 flex items-center justify-center p-2 sm:p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[1420px] max-h-[95vh] overflow-auto rounded-xl bg-[#100e19] border border-[#31283e]"
            >
              <div className="sticky top-0 z-10 px-4 py-2.5 bg-[#100e19]/95 border-b border-[#31283e] flex items-center justify-between gap-3">
                <span className="text-xs sm:text-sm text-white truncate">
                  {imgIdx + 1} / {screenshots.length} — {currentShot.caption}
                </span>
                <div className="flex items-center gap-2 shrink-0">
                  {hasMultiple && (
                    <>
                      <button
                        type="button"
                        onClick={() => moveShot(-1)}
                        aria-label="Previous fullscreen screenshot"
                        className="p-1.5 rounded-lg border border-[#493957] text-white"
                      >
                        <ArrowLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => moveShot(1)}
                        aria-label="Next fullscreen screenshot"
                        className="p-1.5 rounded-lg border border-[#493957] text-white"
                      >
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </>
                  )}
                  <button
                    type="button"
                    onClick={() => setZoomed((z) => !z)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#493957] text-xs text-white"
                  >
                    {zoomed ? (
                      <>
                        <ZoomOut className="w-3.5 h-3.5" /> Fit
                      </>
                    ) : (
                      <>
                        <ZoomIn className="w-3.5 h-3.5" /> Zoom in
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setLightboxOpen(false);
                      setZoomed(false);
                    }}
                    aria-label="Close enlarged screenshot"
                    className="p-1.5 rounded-lg border border-[#493957] text-white"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="p-2 bg-[#050507]">
                <img
                  src={currentShot.url}
                  alt={currentShot.caption}
                  loading="lazy"
                  decoding="async"
                  onClick={() => setZoomed((z) => !z)}
                  className={
                    zoomed
                      ? 'w-[max(125%,1366px)] max-w-none max-h-none block cursor-zoom-out'
                      : 'w-full max-h-[calc(95vh-70px)] object-contain block cursor-zoom-in mx-auto'
                  }
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
