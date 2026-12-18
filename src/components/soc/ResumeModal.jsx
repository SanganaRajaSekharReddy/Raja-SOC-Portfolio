import { useEffect, useState } from 'react';
import {
  Download,
  ExternalLink,
  Maximize2,
  Minimize2,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { violetAssets } from '../../data/socPortfolioAdapter';

export default function ResumeModal({ open, onClose }) {
  const [fullscreen, setFullscreen] = useState(false);
  const [zoomed, setZoomed] = useState(false);

  const resumeUrl = violetAssets['RajaSekhar_Resume.pdf'] || '';
  const resumePreviewUrl = violetAssets['resume-preview.webp'] || '';

  useEffect(() => {
    if (!open) return undefined;
    setZoomed(false);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && resumeUrl && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-2 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="RajaSekhar_Resume.pdf Preview"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            onClick={(e) => e.stopPropagation()}
            className={`flex flex-col rounded-2xl overflow-hidden bg-[#0D0B16] border border-[#8B5CF6]/45 shadow-2xl ${
              fullscreen
                ? 'w-full h-[96vh] max-w-none'
                : 'w-full max-w-4xl max-h-[90vh]'
            }`}
          >
            <div className="px-4 sm:px-6 py-3.5 bg-[#120f20] border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-mono text-[11px] text-[#C4B5FD] uppercase">
                  Résumé Preview
                </p>
                <h2 className="font-display text-base sm:text-lg font-bold text-white">
                  RajaSekhar_Resume.pdf
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {resumePreviewUrl && (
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
                )}

                <a
                  href={resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#554569] text-xs text-[#C4B5FD] hover:text-white"
                >
                  <ExternalLink className="w-3.5 h-3.5" /> Open PDF
                </a>

                <button
                  type="button"
                  onClick={() => setFullscreen((f) => !f)}
                  aria-label={fullscreen ? 'Exit fullscreen' : 'Fullscreen viewer'}
                  className="p-2 rounded-lg border border-[#554569] text-white hover:border-[#A855F7]"
                >
                  {fullscreen ? (
                    <Minimize2 className="w-4 h-4" />
                  ) : (
                    <Maximize2 className="w-4 h-4" />
                  )}
                </button>

                <a
                  href={resumeUrl}
                  download="RajaSekhar_Resume.pdf"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-[#8B5CF6] to-[#A855F7]"
                >
                  <Download className="w-3.5 h-3.5" /> Download
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="p-2 rounded-lg border border-[#554569] text-white hover:border-[#A855F7]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-auto bg-[#07060d] p-3 sm:p-5">
              {resumePreviewUrl ? (
                <div className="bg-white rounded-lg overflow-hidden mx-auto">
                  <img
                    src={resumePreviewUrl}
                    alt="Sangana Raja Sekhar Reddy, Entry-Level SOC Analyst. Open the downloadable PDF to read or select the text."
                    onClick={() => setZoomed((z) => !z)}
                    className={
                      zoomed
                        ? 'w-[max(150%,1024px)] max-w-none block cursor-zoom-out'
                        : 'w-full h-auto max-w-3xl mx-auto block cursor-zoom-in'
                    }
                  />
                </div>
              ) : (
                <iframe
                  title="RajaSekhar_Resume.pdf"
                  src={resumeUrl}
                  className="w-full h-[75vh] border-0 rounded-lg"
                />
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
