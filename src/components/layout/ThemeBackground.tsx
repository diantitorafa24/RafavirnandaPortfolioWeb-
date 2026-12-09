/**
 * Fixed full-bleed crumpled paper background (portrait on mobile, landscape on desktop)
 * paired with a crisp graph-paper grid ("jaring kotak-kotak") for both Light and Dark modes.
 */
export function ThemeBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-background transition-colors duration-700"
    >
      {/* Mobile (Portrait) */}
      <div className="md:hidden absolute inset-0">
        <img
          src="/images/bg-paper-mobile-light.jpg"
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-55 dark:opacity-0 transition-opacity duration-700 ease-in-out"
        />
        <img
          src="/images/bg-paper-mobile-dark.jpg"
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-0 dark:opacity-50 transition-opacity duration-700 ease-in-out"
        />
      </div>

      {/* Desktop / Laptop (Landscape) */}
      <div className="hidden md:block absolute inset-0">
        <img
          src="/images/bg-paper-desktop-light.jpg"
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-55 dark:opacity-0 transition-opacity duration-700 ease-in-out"
        />
        <img
          src="/images/bg-paper-desktop-dark.jpg"
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-0 dark:opacity-50 transition-opacity duration-700 ease-in-out"
        />
      </div>

      {/* Soft dimming veil so text and cards remain the primary focus */}
      <div className="absolute inset-0 bg-[#f4f4f2]/40 dark:bg-[#09090b]/45 transition-colors duration-700" />

      {/* Crisp subtle graph-paper grid ("jaring kotak-kotak") */}
      <div
        className="absolute inset-0 dark:hidden"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(15, 23, 42, 0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(15, 23, 42, 0.055) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />
      <div
        className="absolute inset-0 hidden dark:block"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255, 255, 255, 0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.045) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />
    </div>
  );
}
