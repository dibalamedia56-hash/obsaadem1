import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, User } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

const PROFILE_DETAILS = [
  {
    label: 'Full Name',
    value: 'Obsa Adem',
  },
  {
    label: 'Core Focus',
    value: 'Technology · Artificial Intelligence · Media',
  },
  {
    label: 'Craft',
    value: 'Web Development & Digital Experiences',
  },
  {
    label: 'Vision',
    value: 'Inspire, Share Knowledge & Build for the Future',
  },
];

const PILLARS = [
  {
    number: '01.',
    title: 'Meaningful Content',
    detail: 'Crafting media and stories that educate, resonate, and spark curiosity.',
  },
  {
    number: '02.',
    title: 'Web & AI Exploration',
    detail: 'Developing modern websites and integrating intelligent tools with human taste.',
  },
  {
    number: '03.',
    title: 'Future-Focused Impact',
    detail: 'Turning creative ideas into enduring digital products built to inspire.',
  },
];

export default function AboutSection() {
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
    <section id="about" className="py-20 sm:py-28 border-b border-white/[0.08]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start"
        >
          {/* Left Column: Structured Profile Layout */}
          <div className="lg:col-span-5 space-y-6">
            <p className="text-sm font-medium text-[#D4AF37] tabular-nums">01. About Me</p>

            <div className="p-6 sm:p-8 rounded-2xl bg-[#0D0D10] border border-[#D4AF37]/25 space-y-6">
              {/* Identity Header with Circular Profile Photo */}
              <div className="flex items-center gap-5">
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden bg-[#121216] border-2 border-[#D4AF37]/55 shadow-[0_14px_36px_-10px_rgba(212,175,55,0.28),0_10px_24px_-8px_rgba(0,0,0,0.9)] ring-4 ring-[#D4AF37]/10 shrink-0">
                  {showPhoto ? (
                    <img
                      src={imageUrl}
                      alt="Personal portrait of Obsa Adem"
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                      className="w-full h-full object-cover object-center scale-[1.01]"
                    />
                  ) : (
                    <div
                      aria-label="Profile photo placeholder"
                      className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#141418] to-[#08080A] text-[#D4AF37]"
                    >
                      <User className="w-7 h-7 stroke-[1.6]" />
                      <span className="mt-1 font-display text-xs tracking-[0.14em] text-[#A39E93]">
                        OA
                      </span>
                    </div>
                  )}
                </div>

                <div className="space-y-1 min-w-0">
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#F4F1EA]">
                    Obsa Adem
                  </h2>
                  <p className="text-xs sm:text-sm text-[#D4AF37]">
                    Creative Digital Enthusiast
                  </p>
                  <p className="text-xs text-[#A39E93]">
                    Tech · AI · Media · Innovation
                  </p>
                </div>
              </div>

              {/* Hairline-Separated Profile Attributes */}
              <dl className="divide-y divide-white/[0.08] border-t border-white/[0.08]">
                {PROFILE_DETAILS.map((item) => (
                  <div key={item.label} className="py-3.5 space-y-1">
                    <dt className="text-xs text-[#A39E93]">{item.label}</dt>
                    <dd className="text-sm font-medium text-[#F4F1EA]">{item.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="pt-2 flex items-center justify-between gap-4 border-t border-white/[0.08]">
                <a
                  href="#skills"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo('#skills');
                  }}
                  className="inline-flex items-center gap-1.5 pt-3 text-xs sm:text-sm font-semibold text-[#D4AF37] hover:text-[#E8C967] transition-colors"
                >
                  <span>Explore Capabilities</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo('#contact');
                  }}
                  className="pt-3 text-xs sm:text-sm font-medium text-[#A39E93] hover:text-[#F4F1EA] transition-colors"
                >
                  Connect
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Personal Introduction & Biography */}
          <div className="lg:col-span-7 space-y-8 lg:pt-8">
            <div className="space-y-4">
              <h3 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.1] text-[#F4F1EA]">
                {profile.aboutHeading}
              </h3>
              <p className="text-xs sm:text-sm text-[#A39E93]">
                Personal Introduction &amp; Vision
              </p>
            </div>

            <div className="space-y-5 text-base sm:text-lg leading-[1.8] text-[#F4F1EA]/90">
              <p>{profile.aboutBio1}</p>
              <p className="text-[#A39E93]">{profile.aboutBio2}</p>
              <p className="pt-4 border-t border-white/[0.08] font-display text-xl sm:text-2xl italic leading-relaxed text-[#F4F1EA]">
                “{profile.aboutVision}”
              </p>
            </div>

            {/* Editorial Pillars */}
            <div className="pt-6 border-t border-white/[0.08] grid grid-cols-1 sm:grid-cols-3 gap-6">
              {PILLARS.map((item) => (
                <div key={item.number} className="space-y-2">
                  <span className="text-xs font-medium text-[#D4AF37] tabular-nums block">
                    {item.number}
                  </span>
                  <h4 className="text-base font-semibold text-[#F4F1EA]">{item.title}</h4>
                  <p className="text-sm leading-relaxed text-[#A39E93]">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
