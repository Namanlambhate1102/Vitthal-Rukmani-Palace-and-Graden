export function Emblem({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <path d="M8 36V18a12 12 0 0 1 24 0v18" stroke="currentColor" strokeWidth="1.5" />
      <path d="M20 13l5 6.5-5 6.5-5-6.5z" stroke="currentColor" strokeWidth="1.5" />
      <path d="M4 36h32" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

/* The brand logo, transparent, with ivory lettering for dark backgrounds */
export function Logo({ full = false, className = '' }: { full?: boolean; className?: string }) {
  return (
    <img src={full ? '/logo-full.png' : '/logo-emblem.png'} alt="Vitthal Rukmani Palace & Garden logo"
      className={`object-contain ${className}`} />
  );
}
