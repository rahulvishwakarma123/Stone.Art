import React from 'react';
import { motion } from 'framer-motion';
import { Layers, ArrowRight, Quote } from 'lucide-react';

const StoneCladding = () => {
  return (
    <div id="stone-cladding" className="min-h-screen py-20 bg-gradient-to-br from-gray-900 via-black to-gray-800 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-64 h-64 bg-amber-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-48 h-48 bg-orange-500 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content Section - Now comes first on all screens */}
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
              className="inline-flex items-center px-6 py-3 bg-amber-500/20 border border-amber-500/30 rounded-full mb-6"
            >
              <Layers className="w-5 h-5 text-amber-400 mr-2" />
              <span className="text-amber-400 font-semibold">STONE CLADDING</span>
            </motion.div>

            <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Elevating <span className="text-amber-500">Walls</span>
            </h2>

            <p className="text-xl text-gray-300 leading-relaxed">
              Elevating walls into architectural statements. A blend of{" "}
              <span className="text-amber-400 font-semibold">strength</span>,{" "}
              <span className="text-amber-400 font-semibold">texture</span>, and{" "}
              <span className="text-amber-400 font-semibold">luxury</span>.
            </p>

            {/* Poetic Line */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-gradient-to-r from-amber-500/10 to-orange-500/10 border border-amber-500/20 rounded-2xl p-6 mt-8"
            >
              <div className="flex items-start space-x-3">
                <Quote className="w-6 h-6 text-amber-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-2xl text-white italic leading-relaxed">
                    "Walls that wear elegance as their skin."
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
              {[
                'Weather Resistant',
                'Thermal Insulation',
                'Low Maintenance',
                'Enhanced Property Value',
                'Fire Resistant',
                'Eco Friendly'
              ].map((feature, index) => (
                <motion.div
                  key={feature}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                  className="flex items-center space-x-2 text-gray-300"
                >
                  <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
                  <span>{feature}</span>
                </motion.div>
              ))}
            </div>

            {/* Applications */}
            <div className="mt-8">
              <h4 className="text-white font-semibold text-lg mb-4">Perfect For:</h4>
              <div className="flex flex-wrap gap-3">
                {['Exterior Walls', 'Interior Feature Walls', 'Building Facades', 'Fireplaces', 'Pillars & Columns'].map((application, index) => (
                  <motion.span
                    key={application}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.8 + index * 0.1 }}
                    className="px-4 py-2 bg-amber-500/20 border border-amber-500/30 rounded-full text-amber-400 text-sm"
                  >
                    {application}
                  </motion.span>
                ))}
              </div>
            </div>

            <motion.button
              whileHover={{ 
                scale: 1.05,
                backgroundColor: "#f59e0b",
                boxShadow: "0 10px 30px rgba(245, 158, 11, 0.3)"
              }}
              className="bg-gradient-to-r from-amber-500 to-orange-500 text-white px-8 py-4 rounded-full font-bold text-lg mt-8 flex items-center space-x-2"
            >
              <span>View Cladding Projects</span>
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </motion.div>

          {/* Image Section - Now comes second on all screens */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative rounded-2xl overflow-hidden group"
          >
            <img
              src="https://th.bing.com/th/id/OIP.IxHcC166JRa_liBuwCWGRgAAAA?w=189&h=189&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
              alt="Stone Cladding Installation"
              className="w-full h-[600px] object-cover rounded-2xl transform group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent rounded-2xl"></div>
            
            {/* Floating Badges */}
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              transition={{ delay: 0.5, type: "spring" }}
              className="absolute bottom-6 left-6 bg-amber-500 text-white px-6 py-3 rounded-full font-bold shadow-lg"
            >
              Architectural Elegance
            </motion.div>

            <motion.div
              initial={{ scale: 0, rotate: -10 }}
              whileInView={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.7, type: "spring" }}
              className="absolute top-6 right-6 bg-orange-500 text-white px-4 py-2 rounded-lg font-semibold text-sm"
            >
              Premium Finish
            </motion.div>
          </motion.div>
        </div>

        {/* Additional Info Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20 pt-12 border-t border-gray-800"
        >
          {[
            {
              title: "Natural Stone Varieties",
              items: ["Granite", "Slate", "Limestone", "Sandstone"]
            },
            {
              title: "Installation Expertise",
              items: ["25+ Years Experience", "Professional Team", "Quality Assurance"]
            },
            {
              title: "Project Timeline",
              items: ["Quick Installation", "Minimal Disruption", "On-time Completion"]
            }
          ].map((section, index) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              className="text-center"
            >
              <h4 className="text-white font-bold text-lg mb-4">{section.title}</h4>
              <div className="space-y-2">
                {section.items.map((item, itemIndex) => (
                  <motion.p
                    key={item}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: index * 0.2 + itemIndex * 0.1 }}
                    className="text-gray-400 text-sm"
                  >
                    {item}
                  </motion.p>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default StoneCladding;