import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ThumbsUp, Clock, ClipboardCheck, Target, ArrowUpRight } from 'lucide-react';

// Import images and video
import founderImage from '../assets/about/founder.jpg';
import facilityVideo from '../assets/about/facility-video.mp4';

const featureCards = [
  {
    icon: <ThumbsUp className="w-8 h-8 text-teal-400" />,
    title: "Mastery Care",
    description: "Expertise & Experience"
  },
  {
    icon: <Clock className="w-8 h-8 text-teal-400" />,
    title: "24-Hour Service",
    description: "Always available for you"
  },
  {
    icon: <ClipboardCheck className="w-8 h-8 text-teal-400" />,
    title: "Free Assessment",
    description: "No-obligation quotes"
  },
  {
    icon: <Target className="w-8 h-8 text-teal-400" />,
    title: "Precision Care",
    description: "Attention to every detail"
  }
];

const AboutUs = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      if (cardsRef.current) {
        gsap.fromTo(
          cardsRef.current.children,
          { y: 28, opacity: 0.25 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: cardsRef.current,
              start: 'top 82%',
              once: true,
            },
          }
        );
      }

      if (mediaRef.current) {
        gsap.fromTo(
          mediaRef.current.children,
          { y: 32, scale: 0.97 },
          {
            y: 0,
            scale: 1,
            duration: 0.75,
            stagger: 0.18,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: mediaRef.current,
              start: 'top 82%',
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" className="relative py-24 bg-black/85 backdrop-blur-sm" ref={sectionRef}>
      <div className="container mx-auto px-4">
        {/* Top Section */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bungee text-gray-100 mb-4 uppercase tracking-wider">
            About <span className="text-teal-400">Us</span>
          </h2>
          <p className="text-lg text-gray-400 font-sans max-w-3xl mx-auto">
            Founded in 2024, Mister Shine is dedicated to providing the highest quality car cleaning services in Addis Ababa, setting a new standard for excellence in automotive care.
          </p>
        </div>

        {/* Feature Cards Section */}
        <div ref={cardsRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
          {featureCards.map((card, index) => (
            <div
              key={index}
              data-cursor="polish"
              className="group relative overflow-hidden bg-gray-900/60 p-6 rounded-2xl border border-gray-800 flex items-center space-x-4 transition-all duration-300 hover:border-teal-400/60 hover:bg-gray-900 hover:-translate-y-1.5 hover:shadow-[0_0_28px_rgba(0,224,207,0.16)]"
            >
              <div className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-teal-400/10 to-transparent" />
              <div>{card.icon}</div>
              <div>
                <h3 className="text-lg font-bold text-white">{card.title}</h3>
                <p className="text-sm text-gray-400">{card.description}</p>
              </div>
              <ArrowUpRight className="w-5 h-5 text-gray-600 group-hover:text-teal-400 transition-colors ml-auto" />
            </div>
          ))}
        </div>

        {/* Mission and Vision Section */}
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-12">
            <div>
              <h3 className="text-4xl font-bungee text-teal-400 mb-4">OUR VISION</h3>
              <p className="text-gray-300 text-lg leading-relaxed">
                To be the most trusted and respected name in automotive care, known for our unwavering commitment to quality, innovation, and customer satisfaction.
              </p>
              <ArrowUpRight className="w-12 h-12 text-teal-400/50 mt-4" />
            </div>
            <div>
              <h3 className="text-4xl font-bungee text-teal-400 mb-4">OUR MISSION</h3>
              <p className="text-gray-300 text-lg leading-relaxed">
                To provide exceptional automotive cleaning services that exceed expectations, using eco-friendly products and innovative techniques to protect both vehicles and the environment.
              </p>
              <ArrowUpRight className="w-12 h-12 text-teal-400/50 mt-4" />
            </div>
          </div>

          <div ref={mediaRef} className="space-y-8">
            <div data-cursor="polish" className="relative overflow-hidden rounded-2xl border-2 border-teal-500/30 hover:border-teal-400/70 transition-colors group shadow-[0_0_30px_rgba(0,224,207,0.1)]">
              <img src={founderImage} alt="Founder of Mister Shine, a premier car detailing service in Addis Ababa, Ethiopia" className="w-full h-[300px] object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
            </div>
            <div data-cursor="polish" className="relative overflow-hidden rounded-2xl border-2 border-teal-500/30 hover:border-teal-400/70 transition-colors group shadow-[0_0_30px_rgba(0,224,207,0.1)]">
              <video
                src={facilityVideo}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-[300px] object-cover transition-transform duration-500 group-hover:scale-105"
              >
                Your browser does not support the video tag.
              </video>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-6">
                <h3 className="text-2xl font-bold text-white">Our Facility</h3>
                <p className="text-teal-400">State-of-the-art equipment for car wash in Addis Ababa</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
