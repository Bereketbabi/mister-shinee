import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FaPhone, FaTiktok } from 'react-icons/fa';
import { BsFillCalendar2WeekFill } from 'react-icons/bs';

const ContactUs: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      if (cardsRef.current) {
        gsap.fromTo(
          cardsRef.current.children,
          { y: 28, opacity: 0.3 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.16,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: cardsRef.current,
              start: 'top 84%',
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="contact" className="relative py-24 bg-transparent text-white">
      <div className="container mx-auto px-4">
        <h2 className="text-5xl font-extrabold text-center mb-16 text-white drop-shadow-lg">Get In Touch</h2>
        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-2 gap-8">

          <div data-cursor="polish" className="group relative overflow-hidden bg-black bg-opacity-40 backdrop-blur-sm border border-cyan-400/30 hover:border-cyan-300/70 rounded-2xl p-8 transform hover:scale-[1.03] transition-all duration-300 shadow-[0_0_24px_rgba(0,224,207,0.08)]">
            <div className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-cyan-400/10 to-transparent" />
            <h3 className="text-3xl font-bold mb-6 text-cyan-300">Contact Details</h3>
            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <FaPhone className="text-cyan-400 text-3xl" />
                <a href="tel:0972517373" className="text-2xl font-semibold hover:text-cyan-200 transition-colors">0972517373</a>
              </div>
              <div className="flex items-center space-x-4">
                <FaTiktok className="text-cyan-400 text-3xl tiktok-icon-hover" />
                <a href="https://www.tiktok.com/@mr_shine_carwash?_t=ZM-8zO3zA4XwIy&_r=1" target="_blank" rel="noopener noreferrer" className="text-2xl font-semibold hover:text-cyan-200 transition-colors">@mr_shine_carwash</a>
              </div>
            </div>
          </div>

          <div data-cursor="polish" className="group relative overflow-hidden bg-black bg-opacity-40 backdrop-blur-sm border border-purple-400/30 hover:border-purple-300/70 rounded-2xl p-8 transform hover:scale-[1.03] transition-all duration-300 shadow-[0_0_24px_rgba(168,85,247,0.08)]">
            <div className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-purple-400/10 to-transparent" />
            <h3 className="text-3xl font-bold mb-6 text-purple-300">Working Hours</h3>
            <ul className="space-y-4 text-xl">
              <li className="flex items-center justify-between">
                <div className="flex items-center"><BsFillCalendar2WeekFill className="mr-3 text-purple-400" /> Monday - Sunday</div>
                <span>8:00 AM - 12:00 AM</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactUs;
