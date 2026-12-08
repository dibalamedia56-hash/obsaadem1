import { useState } from 'react';
import { motion } from 'motion/react';
import { SKILL_DOMAINS } from '../data/portfolioData';

export default function SkillsSection() {
  const [activeId, setActiveId] = useState<string>('all');

  const visibleDomains =
    activeId === 'all' ? SKILL_DOMAINS : SKILL_DOMAINS.filter((d) => d.id === activeId);

  return (
    <section id="skills" className="py-20 sm:py-28 border-b border-white/[0.08] bg-[#08080A]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Header & Interactive Discipline Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-2xl">
            <p className="text-sm font-medium text-[#D4AF37] tabular-nums">02. Skills &amp; Craft</p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#F4F1EA]">
              Core Disciplines &amp; Capabilities
            </h2>
            <p className="text-base text-[#A39E93] leading-relaxed">
              A multidisciplinary toolkit spanning intelligent systems, full-stack web engineering,
              and modern media production.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter skills by discipline"
            className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#0D0D10] border border-white/[0.08] rounded-xl self-start"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeId === 'all'}
              onClick={() => setActiveId('all')}
              className={`px-3.5 py-2 min-h-[40px] text-xs font-medium rounded-lg transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                activeId === 'all'
                  ? 'bg-[#D4AF37] text-[#050505]'
                  : 'text-[#A39E93] hover:text-[#F4F1EA]'
              }`}
            >
              All Disciplines
            </button>
            {SKILL_DOMAINS.map((domain) => (
              <button
                key={domain.id}
                type="button"
                role="tab"
                aria-selected={activeId === domain.id}
                onClick={() => setActiveId(domain.id)}
                className={`px-3.5 py-2 min-h-[40px] text-xs font-medium rounded-lg transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                  activeId === domain.id
                    ? 'bg-[#D4AF37] text-[#050505]'
                    : 'text-[#A39E93] hover:text-[#F4F1EA]'
                }`}
              >
                {domain.title}
              </button>
            ))}
          </div>
        </div>

        {/* Disciplines Grid */}
        <div
          className={`grid gap-6 ${
            visibleDomains.length === 1 ? 'grid-cols-1 max-w-2xl' : 'grid-cols-1 md:grid-cols-2'
          }`}
        >
          {visibleDomains.map((domain, idx) => (
            <motion.article
              key={domain.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="p-6 sm:p-8 rounded-2xl bg-[#0D0D10] border border-white/[0.08] hover:border-[#D4AF37]/35 transition-colors duration-200 flex flex-col justify-between gap-6"
            >
              <div className="space-y-3">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#F4F1EA]">
                    {domain.title}
                  </h3>
                  <span className="text-xs font-medium text-[#D4AF37] tabular-nums">
                    {domain.index}.
                  </span>
                </div>
                <p className="text-sm sm:text-base leading-relaxed text-[#A39E93]">
                  {domain.summary}
                </p>
              </div>

              <div className="pt-5 border-t border-white/[0.08] grid grid-cols-1 sm:grid-cols-2 gap-y-2.5 gap-x-4">
                {domain.capabilities.map((cap) => (
                  <div key={cap} className="flex items-center gap-2.5 text-sm text-[#F4F1EA]/90">
                    <span className="w-1.5 h-px bg-[#D4AF37] shrink-0" aria-hidden="true" />
                    <span>{cap}</span>
                  </div>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
