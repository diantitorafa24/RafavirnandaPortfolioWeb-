/**
 * Fixed full-bleed halftone wave background that switches automatically
 * between light (/images/bg-light.jpg) and dark (/images/bg-dark.jpg) modes.
 * Renders portrait-native on mobile and 90deg-rotated landscape on desktop
 * so the halftone dots remain crisp without horizontal zoom/stretching.
 */
export function ThemeBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-background"
    >
      {/* Mobile (Portrait): native 9:16 fit */}
      <div className="md:hidden w-full h-full">
        <img
          src="/images/bg-light.jpg"
          alt=""
          className="block dark:hidden w-full h-full object-cover opacity-60"
        />
        <img
          src="/images/bg-dark.jpg"
          alt=""
          className="hidden dark:block w-full h-full object-cover opacity-60"
        />
      </div>

      {/* Desktop / Laptop (Landscape): rotated 90deg so portrait image fills 16:9 without zooming */}
      <div className="hidden md:flex items-center justify-center w-full h-full">
        <div className="w-[100vh] h-[100vw] rotate-90 shrink-0">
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
        </div>
      </div>

      <div className="absolute inset-0 bg-background/35" />
    </div>
  );
}
