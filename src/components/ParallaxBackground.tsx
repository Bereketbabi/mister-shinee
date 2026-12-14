import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import desktopImage from '../assets/landing.jpg';
import mobileImage from '../assets/landing-mobile.png';

interface ParallaxBackgroundProps {
  children: React.ReactNode;
  parallaxSpeed?: number;
}

const ParallaxBackground: React.FC<ParallaxBackgroundProps> = ({ children, parallaxSpeed = 0.3 }) => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 300 * parallaxSpeed]); // Use parallaxSpeed to control the effect

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile(); // Check on initial render
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const backgroundImage = isMobile ? mobileImage : desktopImage;

  return (
    <div className="relative overflow-hidden">
      <motion.div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${backgroundImage})`,
          backgroundPosition: 'center',
          backgroundSize: 'cover',
          backgroundRepeat: 'no-repeat',
          y,
          willChange: 'transform',
        }}
      />
      <div className="absolute inset-0 bg-black/60 z-0"></div>
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
};

export default ParallaxBackground; 