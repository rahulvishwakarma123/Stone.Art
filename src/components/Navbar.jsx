import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);

  const services = [
    'CNC Precision',
    'Waterjet Cutting',
    'Stone Murals',
    'Stone Jalis',
    'Stone Cladding',
    'Floor Inlays',
    'Decorative Stone Art'
  ];

  const navVariants = {
    hidden: { y: -100, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const menuVariants = {
    open: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.3,
        ease: "easeOut"
      }
    },
    closed: {
      opacity: 0,
      scale: 0.95,
      transition: {
        duration: 0.2,
        ease: "easeIn"
      }
    }
  };

  const dropdownVariants = {
    open: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.3,
        ease: "easeOut"
      }
    },
    closed: {
      opacity: 0,
      y: -10,
      transition: {
        duration: 0.2,
        ease: "easeIn"
      }
    }
  };

  return (
    <motion.nav
      variants={navVariants}
      initial="hidden"
      animate="visible"
      className="bg-stone-800 shadow-lg sticky top-0 z-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo and Title */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-amber-500 rounded-full flex items-center justify-center">
              <span className="text-stone-800 font-bold text-lg">S</span>
            </div>
            <div>
              <h1 className="text-xl font-serif font-bold text-white">
                Stone N Art
              </h1>
              <p className="text-xs text-stone-300 hidden sm:block">
                Envision your dream into reality
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {/* Services Dropdown */}
            <div className="relative">
              <button
                onMouseEnter={() => setIsServicesOpen(true)}
                onMouseLeave={() => setIsServicesOpen(false)}
                className="text-stone-200 hover:text-amber-400 transition-colors duration-200 font-medium flex items-center space-x-1"
              >
                <span>Services</span>
                <motion.svg
                  animate={{ rotate: isServicesOpen ? 180 : 0 }}
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </motion.svg>
              </button>

              <AnimatePresence>
                {isServicesOpen && (
                  <motion.div
                    variants={dropdownVariants}
                    initial="closed"
                    animate="open"
                    exit="closed"
                    onMouseEnter={() => setIsServicesOpen(true)}
                    onMouseLeave={() => setIsServicesOpen(false)}
                    className="absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-xl border border-stone-200 py-2"
                  >
                    {services.map((service, index) => (
                      <a
                        key={service}
                        href={`#${service.toLowerCase().replace(/\s+/g, '-')}`}
                        className="block px-4 py-2 text-stone-700 hover:bg-amber-50 hover:text-amber-700 transition-colors duration-200"
                      >
                        {service}
                      </a>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Other Links */}
            <a
              href="#about"
              className="text-stone-200 hover:text-amber-400 transition-colors duration-200 font-medium"
            >
              About
            </a>
            <a
              href="#gallery"
              className="text-stone-200 hover:text-amber-400 transition-colors duration-200 font-medium"
            >
              Gallery
            </a>
            <a
              href="#contact"
              className="text-stone-200 hover:text-amber-400 transition-colors duration-200 font-medium"
            >
              Contact Us
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-stone-200 hover:text-amber-400 transition-colors duration-200 p-2"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              variants={menuVariants}
              initial="closed"
              animate="open"
              exit="closed"
              className="md:hidden bg-stone-700 border-t border-stone-600"
            >
              <div className="px-2 pt-2 pb-3 space-y-1">
                {/* Services Accordion */}
                <div>
                  <button
                    onClick={() => setIsServicesOpen(!isServicesOpen)}
                    className="w-full text-left px-3 py-2 text-stone-200 hover:text-amber-400 transition-colors duration-200 font-medium flex justify-between items-center"
                  >
                    <span>Services</span>
                    <motion.svg
                      animate={{ rotate: isServicesOpen ? 180 : 0 }}
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </motion.svg>
                  </button>
                  
                  <AnimatePresence>
                    {isServicesOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="pl-6 space-y-1"
                      >
                        {services.map((service) => (
                          <a
                            key={service}
                            href={`#${service.toLowerCase().replace(/\s+/g, '-')}`}
                            className="block px-3 py-2 text-stone-300 hover:text-amber-400 transition-colors duration-200 text-sm"
                            onClick={() => setIsMenuOpen(false)}
                          >
                            {service}
                          </a>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Other Mobile Links */}
                <a
                  href="#about"
                  className="block px-3 py-2 text-stone-200 hover:text-amber-400 transition-colors duration-200 font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  About
                </a>
                <a
                  href="#gallery"
                  className="block px-3 py-2 text-stone-200 hover:text-amber-400 transition-colors duration-200 font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Gallery
                </a>
                <a
                  href="#contact"
                  className="block px-3 py-2 text-stone-200 hover:text-amber-400 transition-colors duration-200 font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Contact Us
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
};

export default Navbar;