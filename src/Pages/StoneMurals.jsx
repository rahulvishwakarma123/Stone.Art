import React from 'react';
import { motion } from 'framer-motion';
import { Palette, ArrowRight, Quote } from 'lucide-react';

const StoneMurals = () => {
  return (
    <div id="stone-murals" className="min-h-screen py-20 bg-gradient-to-br from-gray-900 via-black to-gray-800 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-64 h-64 bg-purple-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-48 h-48 bg-pink-500 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content Section */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
              className="inline-flex items-center px-6 py-3 bg-purple-500/20 border border-purple-500/30 rounded-full mb-6"
            >
              <Palette className="w-5 h-5 text-purple-400 mr-2" />
              <span className="text-purple-400 font-semibold">STONE MURALS</span>
            </motion.div>

            <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Narratives in <span className="text-purple-500">Stone</span>
            </h2>

            <p className="text-xl text-gray-300 leading-relaxed">
              Narratives in stone, carved with finesse. Our murals bring walls alive with{" "}
              <span className="text-purple-400 font-semibold">stories</span>,{" "}
              <span className="text-purple-400 font-semibold">textures</span>, and{" "}
              <span className="text-purple-400 font-semibold">timeless beauty</span>.
            </p>

            {/* Poetic Line */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/20 rounded-2xl p-6 mt-8"
            >
              <div className="flex items-start space-x-3">
                <Quote className="w-6 h-6 text-purple-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-2xl text-white italic leading-relaxed">
                    "Where stone whispers tales of eternity."
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
              {[
                'Custom Story Designs',
                'Hand-carved Details',
                'Natural Stone Textures',
                'Timeless Artistic Appeal'
              ].map((feature, index) => (
                <motion.div
                  key={feature}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                  className="flex items-center space-x-2 text-gray-300"
                >
                  <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                  <span>{feature}</span>
                </motion.div>
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-2 text-purple-500 font-semibold text-lg mt-8"
            >
              <span>Explore Murals Gallery</span>
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </motion.div>

          {/* Image Section */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative rounded-2xl overflow-hidden group"
          >
            <img
              src="https://www.bing.com/th/id/OIP.D9CmrmfSYLr32-gWdU-m_wAAAA?w=204&h=211&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=3.1&rm=2"
              alt="Stone Murals Artwork"
              className="w-full h-[600px] object-cover rounded-2xl transform group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent rounded-2xl"></div>
            
            {/* Floating Badge */}
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              transition={{ delay: 0.5, type: "spring" }}
              className="absolute bottom-6 left-6 bg-purple-500 text-white px-6 py-3 rounded-full font-bold shadow-lg"
            >
              Artistic Excellence
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default StoneMurals;