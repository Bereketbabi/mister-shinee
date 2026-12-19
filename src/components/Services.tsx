import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";
import basicCleaningVideo from '../assets/services/Basic External Cleaning.mp4';
import advancedCleaningVideo from '../assets/services/Advanced External Cleaning.mp4';
import corporateCleaningVideo from '../assets/services/Corporate Level.mp4';
import monthlyPackageImg from '../assets/services/Monthly & Weekly Package.png';
import customCleaningImg from '../assets/services/Custom External Services.png';

// Import videos for custom services subsections
// Using direct imports from the /sub folder
import paintProtectionVideo from '../assets/services/sub/Paint Protection & Polishing.mp4';
import headlightRestorationVideo from '../assets/services/sub/Headlight Restoration.mp4';
import odorRemovalVideo from '../assets/services/sub/Odor Removal.mp4';
import waterSpotRemovalVideo from '../assets/services/sub/Water Spot Removal.mp4';

// Import CSS for slide-up animation
import '../styles/animations.css';

const customServices = [
    {
        name: "Paint Protection & Polishing",
        price: "1000 BIRR",
        media: paintProtectionVideo,
        mediaType: "video",
        description: "Remove scratches, swirl marks, and imperfections for a flawless finish."
    },
    {
        name: "Headlight Restoration",
        price: "800 BIRR",
        media: headlightRestorationVideo,
        mediaType: "video",
        description: "Restore clarity and brightness to foggy, yellowed headlights."
    },
    {
        name: "Odor Removal",
        price: "500 BIRR",
        media: odorRemovalVideo,
        mediaType: "video",
        description: "Premium protection that eliminates unpleasant odors from your vehicle's interior."
    },
    {
        name: "Water Spot Removal",
        price: "300 BIRR",
        media: waterSpotRemovalVideo,
        mediaType: "video",
        description: "Thorough cleaning to remove water spots and mineral deposits from your vehicle's exterior."
    }
];

const services = [
    {
      title: "Basic External Cleaning",
      price: "1500 BIRR",
      description: "Perfect for regular maintenance and essential exterior cleaning",
      items: [
        "Complete exterior wash and rinse",
        "Tire cleaning and shine", 
        "Window and mirror cleaning",
        "Basic paint care",
        "Wheel rim cleaning"
      ],
      media: basicCleaningVideo,
      mediaType: "video",
    },
    {
      title: "Advanced External Cleaning", 
      price: "2,200 BIRR",
      description: "Comprehensive exterior detailing with polishing and premium care",
      items: [
        "Everything in Basic Service",
        "Professional exterior polishing",
        "Paint protection application",
        "Chrome and trim detailing", 
        "High-quality wax finish"
      ],
      media: advancedCleaningVideo,
      mediaType: "video",
      isPopular: true,
    },
    {
      title: "Corporate Level",
      price: "Contact for Price", 
      description: "Specialized external cleaning packages for organizations with multiple vehicles",
      items: [
        "Fleet exterior cleaning services",
        "Customized packages for 2+ vehicles",
        "Priority scheduling",
        "Volume discounts available",
        "Dedicated account management"
      ],
      media: corporateCleaningVideo,
      mediaType: "video",
    },
    {
      title: "Monthly & Weekly Package",
      price: "Discounted Price",
      description: "Regular exterior maintenance subscriptions for consistent vehicle appearance", 
      items: [
        "Scheduled regular exterior cleanings",
        "Significant cost savings",
        "Priority booking",
        "Flexible scheduling options",
        "Custom exterior service combinations"
      ],
      media: monthlyPackageImg,
      mediaType: "image",
    },
    {
      title: "Custom External Services",
      price: "Varies",
      description: "Specialized exterior services tailored to your specific needs",
      items: [
        "Paint protection coating: 500 BIRR",
        "Headlight restoration: 800 BIRR", 
        "Paint correction & polishing: 1000 BIRR",
        "Tire and wheel deep cleaning: 300 BIRR",
        "Custom exterior add-on services"
      ],
      media: customCleaningImg,
      mediaType: "image",
      hasSubServices: true,
    }
  ];

