import React from 'react';
import { motion } from 'framer-motion';
import { Square, ArrowRight, Quote } from 'lucide-react';

const FloorInlays = () => {
  return (
    <div id="floor-inlays" className="min-h-screen py-20 bg-gradient-to-br from-gray-900 via-black to-gray-800 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-64 h-64 bg-emerald-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-48 h-48 bg-teal-500 rounded-full blur-3xl"></div>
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
              className="inline-flex items-center px-6 py-3 bg-emerald-500/20 border border-emerald-500/30 rounded-full mb-6"
            >
              <Square className="w-5 h-5 text-emerald-400 mr-2" />
              <span className="text-emerald-400 font-semibold">FLOOR INLAYS</span>
            </motion.div>

            <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Geometric <span className="text-emerald-500">Perfection</span>
            </h2>

            <p className="text-xl text-gray-300 leading-relaxed">
              Geometric perfection meets natural stone artistry. Crafted for spaces where{" "}
              <span className="text-emerald-400 font-semibold">every step is an experience</span>.
            </p>

            {/* Poetic Line */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-gradient-to-r from-emerald-500/10 to-teal-500/10 border border-emerald-500/20 rounded-2xl p-6 mt-8"
            >
              <div className="flex items-start space-x-3">
                <Quote className="w-6 h-6 text-emerald-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-2xl text-white italic leading-relaxed">
                    "Walk upon artistry, tread upon legacy."
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
              {[
                'Precision Patterns',
                'Durable Materials',
                'Slip-resistant Finish',
                'Custom Designs'
              ].map((feature, index) => (
                <motion.div
                  key={feature}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                  className="flex items-center space-x-2 text-gray-300"
                >
                  <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                  <span>{feature}</span>
                </motion.div>
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-2 text-emerald-500 font-semibold text-lg mt-8"
            >
              <span>Discover Floor Designs</span>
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
              src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2053&q=80"
              alt="Floor Inlays Design"
              className="w-full h-[600px] object-cover rounded-2xl transform group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent rounded-2xl"></div>
            
            {/* Floating Badge */}
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              transition={{ delay: 0.5, type: "spring" }}
              className="absolute bottom-6 left-6 bg-emerald-500 text-white px-6 py-3 rounded-full font-bold shadow-lg"
            >
              Masterful Craftsmanship
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default FloorInlays;