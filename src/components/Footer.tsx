import React from 'react';
import { FaPhone, FaTiktok } from 'react-icons/fa';
import logo from '../assets/logo.png';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black py-8">
      <div className="container mx-auto px-4 text-center">
        <img src={logo} alt="Mister Shine Logo" className="h-20 mx-auto mb-6" />
        <h1 
          className="text-4xl text-white font-['Sprintura'] tracking-wider" 
          style={{ textShadow: '0 0 8px rgba(0, 255, 255, 0.6), 0 0 16px rgba(0, 255, 255, 0.4)' }}
        >
          MISTER SHINE
        </h1>
        <div className="flex justify-center space-x-10 my-8">
          <a href="tel:0972517373" className="footer-social-icon">
            <FaPhone size={30} />
          </a>
          <a href="https://www.tiktok.com/@mr_shine_carwash?_t=ZM-8zO3zA4XwIy&_r=1" target="_blank" rel="noopener noreferrer" className="footer-social-icon">
            <FaTiktok size={30} />
          </a>
        </div>
        <p className="text-xs text-gray-400 tracking-widest">&copy; {new Date().getFullYear()} MISTER SHINE. ALL RIGHTS RESERVED.</p>
      </div>
    </footer>
  );
};

export default Footer; 