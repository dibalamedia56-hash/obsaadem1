import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, User } from 'lucide-react';
import { FOCUS_HIGHLIGHTS, HERO_PORTRAIT } from '../data/portfolioData';
import { usePortfolio } from '../context/PortfolioContext';

export default function HeroSection() {
  const { profile } = usePortfolio();
  const [imgError, setImgError] = useState(false);

  const imageUrl = (profile.profileImageUrl || '').trim();
  const showPhoto = Boolean(imageUrl) && !imgError;

  useEffect(() => {
    setImgError(false);
  }, [imageUrl]);

  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-24 sm:pt-28 pb-12 sm:pb-16 border-b border-white/[0.08] bg-[#050505]"
    >
      {/* Subtle Black & Gold Atmospheric Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <div className="absolute -top-28 left-1/2 -translate-x-1/2 w-[900px] h-[520px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.12)_0%,rgba(212,175,55,0.03)_45%,transparent_72%)]" />
        <div className="absolute bottom-0 right-0 w-[620px] h-[420px] rounded-full bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.08)_0%,transparent_65%)]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent" />
      </div>

      <div className="relative max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Split-Screen Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Typographic Column with Animated Introduction */}
          <div className="lg:col-span-7 flex flex-col justify-between py-2 sm:py-6">
            <div className="space-y-6">
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="text-xs sm:text-sm font-medium text-[#D4AF37] tracking-[0.12em]"
              >
                {profile.tagline}
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-[clamp(2.75rem,5.4vw,4.85rem)] leading-[1.03] font-semibold tracking-tight text-[#F4F1EA]"
              >
                {profile.headline.includes('Obsa Adem.') ? (
                  <>
                    {profile.headline.replace('Obsa Adem.', '')}
                    <span className="italic font-medium text-[#D4AF37]">Obsa Adem.</span>
                  </>
                ) : (
                  profile.headline
                )}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
                className="max-w-xl text-base sm:text-lg leading-relaxed text-[#A39E93]"
              >
                {profile.heroIntro}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-wrap items-center gap-4 pt-2"
              >
                <a
                  href="#projects"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo('#projects');
                  }}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[44px] text-sm font-semibold text-[#050505] bg-[#D4AF37] hover:bg-[#E8C967] rounded-lg transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C967]"
                >
                  <span>Explore My Work</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>

                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo('#contact');
                  }}
                  className="inline-flex items-center justify-center px-6 py-3.5 min-h-[44px] text-sm font-medium text-[#F4F1EA] border border-[#D4AF37]/35 hover:border-[#D4AF37] hover:text-[#D4AF37] rounded-lg transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                >
                  Contact Me
                </a>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="mt-10 pt-6 border-t border-white/[0.08] flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-[#A39E93]"
            >
              <span>Technology</span>
              <span aria-hidden="true" className="text-[#D4AF37]">·</span>
              <span>Artificial Intelligence</span>
              <span aria-hidden="true" className="text-[#D4AF37]">·</span>
              <span>Media</span>
              <span aria-hidden="true" className="text-[#D4AF37]">·</span>
              <span>Digital Innovation</span>
            </motion.div>
          </div>

          {/* Right Column: Circular Black-and-Gold Personal Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1], delay: 0.14 }}
            className="lg:col-span-5 flex flex-col items-center justify-center py-4 lg:py-0"
          >
            <div className="relative flex flex-col items-center">
              {/* Soft Ambient Gold Halo */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-6 sm:-inset-8 rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.18)_0%,rgba(212,175,55,0.04)_52%,transparent_72%)]"
              />

              {/* Subtle Outer Orbital Ring */}
              <div className="relative p-2.5 sm:p-3.5 rounded-full border border-[#D4AF37]/25 bg-[#0A0A0D]/70 shadow-[0_24px_80px_-20px_rgba(212,175,55,0.28)]">
                {/* Main Circular Photo Container */}
                <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-[360px] lg:h-[360px] xl:w-[390px] xl:h-[390px] rounded-full overflow-hidden bg-[#0D0D10] border-2 border-[#D4AF37]/60 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.9),inset_0_0_24px_rgba(212,175,55,0.12)]">
                  {showPhoto ? (
                    <img
                      src={imageUrl}
                      alt={HERO_PORTRAIT.alt}
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                      className="w-full h-full object-cover object-center scale-[1.01]"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#121216] via-[#0B0B0E] to-[#050505]">
                      <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full border border-[#D4AF37]/45 bg-[#0D0D10] flex items-center justify-center mb-4 text-[#D4AF37] shadow-[0_0_24px_rgba(212,175,55,0.12)]">
                        <User className="w-9 h-9 sm:w-10 sm:h-10 stroke-[1.5]" />
                      </div>
                      <p className="font-display text-2xl sm:text-3xl text-[#F4F1EA]">
                        Obsa Adem
                      </p>
                      <p className="mt-1 text-xs text-[#A39E93]">
                        Profile Photo Placeholder
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Clean Caption Below Portrait */}
              <div className="mt-6 text-center space-y-1">
                <p className="font-display text-xl sm:text-2xl font-medium text-[#F4F1EA]">
                  Obsa Adem
                </p>
                <p className="text-xs text-[#A39E93]">
                  Creativity · Technology · Purpose
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Focus Strip Below Split */}
        <div className="mt-12 sm:mt-14 pt-8 border-t border-white/[0.08] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {FOCUS_HIGHLIGHTS.map((item) => (
            <div key={item.value} className="space-y-1.5">
              <p className="font-display text-2xl font-semibold text-[#D4AF37]">{item.value}</p>
              <p className="text-sm text-[#A39E93] leading-snug">{item.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Subtle Editorial Marquee Divider */}
      <div className="mt-12 sm:mt-14 border-t border-white/[0.06] pt-5 overflow-hidden">
        <div className="flex w-max animate-marquee whitespace-nowrap text-xs sm:text-sm tracking-[0.2em] text-[#A39E93]/75">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-8 pr-8" aria-hidden={dup === 1}>
              <span>technology</span>
              <span className="text-[#D4AF37]">·</span>
              <span>artificial intelligence</span>
              <span className="text-[#D4AF37]">·</span>
              <span>digital media</span>
              <span className="text-[#D4AF37]">·</span>
              <span>website development</span>
              <span className="text-[#D4AF37]">·</span>
              <span>digital innovation</span>
              <span className="text-[#D4AF37]">·</span>
              <span>editorial craft</span>
              <span className="text-[#D4AF37]">·</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
