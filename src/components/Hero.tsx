import { useState, useEffect, useRef } from 'react';
import ParallaxBackground from './ParallaxBackground';

const Hero = () => {
  const [isMottoVisible, setIsMottoVisible] = useState(false);
  const mottoRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting) {
          setIsMottoVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    const mottoElement = mottoRef.current;
    if (mottoElement) {
      observer.observe(mottoElement);
    }

    return () => {
      if (mottoElement) {
        observer.unobserve(mottoElement);
      }
    };
  }, []);

  return (
    <ParallaxBackground parallaxSpeed={0.4}>
      <section 
        id="home" 
        className="relative w-full flex items-center justify-start overflow-hidden h-screen md:h-auto md:aspect-[3/2]"
      >
        {/* Content */}
        <div className="container mx-auto px-6 z-10 md:pt-0">
          <div className="max-w-2xl text-left">
            
            {/* Main Heading */}
            <div className="relative overflow-hidden">
              <h1 
                className="text-4xl sm:text-5xl md:text-7xl uppercase tracking-wider font-sprintura" 
                style={{ 
                  color: 'hsl(0 0% 83.1%)',
                  textShadow: `
                    1px 1px 1px hsl(220 8.9% 20%),
                    -1px -1px 1px hsl(220 8.9% 100% / 0.5)
                  `
                }}
              >
                <span className="block">Mister</span>
                <span className="block -mt-1 sm:-mt-2 md:-mt-5">Shine</span>
              </h1>
            </div>

            <div className="opacity-0 animate-slide-up" style={{ animationDelay: '0.5s' }}>
              <p className="text-base sm:text-lg md:text-2xl mt-2 sm:mt-4" style={{ color: 'hsl(0 0% 96.1%)' }}>
                A door to door car cleaning company
              </p>
            </div>

          </div>
        </div>

        {/* Motto for All Screens */}
        <div className="absolute bottom-10 w-full text-center">
          <p 
            ref={mottoRef}
            className={`font-extrabold text-xl sm:text-2xl md:text-3xl opacity-0 ${isMottoVisible ? 'animate-pop-up' : ''}`}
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