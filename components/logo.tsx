import { cn } from "cn"

export function Logo({ className = "", light = false }: { className?: string; light?: boolean }) {
  return (
    <span
      className={cn(
        "inline-block font-sans leading-none font-extrabold tracking-[-0.05em] uppercase",
        light ? "text-[15px] text-white" : "text-[clamp(13px,4.2vw,16px)] text-foreground sm:text-[25.5px]",
        className,
      )}
    >
      {"Countd"}<svg
        viewBox="2.1 2.1 19.8 19.8"
        className="mx-[0.015em] inline-block h-[0.9em] w-[0.9em] translate-y-[0.07cap] align-baseline"
        style={{ height: "1.14cap", width: "1.14cap" }}
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="8.35" fill="none" stroke="currentColor" strokeWidth="2.9" />
        <path d="M12 12.2V6.2M12 12.2l4.7 2.85" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      </svg>{"wn"}
      <span className="ml-[0.22em] text-[#2b7fff]">Widget</span>
    </span>
  )
}
