import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FaPhone, FaTiktok } from 'react-icons/fa';
import logo from '../assets/logo.png';

const Footer: React.FC = () => {
  const footerRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      if (contentRef.current) {
        gsap.fromTo(
          contentRef.current,
          { y: 24, opacity: 0.35 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: footerRef.current,
              start: 'top 90%',
              once: true,
            },
          }
        );
      }
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer ref={footerRef} className="relative z-10 bg-black/95 border-t border-teal-500/15 py-8">
      <div ref={contentRef} className="container mx-auto px-4 text-center">
        <img src={logo} alt="Mister Shine Logo" className="h-20 mx-auto mb-6" />
        <h2
          className="text-4xl text-white font-['Sprintura'] tracking-wider"
          style={{ textShadow: '0 0 8px rgba(0, 255, 255, 0.6), 0 0 16px rgba(0, 255, 255, 0.4)' }}
        >
          MISTER SHINE
        </h2>
        <div className="flex justify-center space-x-10 my-8">
          <a href="tel:0972517373" className="footer-social-icon" aria-label="Call Mister Shine">
            <FaPhone size={30} />
          </a>
          <a href="https://www.tiktok.com/@mr_shine_carwash?_t=ZM-8zO3zA4XwIy&_r=1" target="_blank" rel="noopener noreferrer" className="footer-social-icon" aria-label="Mister Shine on TikTok">
            <FaTiktok size={30} />
          </a>
        </div>
        <p className="text-xs text-gray-400 tracking-widest">&copy; {new Date().getFullYear()} MISTER SHINE. ALL RIGHTS RESERVED.</p>
      </div>
    </footer>
  );
};

export default Footer;
