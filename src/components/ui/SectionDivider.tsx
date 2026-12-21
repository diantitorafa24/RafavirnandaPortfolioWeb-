/**
 * Sharp, high-contrast horizontal divider between sections with a centered orange diamond node.
 */
export function SectionDivider() {
  return (
    <div aria-hidden="true" className="w-full max-w-7xl mx-auto px-6 md:px-12 py-2">
      <div className="relative flex items-center justify-center">
        <div className="h-[1.5px] w-full bg-gradient-to-r from-transparent via-slate-400/75 dark:via-slate-600/85 to-transparent" />
        <span className="absolute w-2.5 h-2.5 rotate-45 bg-[#F97316] ring-4 ring-background" />
      </div>
    </div>
  );
}
