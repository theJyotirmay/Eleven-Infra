import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, PhoneCall } from 'lucide-react';
import logoImg from '../assets/Eleven logo.png';

export const Logo = ({ light = false }) => (
  <motion.div 
    className="flex items-center cursor-pointer"
    whileHover={{ scale: 1.02 }}
  >
    <img 
      src={logoImg} 
      alt="Eleven Infra Logo" 
      className={`h-9 w-auto object-contain transition-all duration-300 ${
        light ? 'brightness-0 invert' : ''
      }`}
    />
  </motion.div>
);

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'About Us', href: '#philosophy' },
    { name: 'Projects', href: '#featured' },
    { name: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          isScrolled 
            ? 'bg-luxury-navy/95 backdrop-blur-md py-4 shadow-lg border-b border-white/10' 
            : 'bg-transparent py-7'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between">
          {/* Logo */}
          <a href="#hero">
            <Logo light={true} />
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center space-x-10">
            <ul className="flex items-center space-x-8">
              {navLinks.map((link, idx) => (
                <li 
                  key={link.name}
                  className="relative py-2"
                  onMouseEnter={() => setHoveredIndex(idx)}
                  onMouseLeave={() => setHoveredIndex(null)}
                >
                  <a
                    href={link.href}
                    className="text-[13px] tracking-[0.2em] uppercase transition-colors duration-300 font-medium text-white/80 hover:text-white"
                  >
                    {link.name}
                  </a>
                  {hoveredIndex === idx && (
                    <motion.div
                      layoutId="navUnderline"
                      className="absolute bottom-0 left-0 w-full h-[1px] bg-white"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                    />
                  )}
                </li>
              ))}
            </ul>

            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center space-x-2 text-[12px] uppercase tracking-[0.18em] px-5 py-2.5 rounded-none border transition-all duration-300 font-semibold border-white text-white hover:bg-white hover:text-luxury-navy"
            >
              <PhoneCall size={13} />
              <span>Inquire</span>
            </motion.a>
          </div>

          {/* Mobile Hamburger Toggle */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 transition-colors focus:outline-none text-white"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 bg-luxury-navy/98 backdrop-blur-lg z-40 flex flex-col justify-between p-8 pt-28 overflow-y-auto"
          >
            <div className="flex flex-col space-y-8 px-4 shrink-0">
              {navLinks.map((link, idx) => (
                <motion.div
                  key={link.name}
                  initial={{ x: -30, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: -30, opacity: 0 }}
                  transition={{ delay: idx * 0.08, duration: 0.5, ease: 'easeOut' }}
                >
                  <a
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="text-2xl font-serif text-white/90 hover:text-white tracking-[0.15em] uppercase hover:pl-2 transition-all duration-300"
                  >
                    {link.name}
                  </a>
                </motion.div>
              ))}
            </div>

            {/* Mobile Footer Area */}
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 20, opacity: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="border-t border-white/10 pt-6 px-4 flex flex-col space-y-4 shrink-0 mt-12"
            >
              <div className="text-[12px] uppercase text-white/40 tracking-[0.2em]">
                HEADQUARTERS
              </div>
              <p className="text-white/60 text-xs tracking-wide leading-relaxed">
                Eleven The Oracle, opposite Patel Tours and Travel, Paldi, Ahmedabad, Gujarat
              </p>
              <a
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="w-full text-center border border-white text-white uppercase tracking-[0.2em] text-[13px] py-4 hover:bg-white hover:text-luxury-navy transition-colors font-semibold"
              >
                Get In Touch
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
