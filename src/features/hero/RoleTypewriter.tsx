import { useEffect, useState } from 'react';

interface RoleTypewriterProps {
  roles: string[];
}

/**
 * Cycles through role titles with a clean typing animation and blinking cursor.
 */
export function RoleTypewriter({ roles }: RoleTypewriterProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [charCount, setCharCount] = useState(roles[0]?.length ?? 0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (roles.length <= 1) return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const currentRole = roles[roleIndex] ?? '';
    let delay = isDeleting ? 45 : 85;

    if (!isDeleting && charCount === currentRole.length) {
      delay = 1800;
    } else if (isDeleting && charCount === 0) {
      delay = 350;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting && charCount < currentRole.length) {
        setCharCount((c) => c + 1);
      } else if (!isDeleting && charCount === currentRole.length) {
        setIsDeleting(true);
      } else if (isDeleting && charCount > 0) {
        setCharCount((c) => c - 1);
      } else {
        setIsDeleting(false);
        setRoleIndex((idx) => (idx + 1) % roles.length);
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [roles, roleIndex, charCount, isDeleting]);

  const currentText = (roles[roleIndex] ?? '').slice(0, charCount);

  return (
    <div className="relative min-h-[2rem] flex items-center">
      <span className="text-text-primary text-xl md:text-2xl lg:text-3xl font-bold tracking-tight">
        {currentText}
      </span>
      <span
        aria-hidden="true"
        className="text-text-secondary text-2xl lg:text-3xl font-light ml-0.5 animate-pulse"
      >
        |
      </span>
    </div>
  );
}
