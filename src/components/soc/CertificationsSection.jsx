import { useCallback, useEffect, useState } from 'react';
import {
  Award,
  ChevronLeft,
  ChevronRight,
  Download,
  Eye,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { certificates, violetAssets } from '../../data/socPortfolioAdapter';

export default function CertificationsSection() {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [zoomed, setZoomed] = useState(false);

  const count = certificates.length;
  const allPdfUrl = violetAssets['Raja-Credentials.pdf'] || '';

  const selected =
    selectedIndex !== null && certificates[selectedIndex]
      ? (() => {
          const [title, issuer, date, file, type] = certificates[selectedIndex];
          return {
            index: selectedIndex,
            title,
            issuer,
            date,
            file,
            type,
            url: violetAssets[file] || '',
            isServiceNow: file === 'servicenow-csa.webp',
          };
        })()
      : null;

  const stepCredential = useCallback(
    (delta) => {
      if (count < 2) return;
      setZoomed(false);
      setSelectedIndex((prev) =>
        prev === null ? 0 : (prev + delta + count) % count
      );
    },
    [count]
  );

  useEffect(() => {
    if (selectedIndex === null) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setSelectedIndex(null);
        setZoomed(false);
        return;
      }
      if (e.altKey || e.metaKey || e.ctrlKey) return;
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stepCredential(-1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        stepCredential(1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [selectedIndex, stepCredential]);

  return (
    <section
      id="credentials"
      className="relative py-20 sm:py-24 border-b border-white/[0.07]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#C4B5FD]">
              // 05 &nbsp; CREDENTIALS
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
              Verified Credentials
            </h2>
            <p className="text-sm sm:text-base text-[#A1A1AA] max-w-2xl">
              Certifications and completed courses.
            </p>
          </div>

          {allPdfUrl && (
            <a
              href={allPdfUrl}
              download="Raja-Credentials.pdf"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-[#15111f] border border-[#554569] hover:border-[#C4B5FD] transition-colors self-start md:self-auto"
            >
              <Download className="w-4 h-4 text-[#C4B5FD]" />
              All {count} credentials · PDF
            </a>
          )}
        </div>

        {/* 12-column grid on desktop: 4 recent credentials across top row, 3 remaining below */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
          {certificates.map(([title, issuer, date, file, type], idx) => {
            const url = violetAssets[file] || '';
            const isServiceNow = file === 'servicenow-csa.webp';
            const spanClass = idx < 4 ? 'lg:col-span-3' : 'lg:col-span-4';

            return (
              <motion.article
                key={file}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.42,
                  delay: Math.min(idx * 0.05, 0.25),
                  ease: 'easeOut',
                }}
                className={`${spanClass} soc-glass soc-glass-hover rounded-2xl overflow-hidden flex flex-col justify-between`}
              >
                <div>
                  <button
                    type="button"
                    onClick={() => {
                      setZoomed(false);
                      setSelectedIndex(idx);
                    }}
                    aria-label={`Preview ${issuer} — ${title}`}
                    className="block w-full bg-[#090812] border-b border-[#8B5CF6]/20 p-3 focus:outline-none"
                  >
                    {isServiceNow ? (
                      <div className="servicenow-crop-box rounded-lg">
                        <img src={url} alt={title} loading="lazy" decoding="async" />
                      </div>
                    ) : (
                      <img
                        src={url}
                        alt={title}
                        loading="lazy"
                        decoding="async"
                        className="w-full aspect-[142/100] object-contain rounded-lg bg-white"
                      />
                    )}
                  </button>

                  <div className="p-5 space-y-2">
                    <div className="flex items-start justify-between gap-2 font-mono text-[11px]">
                      <span className="inline-flex items-center gap-1.5 text-[#C4B5FD]">
                        <Award className="w-3.5 h-3.5 text-[#A855F7] shrink-0" />
                        <span>{type.replace('Course completion ·', 'Course ·')}</span>
                      </span>
                      <span className="text-[#A1A1AA] shrink-0">{date}</span>
                    </div>
                    <h3 className="font-display text-base sm:text-lg font-bold text-white leading-snug">
                      {title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#A1A1AA]">{issuer}</p>
                  </div>
                </div>

                <div className="px-5 pb-5 flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setZoomed(false);
                      setSelectedIndex(idx);
                    }}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-white bg-[#8B5CF6]/25 hover:bg-[#8B5CF6]/40 border border-[#8B5CF6]/45 transition-colors"
                  >
                    <Eye className="w-3.5 h-3.5 text-[#C4B5FD]" />
                    Preview
                  </button>
                  <a
                    href={url}
                    download={file}
                    aria-label={`Download ${title}`}
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-[#C4B5FD] bg-[#0D0B16] border border-white/10 hover:border-[#A855F7] transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Certificate Modal with Previous / Next + Zoom + Download */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              setSelectedIndex(null);
              setZoomed(false);
            }}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl max-h-[92vh] overflow-auto rounded-2xl bg-[#0D0B16] border border-[#8B5CF6]/45 shadow-2xl"
            >
              <div className="sticky top-0 z-10 px-5 py-3.5 bg-[#0D0B16]/95 border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-mono text-[11px] text-[#C4B5FD]">
                    Credential {selected.index + 1} / {count} · {selected.issuer} · {selected.date} · {selected.type}
                  </p>
                  <h3
                    id="cert-modal-title"
                    className="font-display text-base sm:text-lg font-bold text-white truncate"
                  >
                    {selected.title}
                  </h3>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    aria-label="Previous credential"
                    onClick={() => stepCredential(-1)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#554569] text-xs text-white hover:border-[#A855F7]"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" /> Previous
                  </button>
                  <button
                    type="button"
                    aria-label="Next credential"
                    onClick={() => stepCredential(1)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#554569] text-xs text-white hover:border-[#A855F7]"
                  >
                    Next <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-pressed={zoomed}
                    onClick={() => setZoomed((z) => !z)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#554569] text-xs text-white hover:border-[#A855F7]"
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
                  <a
                    href={selected.url}
                    download={selected.file}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-[#8B5CF6] to-[#A855F7]"
                  >
                    <Download className="w-3.5 h-3.5" /> Download image
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedIndex(null);
                      setZoomed(false);
                    }}
                    aria-label="Close certificate preview"
                    className="p-1.5 rounded-lg border border-[#554569] text-white hover:border-[#A855F7]"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="p-4 sm:p-6 bg-[#07060d] overflow-auto">
                {selected.isServiceNow ? (
                  <div
                    onClick={() => setZoomed((z) => !z)}
                    className={`servicenow-crop-box mx-auto rounded-xl ${
                      zoomed
                        ? 'w-[max(145%,960px)] max-w-none cursor-zoom-out'
                        : 'max-w-2xl cursor-zoom-in'
                    }`}
                  >
                    <img src={selected.url} alt={selected.title} />
                  </div>
                ) : (
                  <img
                    src={selected.url}
                    alt={selected.title}
                    onClick={() => setZoomed((z) => !z)}
                    className={
                      zoomed
                        ? 'w-[max(145%,960px)] max-w-none mx-auto rounded-xl cursor-zoom-out'
                        : 'w-full max-h-[66vh] object-contain mx-auto rounded-xl cursor-zoom-in'
                    }
                  />
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
