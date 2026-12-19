import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import ParallaxBackground from './ParallaxBackground';

const HeroCarCanvas = lazy(() => import('./HeroCarCanvas'));

type GarageMode = 'showroom' | 'foam' | 'night';

const Hero = () => {
  const [isMounted, setIsMounted] = useState(false);
  const [garageMode, setGarageMode] = useState<GarageMode>('showroom');
  const [carReady, setCarReady] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const mottoRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!isMounted) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      if (titleRef.current) {
        gsap.fromTo(
          titleRef.current.children,
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.14,
            delay: 0.15,
            ease: 'power3.out',
          }
        );
      }

      if (subtitleRef.current) {
        gsap.fromTo(
          subtitleRef.current,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, delay: 0.45, ease: 'power3.out' }
        );
      }

      if (mottoRef.current) {
        gsap.fromTo(
          mottoRef.current,
          { scale: 0.9, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.9, delay: 0.65, ease: 'back.out(1.4)' }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [isMounted]);

  return (
    <ParallaxBackground parallaxSpeed={0.4}>
      <section
        ref={sectionRef}
        id="home"
        className="relative w-full flex items-center justify-start overflow-hidden h-screen md:h-auto md:aspect-[3/2]"
      >
        {/* Interactive 3D WebGL Blender Mustang Layer (client-only) */}
        {isMounted && (
          <div className="absolute inset-0 z-[1]">
            <Suspense fallback={null}>
              <HeroCarCanvas mode={garageMode} onLoaded={() => setCarReady(true)} />
            </Suspense>
            {/* Left dark readability gradient so foreground title stays razor-sharp */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(90deg, rgba(7,11,14,0.82) 0%, rgba(7,11,14,0.42) 45%, rgba(7,11,14,0.12) 100%)',
              }}
            />
          </div>
        )}

        {/* Content — exact original left alignment */}
        <div className="pointer-events-none relative container mx-auto px-6 z-10 md:pt-0">
          <div className="max-w-2xl text-left">
            <div className="relative overflow-hidden">
              <h1
                ref={titleRef}
                className="text-4xl sm:text-5xl md:text-7xl uppercase tracking-wider font-sprintura"
                style={{
                  color: 'hsl(0 0% 83.1%)',
                  textShadow: `
                    1px 1px 1px hsl(220 8.9% 20%),
                    -1px -1px 1px hsl(220 8.9% 100% / 0.5)
                  `,
                }}
              >
                <span className="block">Mister</span>
                <span className="block -mt-1 sm:-mt-2 md:-mt-5">Shine</span>
              </h1>
            </div>

            <div className="mt-2 sm:mt-4">
              <p
                ref={subtitleRef}
                className="text-base sm:text-lg md:text-2xl"
                style={{ color: 'hsl(0 0% 96.1%)' }}
              >
                A door to door car cleaning company
              </p>
            </div>
          </div>
        </div>

        {/* Subtle Interactive 3D Controls HUD (non-intrusive, bottom-right) */}
        {isMounted && carReady && (
          <div className="hidden sm:flex items-center gap-2 absolute bottom-10 right-6 z-20 rounded-full border border-teal-400/30 bg-black/55 backdrop-blur-md px-3 py-1.5 text-xs text-gray-200 shadow-[0_0_24px_rgba(0,224,207,0.15)]">
            <span className="inline-block h-2 w-2 rounded-full bg-teal-400 animate-pulse" />
            <span className="uppercase tracking-wider text-teal-300 font-semibold mr-1">
              360° Drag
            </span>
            {(['showroom', 'foam', 'night'] as GarageMode[]).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setGarageMode(mode)}
                className={`px-2.5 py-0.5 rounded-full capitalize transition-colors ${
                  garageMode === mode
                    ? 'bg-teal-500 text-black font-semibold'
                    : 'text-gray-300 hover:text-teal-300'
                }`}
              >
                {mode}
              </button>
            ))}
          </div>
        )}

        {/* Motto for All Screens — exact original bottom alignment */}
        <div className="pointer-events-none absolute bottom-10 w-full text-center z-10">
          <p
            ref={mottoRef}
            className="font-extrabold text-xl sm:text-2xl md:text-3xl"
            style={{ color: 'hsl(215 20.2% 65.1%)' }}
          >
            drive clean, drive confident
          </p>
        </div>
      </section>
    </ParallaxBackground>
  );
};

export default Hero;
