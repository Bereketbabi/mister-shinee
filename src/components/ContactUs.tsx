import React from 'react';
import { FaPhone, FaTiktok } from 'react-icons/fa';
import { BsFillCalendar2WeekFill, BsFillCalendar2DateFill, BsFillCalendar2XFill } from 'react-icons/bs';

const ContactUs: React.FC = () => {
  return (
    <div id="contact" className="py-24 bg-transparent text-white">
      <div className="container mx-auto px-4">
        <h2 className="text-5xl font-extrabold text-center mb-16 text-white drop-shadow-lg">Get In Touch</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          <div className="bg-black bg-opacity-40 backdrop-blur-sm border border-cyan-400/30 rounded-2xl p-8 transform hover:scale-105 transition-transform duration-300">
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

          <div className="bg-black bg-opacity-40 backdrop-blur-sm border border-purple-400/30 rounded-2xl p-8 transform hover:scale-105 transition-transform duration-300">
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
    </div>
  );
};

export default ContactUs; 