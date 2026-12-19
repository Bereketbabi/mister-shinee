import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { scroller } from 'react-scroll';
import logo from '../assets/logo.png';
import { Phone, Menu } from 'lucide-react';

interface HeaderProps {
  isMenuOpen: boolean;
  setIsMenuOpen: (isOpen: boolean) => void;
}

const navItems = [
  { label: 'Home', to: '/', sectionId: 'home', offset: 0 },
  { label: 'Services', to: '/services', sectionId: 'services', offset: -80 },
  { label: 'About Us', to: '/about', sectionId: 'about', offset: -80 },
  { label: 'Contact Us', to: '/contact', sectionId: 'contact', offset: 0 },
];

const Header = ({ isMenuOpen, setIsMenuOpen }: HeaderProps) => {
  const [hasScrolled, setHasScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setHasScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    to: string,
    sectionId: string,
    offset: number
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (location.pathname === '/') {
      scroller.scrollTo(sectionId, { smooth: true, duration: 500, offset });
    } else {
      navigate(to);
    }
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${hasScrolled ? 'bg-black/50 backdrop-blur-sm' : 'bg-transparent'} ${isMenuOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <a
            href="/"
            onClick={(e) => handleNavClick(e, '/', 'home', 0)}
            className="cursor-pointer"
          >
            <img src={logo} alt="Mister Shine Logo" className="h-16 w-auto" />
          </a>

          <nav aria-label="Primary Navigation" className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <a
                key={item.to}
                href={item.to}
                onClick={(e) => handleNavClick(e, item.to, item.sectionId, item.offset)}
                className="text-gray-200 hover:text-teal-400 transition-colors nav-link-boxer"
              >
                {item.label}
              </a>
            ))}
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
  );
};

export default Header;
