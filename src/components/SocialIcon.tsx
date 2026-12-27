import { SocialLink } from '../types';

interface SocialIconProps {
  name: SocialLink['name'];
  className?: string;
}

export function SocialIcon({ name, className = 'w-4 h-4' }: SocialIconProps) {
  switch (name) {
    case 'Facebook':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.6V4.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H7.5v3h2.8v8h3.2z" />
        </svg>
      );
    case 'Instagram':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'TikTok':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M16.6 5.8A4.2 4.2 0 0 1 15 3h-3.1v12.4a2.6 2.6 0 1 1-2.6-2.6c.3 0 .6 0 .9.1V9.7a5.7 5.7 0 0 0-.9-.1 5.7 5.7 0 1 0 5.7 5.7V8.8a7.3 7.3 0 0 0 4.3 1.4V7.1a4.2 4.2 0 0 1-2.7-1.3z" />
        </svg>
      );
    case 'YouTube':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5a2.7 2.7 0 0 0-1.9 1.9A28.7 28.7 0 0 0 2 12a28.7 28.7 0 0 0 .4 4.8 2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9A28.7 28.7 0 0 0 22 12a28.7 28.7 0 0 0-.4-4.8zM10 15.2V8.8L15.6 12 10 15.2z" />
        </svg>
      );
  }
}
