import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, Quote, Gem, Award, Star } from 'lucide-react';

const DecorativeStoneArt = () => {
  return (
    <div id="decorative-stone-art" className="min-h-screen py-20 bg-gradient-to-br from-gray-900 via-black to-gray-800 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-64 h-64 bg-rose-500 rounded-full blur-3xl"></div>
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
              className="inline-flex items-center px-6 py-3 bg-rose-500/20 border border-rose-500/30 rounded-full mb-6"
            >
              <Sparkles className="w-5 h-5 text-rose-400 mr-2" />
              <span className="text-rose-400 font-semibold">DECORATIVE STONE ART</span>
            </motion.div>

            <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Artistic <span className="text-rose-500">Expressions</span>
            </h2>

            <p className="text-xl text-gray-300 leading-relaxed">
              From sculptures to statement pieces, our decorative stone art defines{" "}
              <span className="text-rose-400 font-semibold">individuality</span> and{" "}
              <span className="text-rose-400 font-semibold">grandeur</span>.
            </p>

            {/* Poetic Line */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-gradient-to-r from-rose-500/10 to-pink-500/10 border border-rose-500/20 rounded-2xl p-6 mt-8"
            >
              <div className="flex items-start space-x-3">
                <Quote className="w-6 h-6 text-rose-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-2xl text-white italic leading-relaxed">
                    "Sculpted dreams, eternalized in stone."
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
              {[
                'Custom Sculptures',
                'Hand-carved Details',
                'Unique Statement Pieces',
                'Personalized Designs',
                'Premium Materials',
                'Expert Craftsmanship'
              ].map((feature, index) => (
                <motion.div
                  key={feature}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                  className="flex items-center space-x-2 text-gray-300"
                >
                  <div className="w-2 h-2 bg-rose-500 rounded-full"></div>
                  <span>{feature}</span>
                </motion.div>
              ))}
            </div>

            {/* Art Types */}
            <div className="mt-8">
              <h4 className="text-white font-semibold text-lg mb-4">Art Forms We Create:</h4>
              <div className="flex flex-wrap gap-3">
                {['Abstract Sculptures', 'Figurative Art', 'Wall Reliefs', 'Garden Ornaments', 'Fountain Pieces', 'Custom Monuments'].map((artType, index) => (
                  <motion.span
                    key={artType}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.8 + index * 0.1 }}
                    className="px-4 py-2 bg-rose-500/20 border border-rose-500/30 rounded-full text-rose-400 text-sm"
                  >
                    {artType}
                  </motion.span>
                ))}
              </div>
            </div>

            <motion.button
              whileHover={{ 
                scale: 1.05,
                backgroundColor: "#f43f5e",
                boxShadow: "0 10px 30px rgba(244, 63, 94, 0.3)"
              }}
              className="bg-gradient-to-r from-rose-500 to-pink-500 text-white px-8 py-4 rounded-full font-bold text-lg mt-8 flex items-center space-x-2"
            >
              <span>Explore Art Gallery</span>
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
              src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
              alt="Decorative Stone Art Sculpture"
              className="w-full h-[600px] object-cover rounded-2xl transform group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent rounded-2xl"></div>
            
            {/* Floating Badges */}
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              transition={{ delay: 0.5, type: "spring" }}
              className="absolute bottom-6 left-6 bg-rose-500 text-white px-6 py-3 rounded-full font-bold shadow-lg"
            >
              Artistic Masterpiece
            </motion.div>

            <motion.div
              initial={{ scale: 0, rotate: -10 }}
              whileInView={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.7, type: "spring" }}
              className="absolute top-6 right-6 bg-pink-500 text-white px-4 py-2 rounded-lg font-semibold text-sm"
            >
              Handcrafted
            </motion.div>
          </motion.div>
        </div>

        {/* Artistry Highlights Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20 pt-12 border-t border-gray-800"
        >
          {[
            {
              icon: Gem,
              title: "Premium Materials",
              description: "Finest marble, granite, and natural stones selected for artistic excellence"
            },
            {
              icon: Award,
              title: "Award-Winning Artisans",
              description: "Skilled craftsmen with decades of experience in stone artistry"
            },
            {
              icon: Star,
              title: "Unique Creations",
              description: "Each piece is custom-designed to reflect your personality and style"
            }
          ].map((highlight, index) => (
            <motion.div
              key={highlight.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-6 text-center hover:border-rose-500/30 transition-all duration-300"
            >
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="w-16 h-16 bg-rose-500/20 rounded-2xl flex items-center justify-center border border-rose-500/30 mx-auto mb-4"
              >
                <highlight.icon className="w-8 h-8 text-rose-400" />
              </motion.div>
              <h4 className="text-white font-bold text-lg mb-3">{highlight.title}</h4>
              <p className="text-gray-400 text-sm leading-relaxed">
                {highlight.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-rose-500/10 to-pink-500/10 border border-rose-500/20 rounded-2xl p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">
              Ready to Commission Your Masterpiece?
            </h3>
            <p className="text-gray-300 mb-6">
              Let's collaborate to create a unique stone art piece that tells your story and becomes a family heirloom.
            </p>
            <motion.button
              whileHover={{ 
                scale: 1.05,
                backgroundColor: "#f43f5e",
                boxShadow: "0 10px 30px rgba(244, 63, 94, 0.4)"
              }}
              className="bg-gradient-to-r from-rose-500 to-pink-500 text-white px-8 py-4 rounded-full font-bold text-lg"
            >
              Start Your Art Project
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default DecorativeStoneArt;