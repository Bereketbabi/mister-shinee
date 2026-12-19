import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export function Preloader() {
  const [mounted, setMounted] = useState(false);
  const [done, setDone] = useState(false);
  const [progress, setProgress] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const wiperRef = useRef<HTMLDivElement>(null);
  const drop1Ref = useRef<SVGPathElement>(null);
  const drop2Ref = useRef<SVGPathElement>(null);
  const drop3Ref = useRef<SVGPathElement>(null);
  const foamGroupRef = useRef<SVGGElement>(null);
  const wheelRef = useRef<SVGGElement>(null);
  const puddleRef = useRef<SVGEllipseElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setDone(true);
      return;
    }

    const counter = { value: 0 };
    const ctx = gsap.context(() => {
      // Gentle wheel spin while soaking
      if (wheelRef.current) {
        gsap.to(wheelRef.current, {
          rotation: 360,
          duration: 3.2,
          repeat: -1,
          ease: 'none',
          transformOrigin: '160px 132px',
        });
      }

      // Soap foam pulsing along fender & tire top
      if (foamGroupRef.current) {
        gsap.to(foamGroupRef.current.children, {
          y: 4,
          scale: 1.08,
          duration: 0.7,
          stagger: 0.1,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          transformOrigin: 'center center',
        });
      }

      // Heavy soap droplets dripping off the bottom of the tire
      const animateDrop = (
        el: SVGPathElement | null,
        delay: number,
        duration: number
      ) => {
        if (!el) return;
        gsap.fromTo(
          el,
          { y: 0, opacity: 0, scaleY: 0.7 },
          {
            y: 34,
            opacity: 1,
            scaleY: 1.25,
            duration,
            delay,
            repeat: -1,
            ease: 'power2.in',
            onRepeat: () => {
              if (puddleRef.current) {
                gsap.fromTo(
                  puddleRef.current,
                  { scaleX: 0.92, opacity: 0.45 },
                  { scaleX: 1.15, opacity: 0.85, duration: 0.35, yoyo: true, repeat: 1 }
                );
              }
            },
          }
        );
      };

      animateDrop(drop1Ref.current, 0.0, 0.95);
      animateDrop(drop2Ref.current, 0.35, 1.05);
      animateDrop(drop3Ref.current, 0.65, 0.9);

      const tl = gsap.timeline({
        onComplete: () => setDone(true),
      });

      tl.to(counter, {
        value: 100,
        duration: 2.1,
        ease: 'power2.inOut',
        onUpdate: () => setProgress(Math.round(counter.value)),
      });

      // High-pressure water rinse wipe clearing the preloader
      if (wiperRef.current) {
        tl.fromTo(
          wiperRef.current,
          { xPercent: -110, opacity: 1 },
          { xPercent: 120, duration: 0.65, ease: 'power3.inOut' }
        );
      }

      if (containerRef.current) {
        tl.to(
          containerRef.current,
          {
            clipPath: 'inset(0 0 0 100%)',
            opacity: 0,
            duration: 0.65,
            ease: 'power3.inOut',
          },
          '<'
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, [mounted]);

  if (!mounted || done) return null;

  return (
    <div
      ref={containerRef}
      aria-label="Loading Mister Shine"
      className="fixed inset-0 z-[100000] flex flex-col items-center justify-center bg-[#070b0e] text-white overflow-hidden"
      style={{ clipPath: 'inset(0 0 0 0%)' }}
    >
      {/* Ambient studio glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(0, 224, 207, 0.16), transparent 60%)',
        }}
      />

      {/* High-pressure rinse wipe beam */}
      <div
        ref={wiperRef}
        className="pointer-events-none fixed inset-y-0 left-0 w-40 opacity-0"
        style={{
          background:
            'linear-gradient(90deg, transparent, rgba(0, 224, 207, 0.45), rgba(255,255,255,0.7), transparent)',
          filter: 'blur(8px)',
        }}
      />

      {/* Car Fender + Soaking Tire + Dripping Soap Illustration */}
      <div className="relative w-80 h-60 flex items-center justify-center">
        <svg
          viewBox="0 0 320 240"
          className="w-full h-full drop-shadow-[0_0_24px_rgba(0,224,207,0.22)]"
          fill="none"
        >
          <defs>
            <linearGradient id="fenderGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1e293b" />
              <stop offset="100%" stopColor="#0b1117" />
            </linearGradient>
            <linearGradient id="foamGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#00e0cf" stopOpacity="0.75" />
            </linearGradient>
          </defs>

          {/* Soapy puddle under tire */}
          <ellipse
            ref={puddleRef}
            cx="160"
            cy="218"
            rx="66"
            ry="7"
            fill="rgba(0, 224, 207, 0.35)"
          />

          {/* Fender / Wheel Arch */}
          <path
            d="M36 92 C58 58, 102 44, 160 44 C218 44, 262 60, 286 96 L296 122 L248 122 C240 80, 204 58, 160 58 C116 58, 80 80, 72 122 L24 122 Z"
            fill="url(#fenderGrad)"
            stroke="rgba(0, 224, 207, 0.55)"
            strokeWidth="2"
          />

          {/* Rotating Tire & Alloy Rim */}
          <g ref={wheelRef}>
            <circle cx="160" cy="132" r="56" fill="#0d1117" stroke="#2a3441" strokeWidth="10" />
            <circle cx="160" cy="132" r="38" fill="#111827" stroke="#00e0cf" strokeWidth="2" strokeOpacity="0.7" />
            {/* Spokes */}
            <line x1="160" y1="96" x2="160" y2="168" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />
            <line x1="124" y1="132" x2="196" y2="132" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />
            <line x1="134" y1="106" x2="186" y2="158" stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="186" y1="106" x2="134" y2="158" stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="160" cy="132" r="9" fill="#00e0cf" />
          </g>

          {/* Soap Foam Coating on Fender & Tire Top */}
          <g ref={foamGroupRef}>
            <circle cx="110" cy="60" r="14" fill="url(#foamGrad)" />
            <circle cx="132" cy="52" r="17" fill="url(#foamGrad)" />
            <circle cx="160" cy="49" r="19" fill="url(#foamGrad)" />
            <circle cx="188" cy="53" r="16" fill="url(#foamGrad)" />
            <circle cx="212" cy="63" r="13" fill="url(#foamGrad)" />
            <circle cx="144" cy="76" r="9" fill="url(#foamGrad)" opacity="0.85" />
            <circle cx="176" cy="75" r="10" fill="url(#foamGrad)" opacity="0.85" />
            {/* Soap foam streaks running down tire edge */}
            <path
              d="M114 114 Q108 142 118 164"
              stroke="url(#foamGrad)"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <path
              d="M206 116 Q211 144 202 166"
              stroke="url(#foamGrad)"
              strokeWidth="5"
              strokeLinecap="round"
            />
          </g>

          {/* Soap & Water Droplets Dripping Off Bottom of Tire */}
          <path
            ref={drop1Ref}
            d="M142 182 C142 182 136 194 142 198 C148 202 148 194 142 182 Z"
            fill="url(#foamGrad)"
          />
          <path
            ref={drop2Ref}
            d="M160 185 C160 185 153 199 160 204 C167 199 160 185 160 185 Z"
            fill="url(#foamGrad)"
          />
          <path
            ref={drop3Ref}
            d="M178 182 C178 182 172 194 178 198 C184 202 184 194 178 182 Z"
            fill="url(#foamGrad)"
          />
        </svg>
      </div>

      {/* Game-style Detailing HUD Progress */}
      <div className="w-72 text-center mt-2">
        <div className="flex items-center justify-between text-xs uppercase tracking-[0.22em] text-teal-300/90 mb-2">
          <span>Soaking &amp; Rinsing</span>
          <span className="font-mono font-bold text-teal-300">{progress}%</span>
        </div>
        <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-teal-400 via-cyan-300 to-white transition-all duration-100"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="mt-4 text-[11px] uppercase tracking-[0.28em] text-gray-400">
          Mister Shine Garage
        </p>
      </div>

      <button
        type="button"
        onClick={() => setDone(true)}
        className="mt-6 text-xs uppercase tracking-widest text-gray-500 hover:text-teal-300 transition-colors"
      >
        Skip Intro
      </button>
    </div>
  );
}
