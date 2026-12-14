import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-scroll';
import { Phone, X } from 'lucide-react';
import logo from '../assets/logo.png'; // Import the logo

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
      ease: [0.4, 0, 0.2, 1],
      when: "beforeChildren",
      staggerChildren: 0.1
    }
  },
  exit: { 
    opacity: 0, 
    y: "-100%",
    transition: {
      duration: 0.3,
      ease: [0.4, 0, 0.2, 1]
    }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 100 } },
};

const xVariants = {
  hidden: { rotate: -180, opacity: 0, scale: 0 },
  visible: { 
    rotate: 0, 
    opacity: 1, 
    scale: 1,
    transition: {
      type: 'spring',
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
}

export const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen, setIsOpen }) => {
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
            <nav className="flex flex-col items-center justify-center h-full">
              <motion.ul className="flex flex-col items-center space-y-8 text-2xl">
                <motion.li variants={itemVariants}>
                  <Link onClick={() => setIsOpen(false)} to="home" smooth={true} duration={500} className="text-gray-200 hover:text-teal-400 transition-colors">Home</Link>
                </motion.li>
                <motion.li variants={itemVariants}>
                  <Link onClick={() => setIsOpen(false)} to="services" smooth={true} duration={500} offset={-80} className="text-gray-200 hover:text-teal-400 transition-colors">Services</Link>
                </motion.li>
                <motion.li variants={itemVariants}>
                  <Link onClick={() => setIsOpen(false)} to="about" smooth={true} duration={500} offset={-80} className="text-gray-200 hover:text-teal-400 transition-colors">About Us</Link>
                </motion.li>
                <motion.li variants={itemVariants}>
                  <Link onClick={() => setIsOpen(false)} to="contact" smooth={true} duration={500} className="text-gray-200 hover:text-teal-400 transition-colors">Contact Us</Link>
                </motion.li>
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