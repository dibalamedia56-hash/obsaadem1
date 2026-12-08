import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GalleryItem } from '../data/portfolioData';
import { usePortfolio } from '../context/PortfolioContext';

function GoldenRatioVectorPlate() {
  return (
    <div className="w-full h-full bg-[#08080A] flex items-center justify-center p-8 relative overflow-hidden">
      <svg
        viewBox="0 0 400 300"
        className="w-full h-full max-w-[340px]"
        aria-hidden="true"
      >
        <rect
          x="20"
          y="20"
          width="360"
          height="260"
          fill="none"
          stroke="#D4AF37"
          strokeOpacity="0.3"
          strokeWidth="1"
        />
        <line
          x1="242"
          y1="20"
          x2="242"
          y2="280"
          stroke="#D4AF37"
          strokeOpacity="0.28"
          strokeWidth="1"
        />
        <line
          x1="242"
          y1="180"
          x2="380"
          y2="180"
          stroke="#D4AF37"
          strokeOpacity="0.28"
          strokeWidth="1"
        />
        <circle
          cx="131"
          cy="150"
          r="92"
          fill="none"
          stroke="#D4AF37"
          strokeOpacity="0.65"
          strokeWidth="1.2"
        />
        <circle
          cx="131"
          cy="150"
          r="56"
          fill="none"
          stroke="#F4F1EA"
          strokeOpacity="0.22"
          strokeWidth="0.9"
        />
        <path
          d="M 20 280 Q 242 20 380 180"
          fill="none"
          stroke="#D4AF37"
          strokeWidth="1.25"
        />
        <circle cx="242" cy="180" r="3.5" fill="#D4AF37" />
      </svg>
    </div>
  );
}

