import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ThumbsUp, Clock, ClipboardCheck, Target, ArrowUpRight } from 'lucide-react';

// Import images and video
import founderImage from '../assets/about/founder.jpg';
import facilityVideo from '../assets/about/facility-video.mp4';
import aboutImage1 from '../assets/about/about-image-1.jpg';
import aboutImage2 from '../assets/about/about-image-2.jpg';
import aboutImage3 from '../assets/about/about-image-3.jpg';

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
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 });

  return (
    <section id="about" className="py-24 bg-black" ref={sectionRef}>
      <div className="container mx-auto px-4">
        {/* Top Section */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-5xl md:text-6xl font-bungee text-gray-100 mb-4 uppercase tracking-wider">
            About <span className="text-teal-400">Us</span>
          </h2>
          <p className="text-lg text-gray-400 font-sans max-w-3xl mx-auto">
            Founded in 2024, Mister Shine is dedicated to providing the highest quality car cleaning services in Addis Ababa, setting a new standard for excellence in automotive care.
          </p>
        </motion.div>

        {/* Feature Cards Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
          {featureCards.map((card, index) => (
            <motion.div
              key={index}
              className="bg-gray-900/50 p-6 rounded-2xl border border-gray-800 flex items-center space-x-4 transition-all duration-300 hover:border-teal-500/50 hover:bg-gray-900 hover:-translate-y-1"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
            >
              <div>{card.icon}</div>
              <div>
                <h3 className="text-lg font-bold text-white">{card.title}</h3>
                <p className="text-sm text-gray-400">{card.description}</p>
              </div>
              <ArrowUpRight className="w-5 h-5 text-gray-600 ml-auto" />
            </motion.div>
          ))}
        </div>
        
        {/* Mission and Vision Section */}
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div 
            className="space-y-12"
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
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
          </motion.div>

          <motion.div 
            className="space-y-8"
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.7 }}
          >
            <div className="relative overflow-hidden rounded-2xl border-2 border-teal-500/30 group">
              <img src={founderImage} alt="Founder of Mister Shine, a premier car detailing service in Addis Ababa, Ethiopia" className="w-full h-[300px] object-cover transition-transform duration-300 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-6">
              
              </div>
            </div>
            <div className="relative overflow-hidden rounded-2xl border-2 border-teal-500/30 group">
              <video
                src={facilityVideo}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-[300px] object-cover transition-transform duration-300 group-hover:scale-105"
              >
                Your browser does not support the video tag.
              </video>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-6">
                <h3 className="text-2xl font-bold text-white">Our Facility</h3>
                <p className="text-teal-400">State-of-the-art equipment for car wash in Addis Ababa</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs; 