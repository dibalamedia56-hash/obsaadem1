import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { SocialChannel } from '../data/portfolioData';
import { usePortfolio } from '../context/PortfolioContext';
import SocialIcon from './SocialIcons';

export default function SocialSection() {
  const { socialLinks } = usePortfolio();

  return (
    <section id="social" className="py-20 sm:py-28 border-b border-white/[0.08] bg-[#08080A]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-2xl">
            <p className="text-sm font-medium text-[#D4AF37] tabular-nums">
              06. Social Media
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#F4F1EA]">
              Connect Across Channels
            </h2>
            <p className="text-base text-[#A39E93] leading-relaxed">
              Follow ongoing content across YouTube, TikTok, Instagram, X, Facebook, and Snapchat.
            </p>
          </div>
          <p className="text-xs text-[#A39E93] tabular-nums">
            {socialLinks.length} Official Profiles
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {socialLinks.map((channel, idx) => {
            const docKey = (channel as SocialChannel & { docId?: string }).docId || channel.id;
            return (
              <motion.a
                key={docKey}
                href={channel.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
              className="group p-6 sm:p-7 rounded-2xl bg-[#0D0D10] border border-white/[0.08] hover:border-[#D4AF37]/45 transition-colors duration-200 flex flex-col justify-between gap-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-4 min-w-0">
                  <span className="w-11 h-11 rounded-xl bg-[#141418] border border-white/10 group-hover:border-[#D4AF37]/45 flex items-center justify-center text-[#D4AF37] shrink-0 transition-colors">
                    <SocialIcon id={channel.id} className="w-5 h-5" />
                  </span>
                  <div className="space-y-0.5 min-w-0">
                    <h3 className="font-display text-2xl font-semibold text-[#F4F1EA] group-hover:text-[#D4AF37] transition-colors truncate">
                      {channel.platform}
                    </h3>
                    <p className="text-xs font-medium text-[#D4AF37] truncate">{channel.handle}</p>
                  </div>
                </div>
                <span className="w-9 h-9 rounded-lg border border-white/10 group-hover:border-[#D4AF37]/50 flex items-center justify-center text-[#A39E93] group-hover:text-[#D4AF37] transition-colors shrink-0">
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>

              <p className="text-sm leading-relaxed text-[#A39E93]">{channel.focus}</p>
            </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
