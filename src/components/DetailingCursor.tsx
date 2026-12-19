import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  life: number;
  maxLife: number;
  isBubble: boolean;
}

export function DetailingCursor() {
  const [enabled, setEnabled] = useState(false);
  const [cursorMode, setCursorMode] = useState<'default' | 'polish' | 'rotate3d'>('default');
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const lastMouseRef = useRef({ x: -100, y: -100 });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (finePointer && !reduced) {
      setEnabled(true);
    }
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const ring = ringRef.current;
    const dot = dotRef.current;
    const canvas = canvasRef.current;
    if (!ring || !dot || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const xTo = gsap.quickTo(ring, 'x', { duration: 0.28, ease: 'power3.out' });
    const yTo = gsap.quickTo(ring, 'y', { duration: 0.28, ease: 'power3.out' });
    const dotXTo = gsap.quickTo(dot, 'x', { duration: 0.08, ease: 'power2.out' });
    const dotYTo = gsap.quickTo(dot, 'y', { duration: 0.08, ease: 'power2.out' });

    const spawnParticles = (x: number, y: number, count: number, spread = 1.4) => {
      const pool = particlesRef.current;
      for (let i = 0; i < count; i++) {
        if (pool.length > 90) pool.shift();
        const isBubble = Math.random() > 0.35;
        pool.push({
          x: x + (Math.random() - 0.5) * 14,
          y: y + (Math.random() - 0.5) * 14,
          vx: (Math.random() - 0.5) * spread,
          vy: isBubble ? -Math.random() * 1.1 - 0.2 : Math.random() * 1.8 + 0.5,
          radius: isBubble ? Math.random() * 4.5 + 2 : Math.random() * 2.2 + 1,
          alpha: Math.random() * 0.45 + 0.25,
          life: 0,
          maxLife: Math.random() * 28 + 22,
          isBubble,
        });
      }
    };

    const handleMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      xTo(clientX);
      yTo(clientY);
      dotXTo(clientX);
      dotYTo(clientY);

      const dx = clientX - lastMouseRef.current.x;
      const dy = clientY - lastMouseRef.current.y;
      if (dx * dx + dy * dy > 160) {
        spawnParticles(clientX, clientY, 1, 1.1);
        lastMouseRef.current = { x: clientX, y: clientY };
      }

      const target = e.target as HTMLElement | null;
      if (target?.closest('[data-cursor="rotate3d"]')) {
        setCursorMode('rotate3d');
      } else if (target?.closest('a, button, [data-cursor="polish"]')) {
        setCursorMode('polish');
      } else {
        setCursorMode('default');
      }
    };

    const handleScroll = () => {
      const x = Math.random() * window.innerWidth;
      const y = Math.random() * window.innerHeight;
      spawnParticles(x, y, 2, 0.8);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });

    let rafId = 0;
    const renderParticles = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const pool = particlesRef.current;

      for (let i = pool.length - 1; i >= 0; i--) {
        const p = pool[i];
        p.life += 1;
        p.x += p.vx;
        p.y += p.vy;

        const progress = p.life / p.maxLife;
        const opacity = p.alpha * (1 - progress);

        if (opacity <= 0.01 || p.life >= p.maxLife) {
          pool.splice(i, 1);
          continue;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        if (p.isBubble) {
          ctx.strokeStyle = `rgba(0, 224, 207, ${opacity})`;
          ctx.lineWidth = 1;
          ctx.stroke();
          ctx.fillStyle = `rgba(255, 255, 255, ${opacity * 0.25})`;
          ctx.fill();
        } else {
          ctx.fillStyle = `rgba(0, 224, 207, ${opacity * 0.9})`;
          ctx.fill();
        }
      }

      rafId = window.requestAnimationFrame(renderParticles);
    };
    rafId = window.requestAnimationFrame(renderParticles);

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('scroll', handleScroll);
      window.cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <canvas
        ref={canvasRef}
        className="pointer-events-none fixed inset-0 z-[9990]"
        aria-hidden="true"
      />
      {/* Detailing Spray Nozzle / Polish Buffer Reticle */}
      <div
        ref={ringRef}
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-[9991] -translate-x-1/2 -translate-y-1/2 rounded-full border transition-[width,height,border-color,background-color] duration-200 flex items-center justify-center ${
          cursorMode === 'rotate3d'
            ? 'w-16 h-16 border-teal-300 bg-teal-400/10 backdrop-blur-[1px]'
            : cursorMode === 'polish'
            ? 'w-12 h-12 border-teal-400 bg-teal-400/15 shadow-[0_0_20px_rgba(0,224,207,0.4)]'
            : 'w-8 h-8 border-teal-400/70 bg-transparent'
        }`}
      >
        {cursorMode === 'rotate3d' && (
          <span className="text-[9px] font-bold tracking-wider text-teal-200 uppercase">
            360°
          </span>
        )}
      </div>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[9992] h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-teal-300 shadow-[0_0_8px_#00e0cf]"
      />
    </>
  );
}