export default function GallerySection() {
  const { gallery } = usePortfolio();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const activeItem: GalleryItem | null =
    activeIndex !== null && gallery[activeIndex] ? gallery[activeIndex] : null;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (activeIndex === null || gallery.length === 0) return;
      if (e.key === 'Escape') {
        setActiveIndex(null);
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % gallery.length
        );
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + gallery.length) % gallery.length
        );
      }
    };
    if (activeIndex !== null) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [activeIndex, gallery.length]);

  return (
    <section id="gallery" className="py-20 sm:py-28 border-b border-white/[0.08] bg-[#08080A]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-2xl">
            <p className="text-sm font-medium text-[#D4AF37] tabular-nums">
              04. Portfolio Gallery
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#F4F1EA]">
              Visual Studies &amp; Selected Frames
            </h2>
            <p className="text-base text-[#A39E93] leading-relaxed">
              Curated frames exploring light, architecture, precision optics, and digital form.
              Select any plate to inspect in fullscreen view.
            </p>
          </div>
          <p className="text-xs text-[#A39E93] tabular-nums">
            {gallery.length} Curated Plates
          </p>
        </div>

        {/* Media-First Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 auto-rows-[260px] sm:auto-rows-[280px]">
          {gallery.map((item, idx) => {
            const spanClass =
              item.span === 'wide'
                ? 'sm:col-span-2 lg:col-span-2'
                : item.span === 'tall'
                ? 'sm:row-span-2'
                : '';

            return (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                className={`group relative rounded-2xl overflow-hidden bg-[#0D0D10] border border-white/[0.08] hover:border-[#D4AF37]/45 transition-colors duration-200 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${spanClass}`}
              >
                {item.isVectorPlate ? (
                  <GoldenRatioVectorPlate />
                ) : item.image && !failedImages[item.id] ? (
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                    }
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-gradient-to-br from-[#141418] to-[#050505]">
                    <span className="font-display text-2xl text-[#D4AF37]">{item.title}</span>
                    <span className="mt-1 text-xs text-[#A39E93]">{item.medium}</span>
                  </div>
                )}

                {/* Measured Contrast Scrim */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/90 via-[#050505]/25 to-transparent opacity-85 group-hover:opacity-95 transition-opacity duration-200 pointer-events-none" />

                <div className="absolute top-4 right-4 w-9 h-9 rounded-lg bg-[#050505]/70 border border-white/10 flex items-center justify-center text-[#F4F1EA] opacity-80 group-hover:opacity-100 group-hover:border-[#D4AF37]/50 group-hover:text-[#D4AF37] transition-all">
                  <Expand className="w-4 h-4" />
                </div>

                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-end justify-between gap-4">
                  <div className="space-y-1">
                    <p className="text-xs text-[#D4AF37] tabular-nums">
                      {item.medium} · {item.year}
                    </p>
                    <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#F4F1EA]">
                      {item.title}
                    </h3>
                  </div>
                  <span className="hidden sm:inline text-xs text-[#A39E93] tabular-nums whitespace-nowrap">
                    {item.cameraNote}
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Lightbox Viewer */}
      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 flex flex-col justify-between p-4 sm:p-8 bg-[#050505]/95 backdrop-blur-lg"
          onClick={() => setActiveIndex(null)}
        >
          {/* Top Bar */}
          <div
            className="flex items-center justify-between gap-4 max-w-[1200px] w-full mx-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="text-xs sm:text-sm text-[#A39E93] tabular-nums">
              Plate 0{activeIndex + 1} / 0{gallery.length} · {activeItem.cameraNote}
            </p>
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close lightbox"
              className="w-11 h-11 rounded-lg border border-white/15 flex items-center justify-center text-[#F4F1EA] hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Center Media */}
          <div
            className="relative flex-1 my-4 flex items-center justify-center max-w-[1100px] w-full mx-auto min-h-0"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() =>
                setActiveIndex(
                  (activeIndex - 1 + gallery.length) % gallery.length
                )
              }
              aria-label="Previous gallery plate"
              className="hidden sm:flex w-11 h-11 rounded-lg bg-[#0D0D10]/90 border border-white/15 items-center justify-center text-[#F4F1EA] hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors mr-4 shrink-0 cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="w-full h-full max-h-[68vh] rounded-2xl overflow-hidden bg-[#0D0D10] border border-white/10 flex items-center justify-center">
              {activeItem.isVectorPlate ? (
                <GoldenRatioVectorPlate />
              ) : activeItem.image && !failedImages[activeItem.id] ? (
                <img
                  src={activeItem.image}
                  alt={activeItem.imageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full max-h-[68vh] object-contain"
                />
              ) : (
                <div className="p-12 text-center text-[#A39E93]">{activeItem.title}</div>
              )}
            </div>

            <button
              type="button"
              onClick={() =>
                setActiveIndex((activeIndex + 1) % gallery.length)
              }
              aria-label="Next gallery plate"
              className="hidden sm:flex w-11 h-11 rounded-lg bg-[#0D0D10]/90 border border-white/15 items-center justify-center text-[#F4F1EA] hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors ml-4 shrink-0 cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Bottom Caption & Mobile Controls */}
          <div
            className="max-w-[1200px] w-full mx-auto flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-t border-white/10 pt-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="space-y-1 max-w-2xl">
              <h3
                id="lightbox-title"
                className="font-display text-2xl sm:text-3xl font-semibold text-[#F4F1EA]"
              >
                {activeItem.title}
              </h3>
              <p className="text-sm text-[#A39E93]">{activeItem.caption}</p>
            </div>

            <div className="flex sm:hidden items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  setActiveIndex(
                    (activeIndex - 1 + gallery.length) % gallery.length
                  )
                }
                className="flex-1 min-h-[44px] px-4 py-2 rounded-lg border border-white/15 text-xs font-medium text-[#F4F1EA]"
              >
                Previous
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((activeIndex + 1) % gallery.length)
                }
                className="flex-1 min-h-[44px] px-4 py-2 rounded-lg border border-white/15 text-xs font-medium text-[#F4F1EA]"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
