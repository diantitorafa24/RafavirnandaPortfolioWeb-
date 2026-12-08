/**
 * Fixed full-bleed halftone wave background that smoothly crossfades
 * between light (/images/bg-light.jpg) and dark (/images/bg-dark.jpg) modes.
 * Renders portrait-native on mobile and 90deg-rotated landscape on desktop.
 */
export function ThemeBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-background transition-colors duration-700"
    >
      {/* Mobile (Portrait): native 9:16 fit */}
      <div className="md:hidden relative w-full h-full">
        <img
          src="/images/bg-light.jpg"
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-30 dark:opacity-0 transition-opacity duration-700 ease-in-out"
        />
        <img
          src="/images/bg-dark.jpg"
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-0 dark:opacity-55 transition-opacity duration-700 ease-in-out"
        />
      </div>

      {/* Desktop / Laptop (Landscape): rotated 90deg so portrait image fills 16:9 without zooming */}
      <div className="hidden md:flex items-center justify-center w-full h-full">
        <div className="relative w-[100vh] h-[100vw] rotate-90 shrink-0">
          <img
            src="/images/bg-light.jpg"
            alt=""
            className="absolute inset-0 w-full h-full object-cover opacity-25 dark:opacity-0 transition-opacity duration-700 ease-in-out"
          />
          <img
            src="/images/bg-dark.jpg"
            alt=""
            className="absolute inset-0 w-full h-full object-cover opacity-0 dark:opacity-50 transition-opacity duration-700 ease-in-out"
          />
        </div>
      </div>

      <div className="absolute inset-0 bg-white/60 dark:bg-[#0a0a0a]/40 transition-colors duration-700" />
    </div>
  );
}
