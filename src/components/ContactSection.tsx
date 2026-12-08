import { useState, FormEvent } from 'react';
import { motion } from 'motion/react';
import { Check, Copy, Mail, Send } from 'lucide-react';
import { SocialChannel } from '../data/portfolioData';
import { usePortfolio } from '../context/PortfolioContext';
import SocialIcon from './SocialIcons';

const TOPICS = [
  'Website Development',
  'Artificial Intelligence Workflow',
  'Digital Media & Direction',
  'Innovation Advisory',
  'General Inquiry',
];

interface FormState {
  name: string;
  email: string;
  topic: string;
  message: string;
}

export default function ContactSection() {
  const { profile, socialLinks, submitContactMessage } = usePortfolio();
  const contactEmail = profile.contactEmail || 'obsaadem65@gmail.com';

  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    topic: TOPICS[0],
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactEmail);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!emailPattern.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please share a brief note (at least 10 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate() || submitting) return;
    setSubmitting(true);
    setSubmitError(null);
    try {
      await submitContactMessage({
        name: form.name,
        email: form.email,
        topic: form.topic,
        message: form.message,
      });
      setSubmitted(true);
    } catch {
      setSubmitError(
        'Unable to save your message online right now. You can send it directly via email below.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setForm({
      name: '',
      email: '',
      topic: TOPICS[0],
      message: '',
    });
    setErrors({});
    setSubmitError(null);
    setSubmitted(false);
  };

  const mailtoHref = `mailto:${contactEmail}?subject=${encodeURIComponent(
    `[OBSA ADEM] ${form.topic}`
  )}&body=${encodeURIComponent(
    `Hi Obsa,\n\nMy name is ${form.name || '[Your Name]'} (${form.email || 'no email provided'}).\n\n${form.message}`
  )}`;

  return (
    <section id="contact" className="py-20 sm:py-28">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start"
        >
          {/* Left Column: Direct Details */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <p className="text-sm font-medium text-[#D4AF37] tabular-nums">
                07. Contact Me
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.1] text-[#F4F1EA]">
                Let’s craft something{' '}
                <span className="italic font-medium text-[#D4AF37]">enduring.</span>
              </h2>
              <p className="text-base leading-relaxed text-[#A39E93]">
                Open to select collaborations in web engineering, artificial intelligence
                prototyping, creative media direction, and digital innovation consulting.
              </p>
            </div>

            <div className="pt-6 border-t border-white/[0.08] space-y-6">
              <div className="space-y-3">
                <p className="text-xs font-medium text-[#A39E93]">Direct Email</p>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${contactEmail}`}
                    className="inline-flex items-center gap-2 text-base sm:text-lg font-medium text-[#F4F1EA] hover:text-[#D4AF37] transition-colors break-all"
                  >
                    <Mail className="w-4 h-4 text-[#D4AF37] shrink-0" />
                    <span>{contactEmail}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] text-xs font-medium rounded-lg border border-white/15 text-[#A39E93] hover:text-[#F4F1EA] hover:border-[#D4AF37]/50 transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#D4AF37]" />
                        <span className="text-[#D4AF37]">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="pt-1">
                  <a
                    href={`mailto:${contactEmail}?subject=${encodeURIComponent('Hello Obsa Adem')}`}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] text-xs sm:text-sm font-semibold text-[#050505] bg-[#D4AF37] hover:bg-[#E8C967] rounded-lg transition-colors duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C967]"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Email Me Directly</span>
                  </a>
                </div>
              </div>

              <div className="pt-5 border-t border-white/[0.08] space-y-3">
                <p className="text-xs font-medium text-[#A39E93]">Social Media</p>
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
                        className="w-11 h-11 rounded-xl bg-[#0D0D10] border border-white/12 hover:border-[#D4AF37] text-[#A39E93] hover:text-[#D4AF37] flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                      >
                        <SocialIcon id={channel.id} className="w-4 h-4" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Form Card */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-9 rounded-2xl bg-[#0D0D10] border border-white/[0.08]">
              {submitted ? (
                <div className="py-8 space-y-6">
                  <div className="w-12 h-12 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37]">
                    <Check className="w-6 h-6" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-display text-3xl font-semibold text-[#F4F1EA]">
                      Message Sent to Obsa Adem
                    </h3>
                    <p className="text-sm sm:text-base text-[#A39E93] leading-relaxed">
                      Thank you, <span className="text-[#F4F1EA] font-medium">{form.name}</span>.
                      Your inquiry regarding <span className="text-[#D4AF37]">{form.topic}</span>{' '}
                      has been recorded. You can also launch your default email client directly
                      with your message pre-filled.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] text-xs sm:text-sm font-semibold text-[#050505] bg-[#D4AF37] hover:bg-[#E8C967] rounded-lg transition-colors"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Open in Email Client</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-5 py-3 min-h-[44px] text-xs sm:text-sm font-medium text-[#F4F1EA] border border-white/15 hover:border-[#D4AF37]/50 rounded-lg transition-colors cursor-pointer"
                    >
                      Send Another Note
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-[#F4F1EA]"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={form.name}
                        onChange={(e) => {
                          setForm({ ...form, name: e.target.value });
                          if (errors.name) setErrors({ ...errors, name: undefined });
                        }}
                        placeholder="Alex Morgan"
                        className="w-full px-4 py-3 min-h-[46px] rounded-xl bg-[#050505] border border-white/12 text-sm text-[#F4F1EA] placeholder:text-[#A39E93]/50 focus:outline-none focus:border-[#D4AF37] transition-colors"
                      />
                      {errors.name && (
                        <p className="text-xs text-amber-400" role="alert">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-[#F4F1EA]"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => {
                          setForm({ ...form, email: e.target.value });
                          if (errors.email) setErrors({ ...errors, email: undefined });
                        }}
                        placeholder="you@domain.com"
                        className="w-full px-4 py-3 min-h-[46px] rounded-xl bg-[#050505] border border-white/12 text-sm text-[#F4F1EA] placeholder:text-[#A39E93]/50 focus:outline-none focus:border-[#D4AF37] transition-colors"
                      />
                      {errors.email && (
                        <p className="text-xs text-amber-400" role="alert">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="contact-topic"
                      className="block text-xs font-medium text-[#F4F1EA]"
                    >
                      Project or Inquiry Focus
                    </label>
                    <select
                      id="contact-topic"
                      value={form.topic}
                      onChange={(e) => setForm({ ...form, topic: e.target.value })}
                      className="w-full px-4 py-3 min-h-[46px] rounded-xl bg-[#050505] border border-white/12 text-sm text-[#F4F1EA] focus:outline-none focus:border-[#D4AF37] transition-colors"
                    >
                      {TOPICS.map((topic) => (
                        <option key={topic} value={topic} className="bg-[#0D0D10] text-[#F4F1EA]">
                          {topic}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-[#F4F1EA]"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={form.message}
                      onChange={(e) => {
                        setForm({ ...form, message: e.target.value });
                        if (errors.message) setErrors({ ...errors, message: undefined });
                      }}
                      placeholder="Share a brief overview of your project, timeline, or idea..."
                      className="w-full px-4 py-3 rounded-xl bg-[#050505] border border-white/12 text-sm text-[#F4F1EA] placeholder:text-[#A39E93]/50 focus:outline-none focus:border-[#D4AF37] transition-colors resize-y"
                    />
                    {errors.message && (
                      <p className="text-xs text-amber-400" role="alert">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {submitError && (
                    <div
                      role="alert"
                      className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-400/30 text-xs text-amber-200 flex flex-wrap items-center justify-between gap-3"
                    >
                      <span>{submitError}</span>
                      <a
                        href={mailtoHref}
                        className="font-semibold text-[#D4AF37] underline underline-offset-4 whitespace-nowrap"
                      >
                        Open Email Client
                      </a>
                    </div>
                  )}

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="text-xs text-[#A39E93]">
                      Direct inquiries only. No automated mailing lists.
                    </p>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[46px] text-sm font-semibold text-[#050505] bg-[#D4AF37] hover:bg-[#E8C967] disabled:opacity-60 rounded-lg transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C967]"
                    >
                      <span>{submitting ? 'Sending...' : 'Send Message'}</span>
                      <Send className="w-4 h-4" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
