interface SectionDividerProps {
  label?: string;
}

/**
 * High-contrast architectural section divider visible in both Light and Dark themes.
 */
export function SectionDivider({ label }: SectionDividerProps) {
  return (
    <div
      aria-hidden="true"
      className="w-full max-w-7xl mx-auto px-6 md:px-12 flex items-center gap-3 sm:gap-4"
    >
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-text-primary/30 to-text-primary/45" />
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-text-primary/25 bg-background/90 backdrop-blur-sm shadow-sm shrink-0">
        <span className="w-1.5 h-1.5 rotate-45 bg-text-primary/80" />
        {label && (
          <span className="font-mono text-[10px] font-bold tracking-[0.2em] uppercase text-text-secondary">
            {label}
          </span>
        )}
        <span className="w-1.5 h-1.5 rotate-45 bg-text-primary/80" />
      </div>
      <div className="h-px flex-1 bg-gradient-to-l from-transparent via-text-primary/30 to-text-primary/45" />
    </div>
  );
}
