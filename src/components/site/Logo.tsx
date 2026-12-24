/** The "JA" monogram. */
export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden className={className}>
      <rect width="64" height="64" rx="14" className="fill-ink" />
      <g fill="none" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" className="stroke-cream">
        <path d="M15 18h12v22a8 8 0 0 1-16 0" />
        <path d="M31 48 42 17l11 31M35.5 37h13" />
      </g>
    </svg>
  );
}
