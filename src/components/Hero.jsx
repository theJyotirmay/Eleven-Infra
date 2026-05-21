import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Space, DollarSign, Calendar, ChevronLeft, ChevronRight, PhoneCall } from 'lucide-react';
import oracleImage from '../assets/oracle 1.png';
import aanganImage from '../assets/AANGAN 1.webp';

const slides = [
  {
    id: 1,
    title: 'Eleven The Oracle',
    category: 'Featured Commercial Development',
    description: 'Where prime location meets unparalleled business opportunity. Situated in the heart of Paldi, Ahmedabad, our premier commercial spaces offer the ultimate architecture for enterprise growth.',
    image: oracleImage,
    location: 'Paldi, Ahmedabad',
    price: 'Starts from ₹1 Cr',
    sqft: '80,000 Sq Ft',
    type: 'Commercial',
    detailsLink: '#featured'
  },
  {
    id: 2,
    title: 'Eleven Aangan',
    category: 'Featured Residential Development',
    description: 'Eleven Aangan, Vandematarm Road, opp. Gota D-Mart, Janta Nagar, Chandlodia, Ahmedabad, Gujarat 382481. Conceived with modern comfort and elegance to offer a serene community living experience.',
    image: aanganImage,
    location: 'Chandlodia, Ahmedabad',
    price: 'Starts from ₹62 L',
    sqft: '1,50,000 Sq Ft',
    type: 'Residential',
    detailsLink: '#featured'
  }
];

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const autoplayTimer = useRef(null);

  const startAutoplay = useCallback(() => {
    autoplayTimer.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 8000);
  }, []);

  const resetAutoplay = useCallback(() => {
    if (autoplayTimer.current) {
      clearInterval(autoplayTimer.current);
    }
    startAutoplay();
  }, [startAutoplay]);

  useEffect(() => {
    startAutoplay();
    return () => {
      if (autoplayTimer.current) {
        clearInterval(autoplayTimer.current);
      }
    };
  }, [startAutoplay]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
    resetAutoplay();
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    resetAutoplay();
  };

  const activeSlide = slides[currentSlide];

  return (
    <div id="hero" className="relative min-h-screen lg:h-screen w-full overflow-x-hidden bg-luxury-navy flex items-center py-24 lg:py-0">
      
      {/* Background Image Carousel with cinematic dissolve */}
      <div className="absolute inset-0 w-full h-full overflow-hidden select-none pointer-events-none">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1.02, opacity: 0.6 }}
            exit={{ scale: 1.0, opacity: 0 }}
            transition={{ duration: 1.2, ease: 'easeInOut' }}
            className="absolute inset-0 w-full h-full bg-cover bg-center"
            style={{ 
              backgroundImage: `url(${activeSlide.image})`,
            }}
          />
        </AnimatePresence>
      </div>

      {/* Luxury Cinematic Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-luxury-navy/95 via-luxury-navy/70 to-transparent z-10" />
      <div className="absolute inset-0 bg-gradient-to-t from-luxury-navy via-transparent to-luxury-navy/40 z-10" />

      {/* Main Content */}
      <div className="relative z-20 max-w-7xl mx-auto w-full px-6 lg:px-12 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Headline and CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6">
            
            {/* Tagline / Category */}
            <div className="h-6 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -20, opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className="flex items-center space-x-3"
                >
                  <div className="w-12 h-[1px] bg-white/60" />
                  <span className="text-[12px] text-white/80 uppercase tracking-[0.3em] font-medium">
                    {activeSlide.category}
                  </span>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Main Title */}
            <div className="h-28 sm:h-36 lg:h-48 flex items-center">
              <AnimatePresence mode="wait">
                <motion.h1
                  key={currentSlide}
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -30, opacity: 0 }}
                  transition={{ duration: 0.6, ease: 'easeOut' }}
                  className="font-serif text-4xl sm:text-6xl lg:text-[5rem] leading-[1.1] text-white font-normal"
                >
                  Eleven <br />
                  <span className="italic font-light text-white/90">
                    {activeSlide.title.replace('Eleven ', '')}.
                  </span>
                </motion.h1>
              </AnimatePresence>
            </div>

            {/* Description */}
            <div className="min-h-[72px] flex items-start">
              <AnimatePresence mode="wait">
                <motion.p
                  key={currentSlide}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="text-white/70 max-w-md text-sm md:text-base font-light tracking-wide leading-relaxed"
                >
                  {activeSlide.description}
                </motion.p>
              </AnimatePresence>
            </div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4 w-full sm:w-auto"
            >
              <motion.a
                href={activeSlide.detailsLink}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className="bg-white text-luxury-navy font-semibold text-[12px] uppercase tracking-[0.2em] px-8 py-4.5 hover:bg-neutral-soft transition-colors duration-300 text-center shadow-2xl"
              >
                Details
              </motion.a>
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className="border border-white/30 text-white font-semibold text-[12px] uppercase tracking-[0.2em] px-8 py-4.5 hover:bg-white hover:text-luxury-navy hover:border-white transition-all duration-300 text-center"
              >
                Inquire Now
              </motion.a>
            </motion.div>
          </div>

          {/* Floating Glassmorphism Info Card */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end w-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ x: 40, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -40, opacity: 0 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                whileHover={{ y: -5 }}
                className="glass-luxury-dark w-full max-w-[400px] p-8 shadow-2xl text-white space-y-6 text-left"
              >
                <div className="flex justify-between items-start border-b border-white/10 pb-4">
                  <div>
                    <h3 className="font-serif text-2xl font-normal tracking-wide">{activeSlide.title}</h3>
                    <p className="text-white/50 text-[11px] uppercase tracking-widest mt-1">{activeSlide.type} Space</p>
                  </div>
                  <span className="text-[10px] uppercase tracking-widest border border-white/25 px-2.5 py-1 text-white/90 font-semibold shrink-0">
                    Featured
                  </span>
                </div>

                {/* Specs Grid */}
                <div className="grid grid-cols-2 gap-y-5 gap-x-4">
                  <div className="flex items-center space-x-3">
                    <MapPin size={16} className="text-white/60 shrink-0" />
                    <div>
                      <p className="text-white/40 text-[9px] uppercase tracking-widest">Address</p>
                      <p className="text-xs font-light text-white/95 leading-tight">{activeSlide.location}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <DollarSign size={16} className="text-white/60 shrink-0" />
                    <div>
                      <p className="text-white/40 text-[9px] uppercase tracking-widest">Pricing</p>
                      <p className="text-sm font-light text-white/95">{activeSlide.price}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Space size={16} className="text-white/60 shrink-0" />
                    <div>
                      <p className="text-white/40 text-[9px] uppercase tracking-widest">Area</p>
                      <p className="text-sm font-light text-white/95">{activeSlide.sqft}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Calendar size={16} className="text-white/60 shrink-0" />
                    <div>
                      <p className="text-white/40 text-[9px] uppercase tracking-widest">Type</p>
                      <p className="text-sm font-light text-white/95">{activeSlide.type}</p>
                    </div>
                  </div>
                </div>

                <div className="border-t border-white/10 pt-4 flex items-center justify-between text-xs text-white/60">
                  <span>Ahmedabad, Gujarat</span>
                  <a href={activeSlide.detailsLink} className="text-white hover:text-white/80 underline underline-offset-4 tracking-wider uppercase text-[10px]">
                    Details
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </div>

      {/* Slider Controls - Desktop */}
      <div className="absolute bottom-10 right-12 z-30 hidden lg:flex items-center space-x-4">
        {/* Previous Button */}
        <button
          onClick={prevSlide}
          className="w-12 h-12 rounded-full border border-white/20 bg-white/5 hover:bg-white hover:text-luxury-navy flex items-center justify-center text-white transition-all duration-300 backdrop-blur-md cursor-pointer focus:outline-none"
          aria-label="Previous slide"
        >
          <ChevronLeft size={20} />
        </button>

        {/* Linear Indicator bars */}
        <div className="flex items-center space-x-2.5 px-2">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => {
                setCurrentSlide(idx);
                resetAutoplay();
              }}
              className={`h-[2px] transition-all duration-500 cursor-pointer ${
                currentSlide === idx ? 'w-10 bg-white' : 'w-4 bg-white/35'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

        {/* Next Button */}
        <button
          onClick={nextSlide}
          className="w-12 h-12 rounded-full border border-white/20 bg-white/5 hover:bg-white hover:text-luxury-navy flex items-center justify-center text-white transition-all duration-300 backdrop-blur-md cursor-pointer focus:outline-none"
          aria-label="Next slide"
        >
          <ChevronRight size={20} />
        </button>
      </div>

      {/* Slider Controls - Mobile */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 lg:hidden flex items-center space-x-3.5">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => {
              setCurrentSlide(idx);
              resetAutoplay();
            }}
            className={`h-2 rounded-full transition-all duration-500 cursor-pointer ${
              currentSlide === idx ? 'w-7 bg-white' : 'w-2 bg-white/35'
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>

    </div>
  );
};

export default Hero;
