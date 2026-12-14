import { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { motion, AnimatePresence } from 'framer-motion';
import logo from '../assets/logo.png';
import { Phone, Menu, X } from 'lucide-react';

interface HeaderProps {
  isMenuOpen: boolean;
  setIsMenuOpen: (isOpen: boolean) => void;
}

const Header = ({ isMenuOpen, setIsMenuOpen }: HeaderProps) => {
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setHasScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${hasScrolled ? 'bg-black/50 backdrop-blur-sm' : 'bg-transparent'} ${isMenuOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            
            <Link to="home" smooth={true} duration={500} className="cursor-pointer">
              <img src={logo} alt="Mister Shine Logo" className="h-16 w-auto" />
            </Link>

            <nav className="hidden md:flex items-center space-x-8">
              <Link to="home" smooth={true} duration={500} className="text-gray-200 hover:text-teal-400 transition-colors nav-link-boxer">Home</Link>
              <Link to="services" smooth={true} duration={500} offset={-80} className="text-gray-200 hover:text-teal-400 transition-colors nav-link-boxer">Services</Link>
              <Link to="about" smooth={true} duration={500} offset={-80} className="text-gray-200 hover:text-teal-400 transition-colors nav-link-boxer">About Us</Link>
              <Link to="contact" smooth={true} duration={500} className="text-gray-200 hover:text-teal-400 transition-colors nav-link-boxer">Contact Us</Link>
            </nav>

            <div className="flex items-center space-x-4">
              <a href="tel:0972517373" className="hidden sm:flex items-center text-gray-200 hover:text-teal-400 transition-colors font-semibold">
                <Phone className="w-5 h-5 mr-2" />
                <span className="font-semibold">0972517373</span>
              </a>
              
              <div className="md:hidden">
                <button onClick={() => setIsMenuOpen(true)} className="text-gray-200 hover:text-teal-400">
                  <span className="sr-only">Open menu</span>
                  <Menu size={28} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
};

export default Header; 