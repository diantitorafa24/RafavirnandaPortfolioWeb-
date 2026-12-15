import { useEffect, useRef } from 'react';

interface NetworkCanvasProps {
  className?: string;
}

interface NetNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
}

const LINK_DIST = 140;
const MOUSE_DIST = 190;
const MAX_SPEED = 0.45;

/** Convert `#rrggbb` (or unknown fallback) to an `rgba()` string. */
function withAlpha(color: string, alpha: number): string {
  const hex = color.replace('#', '');
  if (/^[0-9a-fA-F]{6}$/.test(hex)) {
    const r = parseInt(hex.slice(0, 2), 16);
    const g = parseInt(hex.slice(2, 4), 16);
    const b = parseInt(hex.slice(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }
  // RGB triplet from CSS vars (e.g. "92 92 102")
  const triplet = color.match(/^(\d{1,3})\s+(\d{1,3})\s+(\d{1,3})$/);
  if (triplet) {
    return `rgba(${triplet[1]}, ${triplet[2]}, ${triplet[3]}, ${alpha})`;
  }
  return color;
}

/**
 * Interactive network-topology canvas: nodes drift slowly and are linked by
 * lines (like an ISP topology map). Nodes and links brighten near the pointer.
 * Honors `prefers-reduced-motion` (renders a single static frame), pauses when
 * the tab is hidden or the canvas scrolls out of view, and re-reads theme
 * colors when dark/light mode flips.
 */
export function NetworkCanvas({ className }: NetworkCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;

    let width = 0;
    let height = 0;
    let raf = 0;
    let lastTime = 0;
    let running = false;
    let inView = true;
    let nodes: NetNode[] = [];

    const pointer = { x: -9999, y: -9999, active: false };

    const readColor = (name: string, fallback: string): string => {
      const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
      return value || fallback;
    };
    let glowColor = readColor('--glow', '#7df9ff');
    let lineColor = readColor('--text-secondary', '#9a9aa0');

    // Re-read theme colors when <html> class flips (dark <-> light).
    const themeObserver = new MutationObserver(() => {
      glowColor = readColor('--glow', glowColor);
      lineColor = readColor('--text-secondary', lineColor);
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    const spawnNodes = () => {
      const divisor = isCoarsePointer ? 26000 : 21000;
      const count = Math.min(70, Math.max(isCoarsePointer ? 18 : 26, Math.round((width * height) / divisor)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * MAX_SPEED,
        vy: (Math.random() - 0.5) * MAX_SPEED,
        r: 1.1 + Math.random() * 1.3,
      }));
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      spawnNodes();
      if (reducedMotion) drawFrame(16);
    };

    const drawFrame = (dtMs: number) => {
      const dt = Math.min(dtMs, 50) / 16.7;
      ctx.clearRect(0, 0, width, height);

      // --- update positions ---
      for (const n of nodes) {
        n.x += n.vx * dt;
        n.y += n.vy * dt;

        if (pointer.active) {
          const dx = pointer.x - n.x;
          const dy = pointer.y - n.y;
          const d = Math.hypot(dx, dy);
          if (d < MOUSE_DIST && d > 0.001) {
            const pull = (1 - d / MOUSE_DIST) * 0.018 * dt;
            n.vx += (dx / d) * pull;
            n.vy += (dy / d) * pull;
          }
        }

        const speed = Math.hypot(n.vx, n.vy);
        if (speed > MAX_SPEED) {
          n.vx = (n.vx / speed) * MAX_SPEED;
          n.vy = (n.vy / speed) * MAX_SPEED;
        }
        if (n.x < -24) n.x = width + 24;
        else if (n.x > width + 24) n.x = -24;
        if (n.y < -24) n.y = height + 24;
        else if (n.y > height + 24) n.y = -24;
      }

      // --- links between nodes ---
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d = Math.hypot(dx, dy);
          if (d < LINK_DIST) {
            const t = 1 - d / LINK_DIST;
            ctx.strokeStyle = withAlpha(lineColor, 0.06 + t * 0.16);
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // --- links to pointer (glow color) ---
      if (pointer.active) {
        for (const n of nodes) {
          const d = Math.hypot(n.x - pointer.x, n.y - pointer.y);
          if (d < MOUSE_DIST) {
            const t = 1 - d / MOUSE_DIST;
            ctx.strokeStyle = withAlpha(glowColor, 0.08 + t * 0.42);
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }
      }

      // --- nodes ---
      for (const n of nodes) {
        let nearMouse = false;
        if (pointer.active) {
          nearMouse = Math.hypot(n.x - pointer.x, n.y - pointer.y) < MOUSE_DIST;
        }
        if (nearMouse) {
          ctx.fillStyle = withAlpha(glowColor, 0.9);
          ctx.shadowColor = withAlpha(glowColor, 0.8);
          ctx.shadowBlur = 8;
        } else {
          ctx.fillStyle = withAlpha(lineColor, 0.55);
          ctx.shadowBlur = 0;
        }
        ctx.beginPath();
        ctx.arc(n.x, n.y, nearMouse ? n.r * 1.5 : n.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.shadowBlur = 0;
    };

    const tick = (time: number) => {
      if (!running) return;
      const dt = lastTime ? time - lastTime : 16;
      lastTime = time;
      drawFrame(dt);
      raf = requestAnimationFrame(tick);
    };

    const start = () => {
      if (running || reducedMotion || !inView || document.hidden) return;
      running = true;
      lastTime = 0;
      raf = requestAnimationFrame(tick);
    };

    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.active = true;
    };
    const onPointerLeave = () => {
      pointer.active = false;
      pointer.x = -9999;
      pointer.y = -9999;
    };
    const onVisibility = () => {
      if (document.hidden) stop();
      else start();
    };

    const viewObserver = new IntersectionObserver(
      (entries) => {
        inView = entries.some((entry) => entry.isIntersecting);
        if (inView) start();
        else stop();
      },
      { threshold: 0.02 }
    );

    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    viewObserver.observe(canvas);

    if (reducedMotion) {
      // Single static topology frame, no animation loop.
      drawFrame(16);
    } else {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      window.addEventListener('pointerleave', onPointerLeave);
      document.addEventListener('visibilitychange', onVisibility);
      start();
    }

    return () => {
      stop();
      themeObserver.disconnect();
      resizeObserver.disconnect();
      viewObserver.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className={className} />;
}
