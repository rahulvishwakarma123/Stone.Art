import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 1,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  return (
    <div id="about" className="min-h-screen bg-linear-to-br from-gray-900 via-black to-gray-800 relative overflow-hidden py-20">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-linear-to-r from-transparent via-orange-500/10 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
        >
          {/* Image Section */}
          <motion.div variants={itemVariants} className="relative">
            <div className="relative rounded-2xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
                alt="Stone Craftsmanship"
                className="w-full h-[600px] object-cover rounded-2xl"
              />
              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent"></div>
              
              {/* Floating Badge */}
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                whileInView={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.5, type: "spring" }}
                className="absolute bottom-8 left-8 bg-orange-500 text-white px-6 py-3 rounded-full font-bold"
              >
                Since 1998
              </motion.div>
            </div>

            {/* Decorative Elements */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -top-4 -right-4 w-24 h-24 border-2 border-orange-500/30 rounded-full"
            ></motion.div>
          </motion.div>

          {/* Content Section */}
          <motion.div variants={itemVariants} className="space-y-8">
            {/* Section Title */}
            <div>
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: 60 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="w-16 h-1 bg-orange-500 mb-6 rounded-full"
              ></motion.div>
              <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
                About <span className="text-orange-500">Us</span>
              </h2>
            </div>

            {/* Main Content */}
            <motion.p
              variants={itemVariants}
              className="text-xl text-gray-300 leading-relaxed"
            >
              At <span className="text-orange-400 font-semibold">Stone N Art</span>, we go beyond stone craftsmanship—we translate imagination into timeless artistry. We merge architectural elegance with sculptural creativity, curating experiences that resonate with modern design while honoring tradition.
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="text-xl text-gray-300 leading-relaxed"
            >
              Our team specializes in bespoke creations, ensuring every project is an authentic reflection of individuality and grandeur.
            </motion.p>

            {/* Features List */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-12"
            >
              {[
                { icon: "⚡", title: "Modern Techniques", desc: "Latest technology" },
                { icon: "🎨", title: "Creative Design", desc: "Unique patterns" },
                { icon: "⭐", title: "Premium Quality", desc: "Finest materials" },
                { icon: "⏱️", title: "Timely Delivery", desc: "On-time completion" }
              ].map((feature, index) => (
                <motion.div
                  key={feature.title}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:border-orange-500/30 transition-all duration-300"
                >
                  <div className="text-2xl mb-3">{feature.icon}</div>
                  <h3 className="text-white font-bold text-lg mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-400">{feature.desc}</p>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA Button */}
            <motion.div variants={itemVariants} className="pt-8">
              <motion.button
                whileHover={{ 
                  scale: 1.05,
                  backgroundColor: "#f97316",
                  boxShadow: "0 10px 30px rgba(249, 115, 22, 0.3)"
                }}
                className="bg-linear-to-r from-orange-500 to-amber-500 text-white px-8 py-4 rounded-full font-bold text-lg"
              >
                Learn More About Us
              </motion.button>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;