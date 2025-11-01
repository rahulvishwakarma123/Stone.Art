import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Droplets, ArrowRight, Zap } from 'lucide-react';

const TechnologyInnovation = () => {
  return (
    <div id="technology" className="min-h-screen py-20 bg-gradient-to-br from-gray-900 via-black to-gray-800 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/3 right-1/3 w-48 h-48 bg-cyan-500 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            className="inline-flex items-center px-6 py-3 bg-blue-500/20 border border-blue-500/30 rounded-full mb-6"
          >
            <Zap className="w-5 h-5 text-blue-400 mr-2" />
            <span className="text-blue-400 font-semibold">ADVANCED TECHNOLOGY</span>
          </motion.div>
          
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Precision <span className="text-blue-500">Innovation</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Harnessing cutting-edge technology to redefine stone craftsmanship
          </p>
        </motion.div>

        <div id='cnc-precision' className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          {/* CNC Precision Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-blue-500/20 rounded-2xl flex items-center justify-center border border-blue-500/30">
                <Cpu className="w-8 h-8 text-blue-400" />
              </div>
              <h3 className="text-4xl font-bold text-white">CNC Precision</h3>
            </div>

            <p className="text-xl text-gray-300 leading-relaxed">
              <span className="text-blue-400 font-semibold">Precision is the poetry of design.</span> With advanced CNC router technology, we achieve unmatched accuracy and repeatability.
            </p>

            <p className="text-xl text-gray-300 leading-relaxed">
              Every curve, every cut, and every engraving is executed with perfection—ensuring{" "}
              <span className="text-blue-400 font-semibold">consistency</span>,{" "}
              <span className="text-blue-400 font-semibold">detail</span>, and{" "}
              <span className="text-blue-400 font-semibold">durability</span>.
            </p>

            <div className="grid grid-cols-2 gap-4 mt-6">
              {['Micro-level Accuracy', 'Complex Designs', 'Perfect Replication', 'Time Efficient'].map((feature, index) => (
                <motion.div
                  key={feature}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center space-x-2 text-gray-300"
                >
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span>{feature}</span>
                </motion.div>
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-2 text-blue-500 font-semibold text-lg mt-6"
            >
              <span>Explore CNC Technology</span>
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </motion.div>

          {/* CNC Precision Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative rounded-2xl overflow-hidden group"
          >
            <img
              src="https://plus.unsplash.com/premium_photo-1682146113054-16aeab326f3e?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8Y25jJTIwcHJlY2lzaW9ufGVufDB8MHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=600"
              alt="CNC Precision Technology"
              className="w-full h-[500px] object-cover rounded-2xl transform group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent rounded-2xl"></div>
            
            {/* Floating Badge */}
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              transition={{ delay: 0.5, type: "spring" }}
              className="absolute bottom-6 left-6 bg-blue-500 text-white px-6 py-3 rounded-full font-bold shadow-lg"
            >
              Digital Precision
            </motion.div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Waterjet Cutting Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative rounded-2xl overflow-hidden group lg:order-1"
          >
            <img
              src="https://th.bing.com/th/id/OIP.dSx2tfKzygl245YdLVcE7QHaE8?w=246&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
              alt="Waterjet Cutting Technology"
              className="w-full h-[500px] object-cover rounded-2xl transform group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent rounded-2xl"></div>
            
            {/* Floating Badge */}
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              transition={{ delay: 0.5, type: "spring" }}
              className="absolute bottom-6 left-6 bg-cyan-500 text-white px-6 py-3 rounded-full font-bold shadow-lg"
            >
              Water Power
            </motion.div>
          </motion.div>

          {/* Waterjet Cutting Content */}
          <motion.div id='waterjet-cutting'
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8 lg:order-2"
          >
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-cyan-500/20 rounded-2xl flex items-center justify-center border border-cyan-500/30">
                <Droplets className="w-8 h-8 text-cyan-400" />
              </div>
              <h3 className="text-4xl font-bold text-white">Waterjet Cutting</h3>
            </div>

            <p className="text-xl text-gray-300 leading-relaxed">
              Stone N Art is among the few in India to harness the immense power of{" "}
              <span className="text-cyan-400 font-semibold">waterjet cutting technology</span>.
            </p>

            <p className="text-xl text-gray-300 leading-relaxed">
              This advanced machine sculpts through the toughest natural stones with fine artistry, making possible what was once{" "}
              <span className="text-cyan-400 font-semibold">unimaginable</span>.
            </p>

            <p className="text-xl text-gray-300 leading-relaxed">
              With water, we carve the{" "}
              <span className="text-cyan-400 font-semibold">future of stone craftsmanship</span>.
            </p>

            <div className="grid grid-cols-2 gap-4 mt-6">
              {['Zero Heat Damage', 'Any Material', 'Intricate Designs', 'No Structural Stress'].map((feature, index) => (
                <motion.div
                  key={feature}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center space-x-2 text-gray-300"
                >
                  <div className="w-2 h-2 bg-cyan-500 rounded-full"></div>
                  <span>{feature}</span>
                </motion.div>
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-2 text-cyan-500 font-semibold text-lg mt-6"
            >
              <span>Discover Waterjet Magic</span>
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </motion.div>
        </div>

        {/* Technology Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 pt-12 border-t border-gray-800"
        >
          {[
            { number: "0.1mm", label: "Cutting Precision" },
            { number: "60K", label: "PSI Pressure" },
            { number: "99.9%", label: "Accuracy Rate" },
            { number: "24/7", label: "Operation" }
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="text-center"
            >
              <div className="text-3xl font-bold text-blue-500 mb-2">
                {stat.number}
              </div>
              <div className="text-gray-400 text-sm">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default TechnologyInnovation;