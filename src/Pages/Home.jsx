import React from 'react';
import { motion } from 'framer-motion';

const Home = () => {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 1,
        ease: "easeOut"
      }
    }
  };

  const textVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  const buttonVariants = {
    hidden: { scale: 0.9, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "backOut"
      }
    },
    hover: {
      scale: 1.05,
      backgroundColor: "#f97316",
      boxShadow: "0 10px 30px rgba(249, 115, 22, 0.3)",
      transition: {
        duration: 0.3
      }
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-900 via-black to-gray-800 relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2158&q=80"
          alt="Luxury Marble Background"
          className="w-full h-full object-cover opacity-20"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-linear-to-r from-black/80 via-black/60 to-transparent"></div>
      </div>

      {/* Content Section */}
      <div className="relative z-10 min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-3xl mr-0 py-16"
          >
            {/* Badge */}
            <motion.div
              variants={textVariants}
              className="inline-flex items-center px-4 py-2 bg-orange-500/20 border border-orange-500/30 rounded-full mb-8"
            >
              <div className="w-2 h-2 bg-orange-500 rounded-full mr-2"></div>
              <span className="text-orange-400 text-sm font-medium">PREMIUM STONE ART</span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              variants={textVariants}
              className="text-6xl md:text-8xl font-bold text-white mb-6 leading-none"
            >
              <span className="block">ELEGANT</span>
              <span className="block text-transparent bg-clip-text bg-linear-to-r from-orange-400 to-amber-300">
                STONE ART
              </span>
            </motion.h1>

            {/* Sub Heading */}
            <motion.h2
              variants={textVariants}
              className="text-2xl md:text-3xl text-gray-300 mb-8 font-light"
            >
              Crafting Timeless Beauty in Every Slab
            </motion.h2>

            {/* Description */}
            <motion.p
              variants={textVariants}
              className="text-lg text-gray-400 mb-12 leading-relaxed max-w-2xl"
            >
              Discover the perfect fusion of nature's artistry and human craftsmanship. 
              Our premium marble and stone collections transform spaces into breathtaking 
              masterpieces that stand the test of time.
            </motion.p>

            {/* Buttons Container */}
            <motion.div
              variants={textVariants}
              className="flex flex-col sm:flex-row gap-6 mb-16"
            >
              <motion.button
                variants={buttonVariants}
                whileHover="hover"
                className="bg-linear-to-r from-orange-500 to-amber-500 text-white px-12 py-4 rounded-full font-bold text-lg shadow-2xl"
              >
                EXPLORE COLLECTION
              </motion.button>
              
              <motion.button
                variants={buttonVariants}
                whileHover="hover"
                className="border-2 border-gray-600 text-white px-12 py-4 rounded-full font-bold text-lg hover:border-orange-500 hover:bg-orange-500/10 transition-all duration-300"
              >
                GET QUOTE
              </motion.button>
            </motion.div>

            {/* Stats */}
            <motion.div
              variants={textVariants}
              className="grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-gray-800 pt-12"
            >
              {[
                { number: "500+", label: "Projects" },
                { number: "25+", label: "Years Experience" },
                { number: "50+", label: "Stone Types" },
                { number: "100%", label: "Client Satisfaction" }
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.2 + index * 0.1 }}
                  className="text-center"
                >
                  <div className="text-3xl font-bold text-orange-500 mb-2">
                    {stat.number}
                  </div>
                  <div className="text-gray-400 text-sm">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Floating Elements */}
      <motion.div
        animate={{
          y: [0, -20, 0],
          rotate: [0, 5, 0]
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-1/4 left-10 w-4 h-4 bg-orange-500 rounded-full opacity-60"
      ></motion.div>
      
      <motion.div
        animate={{
          y: [0, 30, 0],
          rotate: [0, -5, 0]
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute bottom-1/3 right-20 w-6 h-6 border-2 border-orange-500 rounded-full opacity-40"
      ></motion.div>

     
    </div>
  );
};

export default Home;