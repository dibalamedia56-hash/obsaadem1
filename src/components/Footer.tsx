import { ArrowUp, Lock, Mail } from 'lucide-react';
import { SITE_DOMAIN, SocialChannel } from '../data/portfolioData';
import { usePortfolio } from '../context/PortfolioContext';
import SocialIcon from './SocialIcons';

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Writing', href: '#writing' },
  { label: 'Social', href: '#social' },
  { label: 'Contact', href: '#contact' },
];

interface FooterProps {
  onOpenAdmin: () => void;
}

export default function Footer({ onOpenAdmin }: FooterProps) {
  const { profile, socialLinks } = usePortfolio();
  const contactEmail = profile.contactEmail || 'obsaadem65@gmail.com';
  const brandName = profile.name || 'OBSA ADEM';

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/[0.08] bg-[#050505] py-10 sm:py-12">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <p className="font-display text-2xl font-semibold tracking-[0.14em] text-[#F4F1EA]">
              {brandName}
            </p>
            <p className="text-xs text-[#A39E93]">
              {SITE_DOMAIN} · {contactEmail}
            </p>
          </div>

          <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs font-medium text-[#A39E93] hover:text-[#D4AF37] transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Social Media Icons Row */}
        <div className="pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="flex flex-wrap items-center gap-2.5">
            {socialLinks.map((channel) => {
              const docKey =
                (channel as SocialChannel & { docId?: string }).docId || channel.id;
              return (
                <a
                  key={docKey}
                  href={channel.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${channel.platform} (${channel.handle})`}
                  title={`${channel.platform} · ${channel.handle}`}
                  className="w-10 h-10 rounded-lg bg-[#0D0D10] border border-white/10 hover:border-[#D4AF37] text-[#A39E93] hover:text-[#D4AF37] flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                >
                  <SocialIcon id={channel.id} className="w-4 h-4" />
                </a>
              );
            })}
            <a
              href={`mailto:${contactEmail}`}
              aria-label={`Email ${contactEmail}`}
              title={`Email ${contactEmail}`}
              className="w-10 h-10 rounded-lg bg-[#0D0D10] border border-white/10 hover:border-[#D4AF37] text-[#A39E93] hover:text-[#D4AF37] flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-between sm:justify-end gap-5 sm:gap-6">
            <p className="text-xs text-[#A39E93]">
              © 2026 {brandName}. All rights reserved.
            </p>

            <button
              type="button"
              onClick={onOpenAdmin}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A39E93]/80 hover:text-[#D4AF37] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded-sm"
            >
              <Lock className="w-3 h-3" />
              <span>Admin Portal</span>
            </button>

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 text-xs font-medium text-[#A39E93] hover:text-[#D4AF37] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded-sm"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
