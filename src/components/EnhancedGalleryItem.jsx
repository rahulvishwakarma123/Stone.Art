// EnhancedGalleryItem.jsx
import { useState } from "react";
import { motion } from 'framer-motion';

const EnhancedGalleryItem = ({ image, index, onImageClick }) => {
  const [loaded, setLoaded] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 50 }}
      animate={{ 
        opacity: isVisible ? 1 : 0,
        y: isVisible ? 0 : 50
      }}
      whileHover={{ 
        scale: 1.03,
        y: -8,
        transition: { 
          type: "spring", 
          stiffness: 300,
          damping: 25 
        }
      }}
      transition={{ 
        duration: 0.6, 
        delay: index * 0.05,
        type: "spring",
        stiffness: 100
      }}
      onViewportEnter={() => setIsVisible(true)}
      viewport={{ once: true, margin: "-50px" }}
      className={`relative overflow-hidden rounded-3xl cursor-pointer group ${
        image.aspect === 'portrait' ? 'md:row-span-2' : 
        image.aspect === 'landscape' ? 'md:col-span-2' : ''
      }`}
      onClick={() => onImageClick(image)}
    >
      <div className="relative w-full h-full min-h-[300px]">
        <motion.img
          src={image.src}
          alt={image.title}
          className="w-full h-full object-cover"
          initial={{ scale: 1.1 }}
          animate={{ scale: loaded ? 1 : 1.1 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          onLoad={() => setLoaded(true)}
        />
        
        {/* Advanced Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500">
          {/* Shine Effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12 transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
          
          <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-6 group-hover:translate-y-0 transition-transform duration-500">
            <motion.h3 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-white font-bold text-xl mb-3"
            >
              {image.title}
            </motion.h3>
            <div className="flex justify-between items-center">
              <span className="text-orange-400 font-semibold text-sm bg-black/50 px-3 py-1 rounded-full">
                {image.category}
              </span>
              <motion.button
                whileHover={{ 
                  scale: 1.1,
                  backgroundColor: "#f97316"
                }}
                whileTap={{ scale: 0.9 }}
                className="bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-semibold border border-white/30 opacity-0 group-hover:opacity-100 transition-all duration-500"
              >
                View Details
              </motion.button>
            </div>
          </div>
        </div>

        {/* Floating Category Badge */}
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 + 0.3 }}
          className="absolute top-4 right-4 bg-black/70 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm border border-white/20"
        >
          {image.category}
        </motion.div>

        {/* Image Number */}
        <motion.div 
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.1 + 0.4 }}
          className="absolute top-4 left-4 bg-black/70 backdrop-blur-sm text-white w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border border-white/20"
        >
          {image.id}
        </motion.div>

        {/* Loading Animation */}
        {!loaded && (
          <motion.div 
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-gradient-to-r from-gray-700 via-gray-600 to-gray-700 rounded-3xl overflow-hidden"
          >
            <motion.div
              animate={{
                x: [-100, 100],
              }}
              transition={{
                repeat: Infinity,
                duration: 1.5,
                ease: "easeInOut"
              }}
              className="w-1/2 h-full bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12"
            />
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default EnhancedGalleryItem;