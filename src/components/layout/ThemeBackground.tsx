/**
 * Clean off-white / deep-slate grid-paper background matching rdtyadw.net's crisp aesthetic.
 */
export function ThemeBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-background transition-colors duration-500"
    >
      {/* Crisp subtle square grid lines (Light) */}
      <div
        className="absolute inset-0 dark:hidden"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(15, 23, 42, 0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(15, 23, 42, 0.045) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />
      {/* Crisp subtle square grid lines (Dark) */}
      <div
        className="absolute inset-0 hidden dark:block"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255, 255, 255, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.04) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />
    </div>
  );
}
