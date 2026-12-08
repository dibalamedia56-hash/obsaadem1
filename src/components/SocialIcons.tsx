interface SocialIconProps {
  id: string;
  className?: string;
}

export default function SocialIcon({ id, className = 'w-5 h-5' }: SocialIconProps) {
  switch (id) {
    case 'snapchat':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M12 2.75c-3.1 0-5.15 2.02-5.15 5.25 0 .64.08 1.4.18 2.05-.42.18-.9.26-1.38.18a.75.75 0 0 0-.62 1.3c.48.46 1.12.75 1.78.93-.35 1.18-1.26 2.38-2.6 2.9a.75.75 0 0 0 .14 1.43c.88.2 1.66.48 2.13.92.22.2.38.52.53.83.2.43.44.91 1.07 1.01.47.07.98-.06 1.54-.21.74-.2 1.57-.42 2.38-.42s1.64.22 2.38.42c.56.15 1.07.28 1.54.21.63-.1.87-.58 1.07-1.01.15-.31.31-.63.53-.83.47-.44 1.25-.72 2.13-.92a.75.75 0 0 0 .14-1.43c-1.34-.52-2.25-1.72-2.6-2.9.66-.18 1.3-.47 1.78-.93a.75.75 0 0 0-.62-1.3c-.48.08-.96 0-1.38-.18.1-.65.18-1.41.18-2.05 0-3.23-2.05-5.25-5.15-5.25Z" />
        </svg>
      );
    case 'facebook':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M13.5 21v-7.5h2.52l.38-2.92H13.5V8.72c0-.85.24-1.42 1.45-1.42h1.55V4.68A20.7 20.7 0 0 0 14.24 4.5c-2.24 0-3.77 1.37-3.77 3.88v2.2H7.95v2.92h2.52V21h3.03Z" />
        </svg>
      );
    case 'tiktok':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5 2.59 2.59 0 0 1-2.59-2.59 2.59 2.59 0 0 1 2.59-2.59c.27 0 .53.04.77.12V9.68a5.7 5.7 0 0 0-.77-.05A5.68 5.68 0 0 0 4.18 15.3 5.68 5.68 0 0 0 9.86 21a5.68 5.68 0 0 0 5.68-5.68V9.04a7.35 7.35 0 0 0 4.28 1.37V7.33a4.28 4.28 0 0 1-3.22-1.51Z" />
        </svg>
      );
    case 'youtube':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.75 12 4.75 12 4.75s-5.93 0-7.64.49A2.75 2.75 0 0 0 2.42 7.2 28.7 28.7 0 0 0 1.95 12a28.7 28.7 0 0 0 .47 4.81 2.75 2.75 0 0 0 1.94 1.95c1.71.49 7.64.49 7.64.49s5.93 0 7.64-.49a2.75 2.75 0 0 0 1.94-1.95c.31-1.59.47-3.2.47-4.81 0-1.61-.16-3.22-.47-4.81ZM10 15.1V8.9l5.35 3.1L10 15.1Z" />
        </svg>
      );
    case 'x':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M18.24 3H21l-6.02 6.88L22.06 21h-5.54l-4.34-5.67L7.22 21H4.46l6.44-7.36L4.12 3h5.68l3.92 5.18L18.24 3Zm-.97 16.2h1.53L8.96 4.71H7.32l9.95 14.49Z" />
        </svg>
      );
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <rect x="2.75" y="2.75" width="18.5" height="18.5" rx="5.25" />
          <circle cx="12" cy="12" r="4.1" />
          <circle cx="17.4" cy="6.6" r="0.9" fill="currentColor" stroke="none" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9.25" />
          <path d="M3 12h18" />
          <path d="M12 2.75a13.5 13.5 0 0 1 0 18.5 13.5 13.5 0 0 1 0-18.5Z" />
        </svg>
      );
  }
}
