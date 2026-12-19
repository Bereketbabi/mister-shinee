import { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { ThemeProvider } from "./components/theme-provider";
import Header from './components/Header';
import { MobileMenu } from './components/MobileMenu';
import Hero from './components/Hero';
import Services from './components/Services';
import AboutUs from './components/AboutUs';
import ContactUs from './components/ContactUs';
import Footer from './components/Footer';
import ParallaxBackground from './components/ParallaxBackground';
import NotFound from './pages/NotFound';
import { Toaster } from 'sonner';

function HomePage() {
  return (
    <>
      <ParallaxBackground>
        <Hero />
      </ParallaxBackground>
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

  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <ScrollToTop />
      <Header isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
      <MobileMenu isOpen={isMenuOpen} setIsOpen={setIsMenuOpen} />

      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route
            path="/services"
            element={
              <div className="pt-20 bg-black min-h-screen">
                <Services />
                <ContactUs />
              </div>
            }
          />
          <Route
            path="/about"
            element={
              <div className="pt-20 bg-black min-h-screen">
                <AboutUs />
                <ContactUs />
              </div>
            }
          />
          <Route
            path="/contact"
            element={
              <div className="pt-20 bg-black min-h-[75vh]">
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