interface CustomServicesModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const CustomServicesModal = ({ isOpen, onClose }: CustomServicesModalProps) => {
    // Handle browser back button
    useEffect(() => {
        if (!isOpen) return;
        window.history.pushState(null, "", window.location.pathname);
        const handlePopState = () => {
            onClose();
        };
        window.addEventListener('popstate', handlePopState);
        return () => {
            window.removeEventListener('popstate', handlePopState);
        };
    }, [isOpen, onClose]);

    // Add state for video hover and loading
    const [hoveringVideo, setHoveringVideo] = useState<number | null>(null);
    const [loadedVideos, setLoadedVideos] = useState<Record<number, boolean>>({});
    // playingVideos state removed - using standard autoPlay instead
    const videoRefs = useRef<Record<number, HTMLVideoElement | null>>({});

    // Removed delayed loading effect - causing autoplay issues

    const handleVideoMouseEnter = (index: number) => {
        setHoveringVideo(index);
        const video = videoRefs.current[index];
        if (video && video.readyState >= 3) {
            video.playbackRate = 1.5;
        }
    };

    const handleVideoMouseLeave = () => {
        const prevIndex = hoveringVideo;
        setHoveringVideo(null);
        if (prevIndex !== null && videoRefs.current[prevIndex]) {
            videoRefs.current[prevIndex]!.playbackRate = 1.0;
        }
    };

    const handleVideoLoaded = (index: number) => {
        setLoadedVideos(prev => ({ ...prev, [index]: true }));
    };

