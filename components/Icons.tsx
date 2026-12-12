export function InstagramIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.6" cy="6.4" r="0.6" fill="currentColor" />
    </svg>
  );
}

export function FacebookIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.5c0-.9.3-1.6 1.6-1.6h1.7V4.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.4H7.3v3.2h2.8V22h3.4z" />
    </svg>
  );
}

export function TikTokIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M16.6 3c.3 2.2 1.6 3.6 3.9 3.8v2.6c-1.4.1-2.7-.3-3.9-1v6.1c0 3.6-2.6 6.1-6 6.1-3.2 0-5.7-2.4-5.7-5.6 0-3.6 3.1-6.2 6.8-5.6v2.8c-1.8-.4-3.9.6-3.9 2.8 0 1.6 1.2 2.8 2.8 2.8 1.8 0 3-1.2 3-3.3V3h3z" />
    </svg>
  );
}

export function YelpIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6-4.5-4.2 6.1-.7L12 3z" />
    </svg>
  );
}

export function FlameIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12.6 2c.4 3-1.3 4.6-2.8 6.2C8.4 9.7 7 11.2 7 13.8A5 5 0 0 0 12 19a5 5 0 0 0 5-5.2c0-1.7-.7-3-1.6-4 .1 1.3-.4 2.4-1.4 2.9.6-3.5-.2-7.3-1.4-10.7zM12 22c-3.9 0-7-3-7-6.9 0-1 .2-2 .6-2.8.2 2.4 2.3 4.3 4.6 4.3-1-1.4-1.2-3.1-.2-4.8.4 1.6 1.6 2.6 3 2.6 1.6 0 2.8-1.2 2.9-2.8 1.3 1 2.1 2.6 2.1 4.4C18 19.3 15.4 22 12 22z" />
    </svg>
  );
}
