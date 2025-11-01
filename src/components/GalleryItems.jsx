// GalleryItem.jsx
import { useState } from "react";
import { motion } from 'framer-motion';

const GalleryItem = ({ image, index, onImageClick }) => {
  const [loaded, setLoaded] = useState(false);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ 
        opacity: loaded ? 1 : 0,
        scale: loaded ? 1 : 0.8
      }}
      whileHover={{ 
        scale: 1.02,
        y: -5,
        transition: { duration: 0.3 }
      }}
      transition={{ 
        duration: 0.6, 
        delay: index * 0.1,
        type: "spring",
        stiffness: 100
      }}
      className={`relative overflow-hidden rounded-2xl cursor-pointer group ${
        image.aspect === 'portrait' ? 'row-span-2' : 'row-span-1'
      }`}
      onClick={() => onImageClick(image)}
    >
      <div className="relative w-full h-full">
        <img
          src={image.src}
          alt={image.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          onLoad={() => setLoaded(true)}
        />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500">
          <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
            <h3 className="text-white font-bold text-lg mb-2 truncate">
              {image.title}
            </h3>
            <div className="flex justify-between items-center">
              <span className="text-orange-400 font-semibold text-sm">
                {image.category}
              </span>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="bg-orange-500 text-white px-4 py-2 rounded-full text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              >
                View
              </motion.button>
            </div>
          </div>
        </div>

        {/* Category Badge */}
        <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm transform translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
          {image.category}
        </div>

        {/* Loading Skeleton */}
        {!loaded && (
          <div className="absolute inset-0 bg-gray-700 animate-pulse rounded-2xl"></div>
        )}
      </div>
    </motion.div>
  );
};

export default GalleryItem;