    const handleVideoRef = (el: HTMLVideoElement | null, index: number) => {
        if (el) {
            videoRefs.current[index] = el;
        }
    };
    
    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div 
                    className="fixed inset-0 bg-black/80 backdrop-blur-lg z-50 flex items-center justify-center"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4, ease: "easeInOut" }}
                >
                    <motion.div 
                        className="w-full h-full overflow-y-auto"
                        initial={{ scale: 0.95 }}
                        animate={{ scale: 1 }}
                        exit={{ scale: 0.95 }}
                        transition={{ duration: 0.4, ease: "easeInOut" }}
                    >
                        <div className="container mx-auto px-4 py-16 sm:py-24">
                            <div className="flex justify-between items-start mb-12">
                                <div>
                                    <h2 className="text-4xl sm:text-5xl font-bungee text-teal-400">Custom Services</h2>
                                    <p className="text-gray-300 text-lg mt-2 max-w-3xl">
                                        Explore our specialized exterior services tailored to your specific needs.
                                    </p>
                                </div>
                                <button 
                                    onClick={onClose}
                                    className="bg-gray-800/50 text-white p-3 rounded-full hover:bg-gray-700 transition-colors"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>
                            </div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                {customServices.map((service, index) => (
                                    <motion.div 
                                        key={index}
                                        className="bg-gray-900/60 rounded-2xl overflow-hidden border border-teal-500/20 shadow-xl transition-all duration-300 hover:shadow-teal-500/20 hover:border-teal-500/40 hover:-translate-y-1"
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.5, delay: 0.2 + index * 0.1, ease: "easeOut" }}
                                    >
                                        <div className="relative h-56 overflow-hidden" 
                                             onMouseEnter={() => handleVideoMouseEnter(index)}
                                             onMouseLeave={handleVideoMouseLeave}>
                                            {service.mediaType === "video" ? (
                                                <>
                                                    {!loadedVideos[index] && (
                                                        <div className="absolute inset-0 flex items-center justify-center bg-gray-900">
                                                            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-teal-500"></div>
                                                        </div>
                                                    )}
                                                    <video
                                                        id={`custom-video-${index}`}
                                                        ref={(el) => handleVideoRef(el, index)}
                                                        src={service.media}
                                                        autoPlay
                                                        muted
                                                        loop
                                                        playsInline
                                                        preload="auto"
                                                        onLoadedData={() => handleVideoLoaded(index)}
                                                        className="w-full h-full object-cover will-change-transform"
                                                        style={{ 
                                                            transform: hoveringVideo === index ? 'scale(1.05)' : 'scale(1)',
                                                            transition: 'transform 800ms cubic-bezier(0.25, 1, 0.5, 1)',
                                                            WebkitBackfaceVisibility: 'hidden',
                                                            backfaceVisibility: 'hidden',
                                                        }}
                                                    />
                                                    <div className="absolute top-2 left-2 bg-black/40 backdrop-blur-sm text-white py-1 px-2 rounded-full text-xs font-medium flex items-center">
                                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                        </svg>
                                                        Live Demo
                                                    </div>
                                                </>
                                            ) : (
                                                <img 
                                                    src={service.media} 
                                                    alt={service.name} 
                                                    className="w-full h-full object-cover" 
                                                    style={{ 
                                                        transform: hoveringVideo === index ? 'scale(1.05)' : 'scale(1)',
                                                        transition: 'transform 800ms cubic-bezier(0.25, 1, 0.5, 1)',
                                                        WebkitBackfaceVisibility: 'hidden',
                                                        backfaceVisibility: 'hidden',
                                                    }}
                                                />
                                            )}
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                                            <div className="absolute top-4 right-4 bg-teal-500 text-white font-bold py-2 px-5 rounded-full shadow-lg text-lg">
                                                {service.price}
                                            </div>
                                        </div>
                                        <div className="p-6">
                                            <h3 className="text-2xl font-bold text-white mb-2">{service.name}</h3>
                                            <p className="text-gray-400 mb-5">{service.description}</p>
                                            <div className="flex items-center text-teal-300 space-x-4">
                                                <div className="flex items-center">
                                                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                                                    <span>Professional Application</span>
                                                </div>
                                                <div className="flex items-center">
                                                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                                                    <span>Premium Products</span>
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

const ServiceCard = ({ service, index }: { service: typeof services[0], index: number }) => {
    const [showContactBox, setShowContactBox] = useState(false);
    const [showCustomServices, setShowCustomServices] = useState(false);
    const cardRef = useRef<HTMLDivElement>(null);
    const videoRef = useRef<HTMLVideoElement>(null);
    const [isVisible, setIsVisible] = useState(false);
    const [isHovering, setIsHovering] = useState(false);
    const [videoLoaded, setVideoLoaded] = useState(false);
    // Remove the isPlaying state

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    // setIsPlaying(true); // This line is removed
                    observer.unobserve(entry.target);
                }
            },
            {
                threshold: 0.1,
                rootMargin: '0px 0px -100px 0px'
            }
        );

        if (cardRef.current) {
            observer.observe(cardRef.current);
        }

        return () => {
            if (cardRef.current) {
                observer.unobserve(cardRef.current);
            }
        };
    }, []);

    // Handle mouse enter/leave for video interaction with debouncing
    const handleMouseEnter = () => {
        setIsHovering(true);
        if (videoRef.current && videoRef.current.readyState >= 3) {
            // Only change speed if video is mostly loaded
            videoRef.current.playbackRate = 1.5;
        }
    };

    const handleMouseLeave = () => {
        setIsHovering(false);
        if (videoRef.current) {
            videoRef.current.playbackRate = 1.0;
        }
    };

    const handleVideoLoaded = () => {
        setVideoLoaded(true);
    };

    const handleContactClick = () => {
        // Ensure clipboard API is available and in a secure context
        if (navigator.clipboard && window.isSecureContext) {
            navigator.clipboard.writeText('0972517373')
                .then(() => {
                    toast.success("Copied to clipboard!");
                })
                
        } 
        setShowContactBox(true);
    };

    const PriceBadge = () => {
        const [price, currency] = (service.price || "").split(" ");
        const isNumericPrice = !isNaN(parseFloat(price));

        if (service.price === "Contact for Price") {
            return (
                <>
                    <button 
                        onClick={handleContactClick}
                        className="absolute top-2 right-2 bg-teal-500 text-white font-bold py-2 px-4 rounded-full shadow-lg transform -rotate-12 transition-all duration-200 ease-in-out hover:scale-110 focus:outline-none focus:ring-2 focus:ring-teal-300 group"
                    >
                        <span className="relative z-10">Contact for Price</span>
                        <span className="absolute inset-0 overflow-hidden rounded-full">
                            <span className="absolute left-0 top-0 h-full w-0 bg-white/20 transform -skew-x-20 transition-all duration-700 ease-in-out group-hover:w-[150%] group-hover:left-[100%]"></span>
                        </span>
                    </button>
                    <AnimatePresence>
                    {showContactBox && (
                        <motion.div 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[999]" onClick={() => setShowContactBox(false)}>
                            <motion.div 
                                initial={{ scale: 0.9, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0.9, opacity: 0 }}
                                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                className="bg-gray-800 border border-teal-500 rounded-2xl shadow-2xl p-8 text-center transform" onClick={(e) => e.stopPropagation()}>
                                <div className="relative">
                                    <button 
                                        onClick={() => setShowContactBox(false)} 
                                        className="absolute -top-4 -right-4 bg-gray-700 text-gray-300 hover:text-white w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-200"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                            <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                                        </svg>
                                    </button>
                                    <h3 className="text-2xl font-bold text-teal-400 font-bungee mb-4">Contact Number</h3>
                                    <p className="text-4xl font-sprintura text-white bg-gray-900 px-6 py-3 rounded-lg">0972517373</p>
                                    <a href="tel:0972517373" className="mt-6 inline-block bg-teal-500 text-white font-bold py-2 px-6 rounded-lg transition-colors duration-300 hover:bg-teal-600">
                                        Call
                                    </a>
                                </div>
                            </motion.div>
                        </motion.div>
                    )}
                    </AnimatePresence>
                </>
            );
        }

        if (isNumericPrice) {
            return (
                <div className="absolute top-2 right-2 bg-teal-500 text-white font-bold py-2 px-4 rounded-full shadow-lg transform -rotate-12">
                    <span className="text-xl">{price}</span>
                    <span className="text-sm ml-1">{currency}</span>
                </div>
            );
        }
        
        return (
            <div className="absolute top-2 right-2 bg-black/50 backdrop-blur-sm text-white font-bold py-1 px-3 rounded-lg shadow-lg transform -rotate-12">
                {service.price}
            </div>
        )
    }

    const isEven = index % 2 === 0;

    return (
        <>
            <div ref={cardRef} className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
                {/* Media Column (Image or Video) */}
                <motion.div
                    data-cursor="polish"
                    className={`group relative rounded-3xl overflow-hidden shadow-2xl shadow-teal-900/20 border border-teal-500/15 hover:border-teal-400/50 transition-colors duration-300 ${isEven ? 'md:order-1' : 'md:order-2'}`}
                    initial={{ x: isEven ? -60 : 60, opacity: 1 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.75, ease: "easeOut" }}
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                >
                    {/* Rotary-polish sheen sweep on hover */}
                    <div className="pointer-events-none absolute inset-0 z-20 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out bg-gradient-to-r from-transparent via-teal-300/20 to-transparent skew-x-[-18deg]" />
                    {service.mediaType === "video" ? (
                        <>
                            {!videoLoaded && isVisible && (
                                <div className="absolute inset-0 flex items-center justify-center bg-gray-900">
                                    <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-teal-500"></div>
                                </div>
                            )}
                            <video
                                ref={videoRef}
                                src={service.media}
                                autoPlay
                                muted
                                loop
                                playsInline
                                preload="auto"
                                onLoadedData={handleVideoLoaded}
                                className={`w-full h-96 object-cover will-change-transform ${isHovering ? 'scale-105 transform-gpu' : 'scale-100 transform-gpu'}`}
                                style={{ 
                                    transition: 'transform 800ms cubic-bezier(0.25, 1, 0.5, 1)',
                                    WebkitBackfaceVisibility: 'hidden',
                                    backfaceVisibility: 'hidden'
                                }}
                            />
                            <div className="absolute top-4 left-4 bg-black/40 backdrop-blur-sm text-white py-1 px-3 rounded-full text-xs font-medium flex items-center">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                Live Demo
                            </div>
                        </>
                    ) : (
                        <img
                            src={service.media}
                            alt={service.title}
                            className={`w-full h-96 object-cover transition-transform duration-700 ${isHovering ? 'scale-110' : 'scale-100'}`}
                            loading="lazy"
                        />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    <PriceBadge />
                </motion.div>

                {/* Text Column */}
                <motion.div
                    className={`flex flex-col ${isEven ? 'md:order-2' : 'md:order-1'}`}
                    initial={{ x: isEven ? 60 : -60, opacity: 1 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.75, ease: "easeOut", delay: 0.12 }}
                >
                    <h3 className="text-3xl font-bungee text-teal-400 mb-3">{service.title}</h3>
                    <p className="text-gray-400 mb-6">{service.description}</p>
                    <ul className="space-y-3 text-gray-300 text-sm mb-8 border-l-2 border-teal-500/30 pl-6">
                        {service.items.map((item, idx) => (
                            <li key={idx} className="flex items-start">
                                <svg className="w-4 h-4 mr-3 text-teal-400 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                                <span>{item.replace(/ETB/g, 'BIRR')}</span>
                            </li>
                        ))}
                    </ul>

                    {service.hasSubServices ? (
                        <button
                            onClick={() => setShowCustomServices(true)}
                            className="mt-auto bg-teal-500/10 text-teal-300 border border-teal-500/30 rounded-lg py-3 px-6 text-base font-semibold transition-all hover:bg-teal-500/20 hover:shadow-lg hover:shadow-teal-500/10 flex items-center justify-center group self-start"
                        >
                            View All Custom Services
                            <svg className="ml-2 w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path></svg>
                        </button>
                    ) : (
                         <div className="mt-auto pt-8"></div>
                    )}
                </motion.div>
            </div>

            {/* Modal remains the same */}
            <CustomServicesModal
                isOpen={showCustomServices}
                onClose={() => setShowCustomServices(false)}
            />
        </>
    );
};

const Services = () => {
    const sectionRef = useRef<HTMLElement>(null);
    const lineRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (typeof window === 'undefined') return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        gsap.registerPlugin(ScrollTrigger);
        const ctx = gsap.context(() => {
            if (lineRef.current && sectionRef.current) {
                gsap.fromTo(
                    lineRef.current,
                    { scaleY: 0 },
                    {
                        scaleY: 1,
                        ease: 'none',
                        transformOrigin: 'top center',
                        scrollTrigger: {
                            trigger: sectionRef.current,
                            start: 'top 65%',
                            end: 'bottom 80%',
                            scrub: 0.6,
                        },
                    }
                );
            }
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section id="services" className="relative py-24 overflow-hidden" ref={sectionRef}>
            <div className="container mx-auto px-4 relative">
                {/* Scroll-driven cyan wash beam along center spine on desktop */}
                <div
                    className="pointer-events-none hidden md:block absolute left-1/2 top-44 bottom-12 w-px -translate-x-1/2 bg-teal-500/10"
                    aria-hidden="true"
                >
                    <div
                        ref={lineRef}
                        className="w-full h-full bg-gradient-to-b from-teal-400 via-cyan-300 to-teal-500 shadow-[0_0_16px_rgba(0,224,207,0.6)]"
                        style={{ transform: 'scaleY(0)' }}
                    />
                </div>
                <motion.div
                    className="text-center mb-20"
                    initial={{ opacity: 1, y: 0 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    <h2 className="text-5xl font-bungee text-gray-100 mb-4">Our Services</h2>
                    <p className="text-xl text-gray-400 font-sans">Choose the perfect package for your vehicle.</p>
                </motion.div>
                <div className="space-y-24 max-w-6xl mx-auto">
                    {services.map((service, index) => (
                        <ServiceCard key={index} service={service} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;