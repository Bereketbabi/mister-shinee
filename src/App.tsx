import { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { ThemeProvider } from './components/theme-provider';
import Header from './components/Header';
import { MobileMenu } from './components/MobileMenu';
import Hero from './components/Hero';
import Services from './components/Services';
import AboutUs from './components/AboutUs';
import ContactUs from './components/ContactUs';
import Footer from './components/Footer';
import NotFound from './pages/NotFound';
import { Preloader } from './components/Preloader';
import { DetailingCursor } from './components/DetailingCursor';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { Toaster } from 'sonner';

function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <AboutUs />
      <ContactUs />
    </>
  );
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const update = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(update);
      lenis.destroy();
    };
  }, []);

  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <Preloader />
      <AmbientBackdrop />
      <DetailingCursor />
      <ScrollToTop />
      <Header isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
      <MobileMenu isOpen={isMenuOpen} setIsOpen={setIsMenuOpen} />

      <main className="relative z-10">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route
            path="/services"
            element={
              <div className="pt-20 bg-black/90 min-h-screen">
                <Services />
                <ContactUs />
              </div>
            }
          />
          <Route
            path="/about"
            element={
              <div className="pt-20 bg-black/90 min-h-screen">
                <AboutUs />
                <ContactUs />
              </div>
            }
          />
          <Route
            path="/contact"
            element={
              <div className="pt-20 bg-black/90 min-h-[75vh]">
                <ContactUs />
              </div>
            }
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />
      <Toaster richColors />
    </ThemeProvider>
  );
}

export default App;
