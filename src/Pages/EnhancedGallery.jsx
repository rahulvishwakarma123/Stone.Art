// EnhancedGallery.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import { galleryImages } from "./galleryData";
import ImageModal from "../components/ImageModel";
import EnhancedGalleryItem from "../components/EnhancedGalleryItem";

const EnhancedGallery = () => {
  const [showAll, setShowAll] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);

  const initialImages = galleryImages.slice(0, 9);
  const displayedImages = showAll ? galleryImages : initialImages;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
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
            Explore our collection of 82 stunning stone craftsmanship projects
          </p>
        </motion.div>

        {/* Gallery Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 auto-rows-[300px]"
        >
          {displayedImages.map((image, index) => (
            <EnhancedGalleryItem
              key={image.id}
              image={image}
              index={index}
              onImageClick={setSelectedImage}
            />
          ))}
        </motion.div>

        {/* Load More Button */}
        {!showAll && (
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
              onClick={() => setShowAll(true)}
              className="border-2 border-orange-500 text-orange-500 hover:text-white px-12 py-4 rounded-full font-bold text-lg transition-all duration-300"
            >
              Show All Projects ({galleryImages.length})
            </motion.button>
          </motion.div>
        )}

        {/* Image Count */}
        {showAll && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center mt-8"
          >
            <p className="text-gray-400 text-lg">
              Showing all {galleryImages.length} projects
            </p>
          </motion.div>
        )}
      </div>

      {/* Image Modal */}
      <ImageModal
        image={selectedImage}
        isOpen={!!selectedImage}
        onClose={() => setSelectedImage(null)}
      />
    </div>
  );
};

export default EnhancedGallery;
