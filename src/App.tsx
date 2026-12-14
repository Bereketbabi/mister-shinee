import { useState } from 'react';
import { ThemeProvider } from "./components/theme-provider";
import Header from './components/Header';
import { MobileMenu } from './components/MobileMenu';
import Hero from './components/Hero';
import Services from './components/Services';
import AboutUs from './components/AboutUs';
import ContactUs from './components/ContactUs';
import Footer from './components/Footer';
import ParallaxBackground from './components/ParallaxBackground';
import { Toaster } from 'sonner';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <Header isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
      <MobileMenu isOpen={isMenuOpen} setIsOpen={setIsMenuOpen} />
      
      <main>
        <ParallaxBackground>
          <Hero />
        </ParallaxBackground>
        <Services />
        <AboutUs />
        <ContactUs />
      </main>

      <Footer />
      <Toaster richColors />
    </ThemeProvider>
  )
}

export default App 