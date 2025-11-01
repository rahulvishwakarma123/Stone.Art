// ImageModal.jsx
import { motion, AnimatePresence } from "framer-motion";

const ImageModal = ({ image, isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/90 backdrop-blur-lg z-50 flex items-center justify-center p-4"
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
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-6">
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

export default ImageModal;
