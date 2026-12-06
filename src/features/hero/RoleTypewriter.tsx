import { useEffect, useState } from 'react';

interface RoleTypewriterProps {
  roles: string[];
}

/**
 * Cycles through role titles with a clean typing animation.
 * Falls back to static display when prefers-reduced-motion is enabled.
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
    <div className="flex items-center gap-2 font-mono text-sm sm:text-base text-blue-300 min-h-[1.75rem]">
      <span className="text-slate-500">&gt;_</span>
      <span>{currentText}</span>
      <span
        aria-hidden="true"
        className="inline-block w-0.5 h-4 bg-blue-400 animate-pulse"
      />
    </div>
  );
}
