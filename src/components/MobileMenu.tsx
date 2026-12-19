import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation, useNavigate } from 'react-router-dom';
import { scroller } from 'react-scroll';
import { Phone, X } from 'lucide-react';
import logo from '../assets/logo.png';

interface MobileMenuProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

const menuVariants = {
  hidden: { opacity: 0, y: "-100%" },
  visible: {
    opacity: 1,
    y: "0%",
    transition: {
      duration: 0.4,
      ease: [0.4, 0, 0.2, 1] as const,
      when: "beforeChildren",
      staggerChildren: 0.1
    }
  },
  exit: {
    opacity: 0,
    y: "-100%",
    transition: {
      duration: 0.3,
      ease: [0.4, 0, 0.2, 1] as const
    }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { type: 'spring' as const, stiffness: 100 } },
};

const xVariants = {
  hidden: { rotate: -180, opacity: 0, scale: 0 },
  visible: {
    rotate: 0,
    opacity: 1,
    scale: 1,
    transition: {
      type: 'spring' as const,
      stiffness: 260,
      damping: 20,
      delay: 0.2,
    }
  },
  exit: {
    rotate: -180,
    opacity: 0,
    scale: 0,
    transition: {
      duration: 0.2
    }
  }
};

const mobileNavItems = [
  { label: 'Home', to: '/', sectionId: 'home', offset: 0 },
  { label: 'Services', to: '/services', sectionId: 'services', offset: -80 },
  { label: 'About Us', to: '/about', sectionId: 'about', offset: -80 },
  { label: 'Contact Us', to: '/contact', sectionId: 'contact', offset: 0 },
];

export const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen, setIsOpen }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    to: string,
    sectionId: string,
    offset: number
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    setIsOpen(false);
    if (location.pathname === '/') {
      scroller.scrollTo(sectionId, { smooth: true, duration: 500, offset });
    } else {
      navigate(to);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          variants={menuVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="fixed inset-0 z-[99999] bg-black/90 backdrop-blur-md md:hidden"
        >
          <div className="absolute top-5 left-4">
            <img src={logo} alt="Mister Shine Logo" className="h-16 w-auto" />
            <motion.button
              onClick={() => setIsOpen(false)}
              className="mt-2 text-gray-400 hover:text-teal-400"
              aria-label="Close menu"
              variants={xVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <X size={32} />
            </motion.button>
          </div>

          <div className="container mx-auto px-4 h-full">
            <nav aria-label="Mobile Navigation" className="flex flex-col items-center justify-center h-full">
              <motion.ul className="flex flex-col items-center space-y-8 text-2xl">
                {mobileNavItems.map((item) => (
                  <motion.li key={item.to} variants={itemVariants}>
                    <a
                      href={item.to}
                      onClick={(e) => handleNavClick(e, item.to, item.sectionId, item.offset)}
                      className="text-gray-200 hover:text-teal-400 transition-colors"
                    >
                      {item.label}
                    </a>
                  </motion.li>
                ))}
                <motion.li variants={itemVariants} className="pt-8">
                  <a href="tel:0972517373" className="flex items-center space-x-3 text-teal-400 font-semibold">
                    <Phone className="w-6 h-6" />
                    <span>0972517373</span>
                  </a>
                </motion.li>
              </motion.ul>
            </nav>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
