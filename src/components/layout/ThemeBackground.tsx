/**
 * Clean off-white / deep-slate grid-paper background with crisp square grid lines.
 */
export function ThemeBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-background transition-colors duration-500"
    >
      {/* Crisp square grid lines (Light) */}
      <div
        className="absolute inset-0 dark:hidden"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(15, 23, 42, 0.085) 1px, transparent 1px), linear-gradient(to bottom, rgba(15, 23, 42, 0.085) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />
      {/* Crisp square grid lines (Dark) */}
      <div
        className="absolute inset-0 hidden dark:block"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255, 255, 255, 0.075) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.075) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />
    </div>
  );
}
