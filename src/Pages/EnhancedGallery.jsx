// EnhancedGallery.jsx
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { galleryImages } from "./galleryData";
import ImageModal from "../components/ImageModel";
import EnhancedGalleryItem from "../components/EnhancedGalleryItem";
import { X, Grid, List } from "lucide-react";

// Floating Modal Component
const FloatingGalleryModal = ({ images, isOpen, onClose, onImageClick }) => {
  const [viewMode, setViewMode] = useState('grid');

  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const modalVariants = {
    hidden: { 
      opacity: 0, 
      y: -100,
      scale: 0.8
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        type: "spring",
        damping: 25,
        stiffness: 100
      }
    },
    exit: {
      opacity: 0,
      y: -100,
      scale: 0.8,
      transition: {
        duration: 0.4
      }
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-md z-50"
            onClick={onClose}
          />
          
          {/* Floating Modal */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              variants={modalVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="relative bg-gradient-to-br from-gray-900 to-gray-800 border border-gray-700 rounded-2xl shadow-2xl w-full max-w-7xl h-[90vh] overflow-hidden flex flex-col"
              style={{ 
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.9)',
                border: '1px solid rgba(249, 115, 22, 0.2)'
              }}
            >
              {/* Header */}
              <div className="bg-gradient-to-r from-gray-800 to-gray-900 border-b border-gray-700 p-6 flex justify-between items-center flex-shrink-0">
                <div>
                  <h2 className="text-3xl font-bold text-white">
                    Complete Gallery
                  </h2>
                  <p className="text-gray-400 text-lg mt-1">
                    Browse through all {images.length} stone craftsmanship projects
                  </p>
                </div>
                
                <div className="flex items-center space-x-4">
                  {/* View Mode Toggle */}
                  <div className="flex bg-gray-800 rounded-xl p-1 border border-gray-700">
                    <button
                      onClick={() => setViewMode('grid')}
                      className={`p-3 rounded-lg transition-all duration-300 ${
                        viewMode === 'grid' 
                          ? 'bg-orange-500 text-white shadow-lg' 
                          : 'text-gray-400 hover:text-white hover:bg-gray-700'
                      }`}
                    >
                      <Grid className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => setViewMode('list')}
                      className={`p-3 rounded-lg transition-all duration-300 ${
                        viewMode === 'list' 
                          ? 'bg-orange-500 text-white shadow-lg' 
                          : 'text-gray-400 hover:text-white hover:bg-gray-700'
                      }`}
                    >
                      <List className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Close Button */}
                  <motion.button
                    whileHover={{ scale: 1.1, rotate: 90 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={onClose}
                    className="bg-orange-500 hover:bg-orange-600 text-white w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 shadow-lg border border-orange-600"
                  >
                    <X className="w-6 h-6" />
                  </motion.button>
                </div>
              </div>

              {/* Gallery Content - Scrollable Area */}
              <div className="flex-1 overflow-hidden">
                <div className="h-full overflow-y-auto custom-scrollbar p-6">
                  {viewMode === 'grid' ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 auto-rows-[250px]">
                      {images.map((image, index) => (
                        <motion.div
                          key={image.id}
                          layout
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: index * 0.05, duration: 0.3 }}
                          className="relative overflow-hidden rounded-2xl cursor-pointer group"
                          onClick={() => onImageClick(image)}
                        >
                          <div className="relative w-full h-full">
                            <img
                              src={image.src}
                              alt={image.title}
                              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            
                            {/* Gradient Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500">
                              <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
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
                                    className="bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                                  >
                                    View
                                  </motion.button>
                                </div>
                              </div>
                            </div>

                            {/* Category Badge */}
                            <div className="absolute top-3 right-3 bg-black/70 backdrop-blur-sm text-white px-2 py-1 rounded-full text-xs transform translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                              {image.category}
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  ) : (
                    <div className="space-y-4 max-w-6xl mx-auto">
                      {images.map((image, index) => (
                        <motion.div
                          key={image.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.05 }}
                          className="flex items-center space-x-4 p-4 rounded-xl bg-gray-800/50 hover:bg-gray-700/50 border border-gray-700 transition-all duration-300 cursor-pointer group"
                          onClick={() => onImageClick(image)}
                        >
                          <img
                            src={image.src}
                            alt={image.title}
                            className="w-20 h-16 object-cover rounded-lg group-hover:scale-105 transition-transform duration-300"
                          />
                          <div className="flex-1 min-w-0">
                            <h3 className="text-white font-semibold text-lg group-hover:text-orange-400 transition-colors duration-300">
                              {image.title}
                            </h3>
                            <p className="text-orange-400 text-sm">
                              {image.category}
                            </p>
                          </div>
                          <span className="text-gray-400 text-sm bg-gray-700 px-3 py-1 rounded-full">
                            #{image.id}
                          </span>
                        </motion.div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Footer */}
              <div className="bg-gradient-to-r from-gray-800 to-gray-900 border-t border-gray-700 p-4 flex-shrink-0">
                <div className="text-center">
                  <p className="text-gray-400 text-sm">
                    Click on any image to view it in full size • Scroll to explore
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
};

const EnhancedGallery = () => {
  const [showFloatingModal, setShowFloatingModal] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);

  const initialImages = galleryImages.slice(0, 10);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  // Handle image click from floating modal
  const handleImageClick = (image) => {
    setSelectedImage(image);
  };

  return (
    <div
      id="gallery"
      className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 relative py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 60 }}
            transition={{ duration: 0.8 }}
            className="w-16 h-1 bg-orange-500 mx-auto mb-6 rounded-full"
          ></motion.div>
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Our <span className="text-orange-500">Gallery</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Explore our collection of {galleryImages.length} stunning stone craftsmanship projects
          </p>
        </motion.div>

        {/* Gallery Grid - Always show only 10 images */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 auto-rows-[300px]"
        >
          {initialImages.map((image, index) => (
            <EnhancedGalleryItem
              key={image.id}
              image={image}
              index={index}
              onImageClick={setSelectedImage}
            />
          ))}
        </motion.div>

        {/* Show More Button - Opens Floating Modal */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <motion.button
            whileHover={{
              scale: 1.05,
              backgroundColor: "#f97316",
              boxShadow: "0 10px 30px rgba(249, 115, 22, 0.3)",
            }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowFloatingModal(true)}
            className="bg-gradient-to-r from-orange-500 to-amber-500 text-white px-12 py-4 rounded-full font-bold text-lg transition-all duration-300 border border-orange-400 shadow-lg"
          >
            Show All Projects ({galleryImages.length})
          </motion.button>
        </motion.div>

        {/* Info Text */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-8"
        >
          <p className="text-gray-400 text-lg">
            Showing {initialImages.length} of {galleryImages.length} projects
          </p>
        </motion.div>
      </div>

      {/* Floating Modal */}
      <FloatingGalleryModal
        images={galleryImages}
        isOpen={showFloatingModal}
        onClose={() => setShowFloatingModal(false)}
        onImageClick={handleImageClick}
      />

      {/* Image Modal for single image view */}
      <ImageModal
        image={selectedImage}
        isOpen={!!selectedImage}
        onClose={() => setSelectedImage(null)}
      />

      
    </div>
  );
};

export default EnhancedGallery;