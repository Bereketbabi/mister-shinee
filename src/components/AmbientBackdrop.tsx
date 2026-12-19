import { useEffect, useRef } from 'react';

export function AmbientBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const specks = Array.from({ length: 28 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: Math.random() * 2 + 0.6,
      vy: Math.random() * 0.25 + 0.08,
      alpha: Math.random() * 0.25 + 0.06,
    }));

    let raf = 0;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const scrollRatio = window.scrollY * 0.04;

      for (const s of specks) {
        s.y -= s.vy;
        if (s.y < -10) s.y = canvas.height + 10;
        const drawY = ((s.y - scrollRatio) % canvas.height + canvas.height) % canvas.height;
        ctx.beginPath();
        ctx.arc(s.x, drawY, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 224, 207, ${s.alpha})`;
        ctx.fill();
      }
      raf = window.requestAnimationFrame(draw);
    };
    raf = window.requestAnimationFrame(draw);

    return () => {
      window.removeEventListener('resize', resize);
      window.cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <div
        className="absolute -top-40 left-1/2 h-[540px] w-[780px] -translate-x-1/2 rounded-full opacity-20 blur-[120px]"
        style={{
          background:
            'radial-gradient(circle, rgba(0, 224, 207, 0.35) 0%, rgba(15, 23, 42, 0) 70%)',
        }}
      />
      <canvas ref={canvasRef} className="w-full h-full opacity-80" />
    </div>
  );
}
