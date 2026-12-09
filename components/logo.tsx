export function Logo({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-end font-sans text-[17px] leading-none font-extrabold tracking-[-0.05em] text-foreground uppercase ${className}`}
    >
      <span>Countd</span>
      <svg viewBox="2 2 20 20" className="mx-[0.04em] h-[0.74em] w-[0.74em] shrink-0" aria-hidden="true">
        <circle cx="12" cy="12" r="8.4" fill="none" stroke="currentColor" strokeWidth="2.8" />
        <path
          d="M12 12.35V6.15M12 12.35l4.85 2.95"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.35"
          strokeLinecap="round"
        />
      </svg>
      <span>wn</span>
      <span className="ml-[0.22em] text-[#2b7fff]">Widget</span>
    </span>
  )
}
