import React from 'react';
import { motion } from 'framer-motion';
import { Target, Eye, ArrowRight } from 'lucide-react';

const VisionMission = () => {
  return (
    <div id="vision-mission" className="min-h-screen py-20 bg-gradient-to-br from-gray-900 via-black to-gray-800 relative overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Our <span className="text-orange-500">Philosophy</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Guiding principles that drive our passion for stone craftsmanship
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Vision Section */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-orange-500/20 rounded-2xl flex items-center justify-center border border-orange-500/30">
                <Eye className="w-8 h-8 text-orange-400" />
              </div>
              <h3 className="text-4xl font-bold text-white">Our Vision</h3>
            </div>

            <p className="text-xl text-gray-300 leading-relaxed">
              To redefine the art of natural stone, transforming spaces into masterpieces of{" "}
              <span className="text-orange-400 font-semibold">elegance</span>,{" "}
              <span className="text-orange-400 font-semibold">functionality</span>, and{" "}
              <span className="text-orange-400 font-semibold">cultural legacy</span>.
            </p>

            <motion.button
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-2 text-orange-500 font-semibold text-lg"
            >
              <span>Explore Our Vision</span>
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </motion.div>

          {/* Vision Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative rounded-2xl overflow-hidden"
          >
            <img
              src="https://images.unsplash.com/photo-1667112063057-56a70bb70072?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fHN0b25lJTIwQ3JhZnQlMjAlMjYlMjBIZXJpdGFnZXxlbnwwfDB8MHx8fDA%3D&auto=format&fit=crop&q=60&w=600"
              alt="Vision of Stone Art"
              className="w-full h-[400px] object-cover rounded-2xl"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-2xl"></div>
          </motion.div>

          {/* Mission Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative rounded-2xl overflow-hidden lg:order-2"
          >
            <img
              src="https://images.unsplash.com/photo-1675488367379-b2f761bfacef?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fHN0b25lJTIwbWlzc2lvbnxlbnwwfDB8MHx8fDA%3D&auto=format&fit=crop&q=60&w=600"
              alt="Mission of Stone Art"
              className="w-full h-[400px] object-cover rounded-2xl"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-2xl"></div>
          </motion.div>

          {/* Mission Section */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8 lg:order-1"
          >
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-amber-500/20 rounded-2xl flex items-center justify-center border border-amber-500/30">
                <Target className="w-8 h-8 text-amber-400" />
              </div>
              <h3 className="text-4xl font-bold text-white">Our Mission</h3>
            </div>

            <p className="text-xl text-gray-300 leading-relaxed mb-4">
              To deliver custom-designed stone works with architectural finesse, integrating{" "}
              <span className="text-amber-400 font-semibold">modern innovation</span> with{" "}
              <span className="text-amber-400 font-semibold">timeless traditions</span>.
            </p>

            <p className="text-xl text-gray-300 leading-relaxed">
              We aspire to be the trusted partner for architects, designers, and clients, offering creations that embody{" "}
              <span className="text-amber-400 font-semibold">sophistication</span> and{" "}
              <span className="text-amber-400 font-semibold">excellence</span>.
            </p>

            <motion.button
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-2 text-amber-500 font-semibold text-lg"
            >
              <span>Discover Our Mission</span>
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default VisionMission;