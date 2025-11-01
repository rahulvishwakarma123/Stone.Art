import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Grid, List } from 'lucide-react';

// Gallery Item Component
const GalleryItem = ({ image, index, onImageClick, layout = 'grid' }) => {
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
        scale: layout === 'grid' ? 1.02 : 1,
        y: layout === 'grid' ? -5 : 0,
        transition: { duration: 0.3 }
      }}
      transition={{ 
        duration: 0.3,
        type: "spring",
        stiffness: 100
      }}
      className={`relative overflow-hidden rounded-2xl cursor-pointer group ${
        layout === 'grid' 
          ? image.aspect === 'portrait' ? 'row-span-2' : 'row-span-1'
          : 'w-full'
      } ${layout === 'list' ? 'h-32' : ''}`}
      onClick={() => onImageClick(image)}
    >
      <div className={`relative ${layout === 'list' ? 'flex items-center space-x-4 h-full' : 'w-full h-full'}`}>
        <img
          src={image.src}
          alt={image.title}
          className={`${
            layout === 'list' 
              ? 'w-32 h-24 object-cover rounded-lg' 
              : 'w-full h-full object-cover transition-transform duration-700 group-hover:scale-110'
          }`}
          onLoad={() => setLoaded(true)}
        />
        
        {layout === 'grid' && (
          <>
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500">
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
          </>
        )}

        {layout === 'list' && (
          <div className="flex-1 p-4">
            <h3 className="text-white font-bold text-lg mb-2">
              {image.title}
            </h3>
            <div className="flex justify-between items-center">
              <span className="text-orange-400 font-semibold">
                {image.category}
              </span>
              <span className="text-gray-400 text-sm">
                Image {image.id}
              </span>
            </div>
          </div>
        )}

        {/* Loading Skeleton */}
        {!loaded && (
          <div className="absolute inset-0 bg-gray-700 animate-pulse rounded-2xl"></div>
        )}
      </div>
    </motion.div>
  );
};

// Full Gallery Modal Component
const FullGalleryModal = ({ images, isOpen, onClose }) => {
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'

  const modalVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
        type: "spring",
        damping: 25
      }
    },
    exit: {
      opacity: 0,
      scale: 0.8,
      transition: {
        duration: 0.3
      }
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/95 backdrop-blur-xl z-50 overflow-hidden"
        >
          {/* Header */}
          <div className="absolute top-0 left-0 right-0 bg-gradient-to-b from-black/80 to-transparent z-40 p-6">
            <div className="max-w-7xl mx-auto flex justify-between items-center">
              <div>
                <h2 className="text-3xl font-bold text-white">
                  Complete Gallery
                </h2>
                <p className="text-gray-400">
                  {images.length} stunning stone craftsmanship projects
                </p>
              </div>
              
              <div className="flex items-center space-x-4">
                {/* View Mode Toggle */}
                <div className="flex bg-gray-800 rounded-lg p-1">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 rounded-md transition-all duration-300 ${
                      viewMode === 'grid' 
                        ? 'bg-orange-500 text-white' 
                        : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    <Grid className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 rounded-md transition-all duration-300 ${
                      viewMode === 'list' 
                        ? 'bg-orange-500 text-white' 
                        : 'text-gray-400 hover:text-white'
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
                  className="bg-orange-500 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold hover:bg-orange-600 transition-colors duration-300"
                >
                  <X className="w-6 h-6" />
                </motion.button>
              </div>
            </div>
          </div>

          {/* Gallery Content */}
          <motion.div
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="h-full pt-24 pb-8 overflow-y-auto"
          >
            <div className="max-w-7xl mx-auto px-6">
              {viewMode === 'grid' ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 auto-rows-[250px]">
                  {images.map((image, index) => (
                    <GalleryItem
                      key={image.id}
                      image={image}
                      index={index}
                      onImageClick={() => {}}
                      layout="grid"
                    />
                  ))}
                </div>
              ) : (
                <div className="space-y-4">
                  {images.map((image, index) => (
                    <GalleryItem
                      key={image.id}
                      image={image}
                      index={index}
                      onImageClick={() => {}}
                      layout="list"
                    />
                  ))}
                </div>
              )}
            </div>
          </motion.div>

          {/* Footer Info */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
            <div className="max-w-7xl mx-auto text-center">
              <p className="text-gray-400 text-sm">
                Scroll to explore all {images.length} projects • Use view mode toggle to switch layouts
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// Image Modal Component (for single image view)
const ImageModal = ({ image, isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/90 backdrop-blur-lg z-[60] flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ type: "spring", damping: 25 }}
            className="relative max-w-6xl max-h-[90vh] w-full"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <motion.button
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              className="absolute -top-12 right-0 text-white text-2xl bg-orange-500 w-10 h-10 rounded-full flex items-center justify-center z-10"
              onClick={onClose}
            >
              ×
            </motion.button>

            {/* Image */}
            <div className="relative rounded-2xl overflow-hidden bg-gray-800">
              <img
                src={image.src}
                alt={image.title}
                className="w-full h-auto max-h-[80vh] object-contain"
              />
              
              {/* Image Info */}
              <div className="absolute bottom-0 left-0 right-0 bg-linear-to-t from-black/90 to-transparent p-6">
                <h3 className="text-white text-2xl font-bold mb-2">
                  {image.title}
                </h3>
                <div className="flex justify-between items-center">
                  <span className="text-orange-400 font-semibold">
                    {image.category}
                  </span>
                  <span className="text-gray-300 text-sm">
                    Image {image.id} of 82
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// Main Gallery Component
const Gallery = () => {
  const [showAllModal, setShowAllModal] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);

  // Generate all 82 images
  const galleryImages = useMemo(() => {
    const images = [];
    const categories = ["Flooring", "Wall Cladding", "Artwork", "Exterior", "Interior", "Sculpture"];
    const aspects = ["square", "portrait", "landscape"];
    
    for (let i = 1; i <= 82; i++) {
      const category = categories[Math.floor(Math.random() * categories.length)];
      const aspect = aspects[Math.floor(Math.random() * aspects.length)];
      
      images.push({
        id: i,
        src: `/assets/gallery/IMG-251031-WA${i.toString().padStart(4, '0')}.jpg`,
        title: `Stone Work ${i}`,
        category: category,
        aspect: aspect
      });
    }
    return images;
  }, []);

  const initialImages = galleryImages.slice(0, 9);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <div id="gallery" className="min-h-screen bg-linear-to-br from-gray-900 via-black to-gray-800 relative py-20">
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
            Explore our collection of 82 stunning stone craftsmanship projects
          </p>
        </motion.div>

        {/* Gallery Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[300px]"
        >
          {initialImages.map((image, index) => (
            <GalleryItem
              key={image.id}
              image={image}
              index={index}
              onImageClick={setSelectedImage}
              layout="grid"
            />
          ))}
        </motion.div>

        {/* Show All Button */}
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
              boxShadow: "0 10px 30px rgba(249, 115, 22, 0.3)"
            }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowAllModal(true)}
            className="border-2 border-orange-500 text-orange-500 hover:text-white px-12 py-4 rounded-full font-bold text-lg transition-all duration-300"
          >
            Show All Projects ({galleryImages.length})
          </motion.button>
        </motion.div>
      </div>

      {/* Full Gallery Modal */}
      <FullGalleryModal
        images={galleryImages}
        isOpen={showAllModal}
        onClose={() => setShowAllModal(false)}
      />

      {/* Single Image Modal */}
      <ImageModal
        image={selectedImage}
        isOpen={!!selectedImage}
        onClose={() => setSelectedImage(null)}
      />
    </div>
  );
};

export default Gallery;