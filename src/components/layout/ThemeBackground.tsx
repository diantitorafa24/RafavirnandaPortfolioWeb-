/**
 * Fixed full-bleed halftone wave background that switches automatically
 * between light (/images/bg-light.jpg) and dark (/images/bg-dark.jpg) modes,
 * with a subtle scrim to preserve text contrast.
 */
export function ThemeBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-background">
      <img
        src="/images/bg-light.jpg"
        alt=""
        className="block dark:hidden w-full h-full object-cover opacity-55"
      />
      <img
        src="/images/bg-dark.jpg"
        alt=""
        className="hidden dark:block w-full h-full object-cover opacity-55"
      />
      <div className="absolute inset-0 bg-background/35" />
    </div>
  );
}
