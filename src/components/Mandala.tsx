const spread = (n: number) => Array.from({ length: n }, (_, i) => i * (360 / n));

/** A rangoli-style line mandala, drawn in currentColor. */
export function Mandala({ className = '', spin = false }: { className?: string; spin?: boolean }) {
  return (
    <svg viewBox="-100 -100 200 200" fill="none" stroke="currentColor" strokeWidth="1"
      className={`mandala ${spin ? 'spin-slow' : ''} ${className}`} aria-hidden="true">
      <circle r="97" />
      <circle r="93" strokeDasharray="1 4" />
      {spread(24).map((a) => (
        <path key={`a${a}`} d="M0-90Q6-79 0-66Q-6-79 0-90Z" transform={`rotate(${a})`} />
      ))}
      <circle r="64" />
      {spread(16).map((a) => (
        <path key={`b${a}`} d="M0-62Q12-46 0-28Q-12-46 0-62Z" transform={`rotate(${a})`} />
      ))}
      {spread(12).map((a) => (
        <path key={`c${a}`} d="M0-26L7-18 0-10-7-18Z" transform={`rotate(${a})`} />
      ))}
      {spread(8).map((a) => (
        <path key={`d${a}`} d="M0-8Q4-4 0 0Q-4-4 0-8Z" transform={`rotate(${a})`} />
      ))}
      <circle r="2.5" />
    </svg>
  );
}
