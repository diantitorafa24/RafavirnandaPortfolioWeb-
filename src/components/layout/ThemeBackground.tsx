/**
 * Fixed full-bleed crumpled grid paper background that smoothly crossfades
 * between light (/images/bg-paper-light.jpg) and dark (/images/bg-paper-dark.jpg) modes.
 */
export function ThemeBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-background transition-colors duration-700"
    >
      <img
        src="/images/bg-paper-light.jpg"
        alt=""
        className="absolute inset-0 w-full h-full object-cover opacity-95 dark:opacity-0 transition-opacity duration-700 ease-in-out"
      />
      <img
        src="/images/bg-paper-dark.jpg"
        alt=""
        className="absolute inset-0 w-full h-full object-cover opacity-0 dark:opacity-95 transition-opacity duration-700 ease-in-out"
      />
    </div>
  );
}
