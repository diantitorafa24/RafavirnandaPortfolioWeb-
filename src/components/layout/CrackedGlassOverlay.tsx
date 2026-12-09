import { useEffect, useRef } from 'react';

const SVG_NS = 'http://www.w3.org/2000/svg';
const MAX_CRACK_PATHS = 120;

const rand = (min: number, max: number) => min + Math.random() * (max - min);

function createShardPolygons(
  group: SVGGElement,
  impactX: number,
  impactY: number,
  count: number
) {
  for (let i = 0; i < count; i++) {
    const baseAngle = (i / count) * Math.PI * 2 + rand(-0.2, 0.2);
    const radius = rand(40, Math.min(window.innerWidth, window.innerHeight) * 0.55);
    const cx = impactX + Math.cos(baseAngle) * radius;
    const cy = impactY + Math.sin(baseAngle) * radius;
    const size = rand(36, 110);

    const vertices: string[] = [];
    const sides = Math.floor(rand(3, 5));
    for (let v = 0; v < sides; v++) {
      const va = (v / sides) * Math.PI * 2 + rand(-0.35, 0.35);
      const vr = size * rand(0.55, 1.15);
      vertices.push(`${(cx + Math.cos(va) * vr).toFixed(1)},${(cy + Math.sin(va) * vr).toFixed(1)}`);
    }

    const poly = document.createElementNS(SVG_NS, 'polygon');
    poly.setAttribute('points', vertices.join(' '));
    poly.setAttribute('fill', 'currentColor');
    poly.setAttribute('opacity', rand(0.015, 0.055).toFixed(3));
    group.appendChild(poly);
  }
}

function appendAnimatedPath(
  container: SVGGElement,
  d: string,
  width: number,
  delayMs: number,
  reducedMotion: boolean
) {
  const path = document.createElementNS(SVG_NS, 'path');
  path.setAttribute('d', d);
  path.style.strokeWidth = `${width}`;
  container.appendChild(path);

  if (reducedMotion) return;

  const length = path.getTotalLength();
  path.style.strokeDasharray = `${length}`;
  path.style.strokeDashoffset = `${length}`;
  path.getBoundingClientRect();
  path.style.transition = `stroke-dashoffset 900ms cubic-bezier(.2,.8,.2,1) ${delayMs}ms`;
  path.style.strokeDashoffset = '0';
}

function generateCrackBurst(
  container: SVGGElement,
  x: number,
  y: number,
  isMobile: boolean,
  reducedMotion: boolean
) {
  const rays = isMobile ? Math.floor(rand(5, 8)) : Math.floor(rand(8, 12));

  for (let i = 0; i < rays; i++) {
    let angle = (i / rays) * Math.PI * 2 + rand(-0.25, 0.25);
    let px = x;
    let py = y;
    let d = `M${x.toFixed(1)} ${y.toFixed(1)}`;
    const segments = isMobile ? Math.floor(rand(4, 7)) : Math.floor(rand(5, 10));

    for (let s = 0; s < segments; s++) {
      const len = rand(28, 92);
      angle += rand(-0.35, 0.35);
      px += Math.cos(angle) * len;
      py += Math.sin(angle) * len;
      d += ` L${px.toFixed(1)} ${py.toFixed(1)}`;

      if (Math.random() < 0.25) {
        const branchAngle = angle + rand(0.5, 1) * (Math.random() < 0.5 ? -1 : 1);
        const branchLen = rand(28, 76);
        const bx = px + Math.cos(branchAngle) * branchLen;
        const by = py + Math.sin(branchAngle) * branchLen;
        appendAnimatedPath(
          container,
          `M${px.toFixed(1)} ${py.toFixed(1)} L${bx.toFixed(1)} ${by.toFixed(1)}`,
          0.6,
          240 + s * 55,
          reducedMotion
        );
      }
    }

    appendAnimatedPath(container, d, rand(0.75, 1.35), i * 35, reducedMotion);
  }
}

/**
 * Fullscreen decorative Cracked Glass Futuristik layer:
 * renders translucent polygon shards (z-2) and radial/branch SVG cracks (z-3)
 * with subtle cursor parallax and click-to-crack on empty areas.
 */
export function CrackedGlassOverlay() {
  const shardsRef = useRef<SVGGElement | null>(null);
  const cracksRef = useRef<SVGGElement | null>(null);

  useEffect(() => {
    const shardsGroup = shardsRef.current;
    const cracksGroup = cracksRef.current;
    if (!shardsGroup || !cracksGroup) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 768;

    shardsGroup.replaceChildren();
    cracksGroup.replaceChildren();

    const impactX = window.innerWidth * 0.85;
    const impactY = window.innerHeight * 0.16;

    createShardPolygons(shardsGroup, impactX, impactY, isMobile ? 14 : 26);
    generateCrackBurst(cracksGroup, impactX, impactY, isMobile, reducedMotion);

    const handleClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest('a, button, input, textarea, label, iframe, .glass-panel, .glass-shard')) {
        return;
      }

      while (cracksGroup.childElementCount > MAX_CRACK_PATHS) {
        cracksGroup.firstChild?.remove();
      }

      generateCrackBurst(cracksGroup, event.clientX, event.clientY, isMobile, reducedMotion);
    };

    const handleMouseMove = (event: MouseEvent) => {
      if (reducedMotion || isMobile) return;
      const nx = event.clientX / window.innerWidth - 0.5;
      const ny = event.clientY / window.innerHeight - 0.5;
      shardsGroup.style.transform = `translate3d(${(nx * -8).toFixed(1)}px, ${(ny * -8).toFixed(1)}px, 0)`;
      cracksGroup.style.transform = `translate3d(${(nx * -14).toFixed(1)}px, ${(ny * -14).toFixed(1)}px, 0)`;
    };

    window.addEventListener('click', handleClick);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    return () => {
      window.removeEventListener('click', handleClick);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <svg
      aria-hidden="true"
      className="cracks-overlay fixed inset-0 w-full h-full z-[3] text-text-primary"
    >
      <defs>
        <radialGradient id="impact-fade" cx="85%" cy="16%" r="65%">
          <stop offset="0%" stopColor="white" stopOpacity="1" />
          <stop offset="100%" stopColor="white" stopOpacity="0.22" />
        </radialGradient>
        <mask id="impact-mask">
          <rect width="100%" height="100%" fill="url(#impact-fade)" />
        </mask>
      </defs>
      <g ref={shardsRef} mask="url(#impact-mask)" className="transition-transform duration-300 ease-out" />
      <g ref={cracksRef} className="transition-transform duration-300 ease-out" />
    </svg>
  );
}
