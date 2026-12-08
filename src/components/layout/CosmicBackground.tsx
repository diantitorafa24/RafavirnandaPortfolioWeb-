import { useEffect, useRef } from 'react';

interface Star {
  x: number;
  y: number;
  radius: number;
  baseAlpha: number;
  twinkleSpeed: number;
  phase: number;
}

interface Meteor {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  alpha: number;
}

/**
 * Renders the deep space backdrop (#030712) with subtle radial orbs
 * and a low-density animated starfield that respects prefers-reduced-motion.
 */
export function CosmicBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationFrameId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const createStars = (count: number): Star[] =>
      Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.3 + 0.45,
        baseAlpha: Math.random() * 0.55 + 0.25,
        twinkleSpeed: Math.random() * 0.015 + 0.005,
        phase: Math.random() * Math.PI * 2,
      }));

    let stars: Star[] = [];
    let activeMeteor: Meteor | null = null;
    let nextMeteorAt = performance.now() + 5000;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const starCount = width < 768 ? 55 : 110;
      stars = createStars(starCount);
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      for (const star of stars) {
        ctx.fillStyle = `rgba(226, 232, 240, ${star.baseAlpha})`;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const renderFrame = (now: number) => {
      ctx.clearRect(0, 0, width, height);

      for (const star of stars) {
        star.phase += star.twinkleSpeed;
        const alpha = star.baseAlpha + Math.sin(star.phase) * 0.14;
        ctx.fillStyle = `rgba(226, 232, 240, ${Math.max(0.08, alpha)})`;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!activeMeteor && now > nextMeteorAt) {
        activeMeteor = {
          x: Math.random() * width * 0.7 + width * 0.2,
          y: Math.random() * height * 0.3,
          vx: -5.5,
          vy: 3.2,
          length: 90,
          alpha: 0.75,
        };
      }

      if (activeMeteor) {
        const grad = ctx.createLinearGradient(
          activeMeteor.x,
          activeMeteor.y,
          activeMeteor.x - activeMeteor.vx * 12,
          activeMeteor.y - activeMeteor.vy * 12
        );
        grad.addColorStop(0, `rgba(147, 197, 253, ${activeMeteor.alpha})`);
        grad.addColorStop(1, 'rgba(147, 197, 253, 0)');

        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(activeMeteor.x, activeMeteor.y);
        ctx.lineTo(
          activeMeteor.x - activeMeteor.vx * 12,
          activeMeteor.y - activeMeteor.vy * 12
        );
        ctx.stroke();

        activeMeteor.x += activeMeteor.vx;
        activeMeteor.y += activeMeteor.vy;
        activeMeteor.alpha -= 0.014;

        if (activeMeteor.alpha <= 0) {
          activeMeteor = null;
          nextMeteorAt = now + 7000 + Math.random() * 8000;
        }
      }

      animationFrameId = window.requestAnimationFrame(renderFrame);
    };

    resize();
    window.addEventListener('resize', resize);

    if (prefersReducedMotion) {
      drawStatic();
    } else {
      animationFrameId = window.requestAnimationFrame(renderFrame);
    }

    return () => {
      window.removeEventListener('resize', resize);
      if (animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
      }
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#030712]">
      {/* Disciplined ambient radial orbs */}
      <div className="absolute -top-40 -left-32 h-[540px] w-[540px] rounded-full bg-[#1E3A8A]/25 blur-[130px]" />
      <div className="absolute top-[30%] -right-40 h-[560px] w-[560px] rounded-full bg-[#1D4ED8]/15 blur-[150px]" />
      <div className="absolute -bottom-48 left-1/3 h-[460px] w-[460px] rounded-full bg-blue-900/20 blur-[140px]" />
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            'radial-gradient(rgba(148, 163, 184, 0.9) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
