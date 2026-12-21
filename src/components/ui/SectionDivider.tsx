/**
 * Subtle full-width horizontal hairline divider between sections.
 */
export function SectionDivider() {
  return (
    <div aria-hidden="true" className="w-full max-w-7xl mx-auto px-6 md:px-12">
      <div className="h-px w-full bg-slate-200/80 dark:bg-slate-800/80" />
    </div>
  );
}
