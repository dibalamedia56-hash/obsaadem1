import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, X } from 'lucide-react';
import { ArticleItem } from '../data/portfolioData';
import { usePortfolio } from '../context/PortfolioContext';

export default function WritingSection() {
  const { articles } = usePortfolio();
  const [activeArticle, setActiveArticle] = useState<ArticleItem | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveArticle(null);
      }
    };
    if (activeArticle) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [activeArticle]);

  return (
    <section id="writing" className="py-20 sm:py-28 border-b border-white/[0.08]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="space-y-3 max-w-2xl mb-12">
          <p className="text-sm font-medium text-[#D4AF37] tabular-nums">
            05. Featured Writing
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#F4F1EA]">
            Essays &amp; Field Notes
          </h2>
          <p className="text-base text-[#A39E93] leading-relaxed">
            Reflections on artificial intelligence, visual culture, and building calm, durable
            software for the open web.
          </p>
        </div>

        {/* 3-Column Editorial Monograph Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {articles.map((article, idx) => (
            <motion.article
              key={article.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="group p-6 sm:p-7 rounded-2xl bg-[#0D0D10] border border-white/[0.08] hover:border-[#D4AF37]/40 transition-colors duration-200 flex flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#A39E93] tabular-nums">
                  <span className="text-[#D4AF37] font-medium">{article.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.date}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.readTime}</span>
                </div>

                <h3 className="font-display text-2xl font-semibold leading-snug text-[#F4F1EA] group-hover:text-[#D4AF37] transition-colors">
                  {article.title}
                </h3>

                <p className="text-sm leading-relaxed text-[#A39E93]">{article.excerpt}</p>
              </div>

              <div className="pt-5 border-t border-white/[0.08] flex items-center justify-between">
                <span className="text-xs text-[#A39E93]">By Obsa Adem</span>
                <button
                  type="button"
                  onClick={() => setActiveArticle(article)}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#D4AF37] hover:text-[#E8C967] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded-sm"
                >
                  <span>Read Essay</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Article Reader Modal */}
      {activeArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#050505]/88 backdrop-blur-md"
          onClick={() => setActiveArticle(null)}
        >
          <article
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#0D0D10] border border-[#D4AF37]/30 p-6 sm:p-10 space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-6 border-b border-white/[0.08]">
              <div className="space-y-2">
                <p className="text-xs text-[#A39E93] tabular-nums">
                  <span className="text-[#D4AF37] font-medium">{activeArticle.category}</span>
                  {' · '}
                  {activeArticle.date}
                  {' · '}
                  {activeArticle.readTime}
                </p>
                <h3
                  id="article-modal-title"
                  className="font-display text-2xl sm:text-4xl font-semibold leading-tight text-[#F4F1EA]"
                >
                  {activeArticle.title}
                </h3>
                <p className="text-xs text-[#A39E93]">Written by Obsa Adem</p>
              </div>

              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label="Close article reader"
                className="w-10 h-10 rounded-lg border border-white/10 flex items-center justify-center text-[#A39E93] hover:text-[#F4F1EA] hover:border-[#D4AF37]/50 transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-5 text-base leading-[1.8] text-[#F4F1EA]/90">
              {activeArticle.paragraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            <div className="p-5 rounded-xl bg-[#141418] border border-white/[0.08] space-y-1.5">
              <p className="text-xs font-medium text-[#D4AF37]">Key Perspective</p>
              <p className="font-display text-lg sm:text-xl italic text-[#F4F1EA]">
                “{activeArticle.keyTakeaway}”
              </p>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                className="px-5 py-2.5 text-xs font-semibold text-[#050505] bg-[#D4AF37] hover:bg-[#E8C967] rounded-lg transition-colors cursor-pointer"
              >
                Done Reading
              </button>
            </div>
          </article>
        </div>
      )}
    </section>
  );
}
