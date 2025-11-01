import React from 'react';
import { motion } from 'framer-motion';
import { History, Crown, Castle, Gem, Shield, Award } from 'lucide-react';

const CraftHeritage = () => {
  const historicalEras = [
    {
      icon: Crown,
      period: "Emperor Ashoka Era",
      year: "268-232 BCE",
      description: "Stone pillars and edicts that spread Buddhist teachings across the subcontinent",
      highlight: "Foundation of Stone Artistry"
    },
    {
      icon: Castle,
      period: "Mughal Grandeur",
      year: "1526-1857 CE",
      description: "Exquisite marble inlays and intricate stone carvings in monumental architecture",
      highlight: "Architectural Excellence"
    },
    {
      icon: Gem,
      period: "British Raj",
      year: "1858-1947 CE",
      description: "Stately colonial architecture with refined stonework and classical elements",
      highlight: "Colonial Elegance"
    }
  ];

  const heritageValues = [
    {
      icon: Shield,
      title: "Royal Legacy",
      description: "Continuing the tradition of stone as a symbol of sovereignty and prestige"
    },
    {
      icon: Award,
      title: "Timeless Craft",
      description: "Preserving ancient techniques while embracing modern innovation"
    },
    {
      icon: History,
      title: "Cultural Heritage",
      description: "Honoring the rich historical significance of stone in Indian civilization"
    }
  ];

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

  const cardVariants = {
    hidden: { scale: 0.9, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "backOut"
      }
    },
    hover: {
      y: -10,
      scale: 1.02,
      transition: {
        duration: 0.3,
        ease: "easeInOut"
      }
    }
  };

  return (
    <div id="heritage" className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 relative overflow-hidden py-20">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-orange-500/10 to-transparent"></div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-orange-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-10 w-48 h-48 bg-amber-500/5 rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Header Section */}
          <motion.div variants={itemVariants} className="text-center mb-20">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: 80 }}
              transition={{ duration: 0.8 }}
              className="w-20 h-1 bg-orange-500 mx-auto mb-8 rounded-full"
            ></motion.div>
            
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Craft & <span className="text-orange-500">Heritage</span>
            </h2>
            
            <motion.p
              variants={itemVariants}
              className="text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed"
            >
              Stone has been the eternal canvas of civilization—etched in time since the era of Emperor Ashoka, 
              adorned in Mughal grandeur, and echoed through the stately elegance of the British Raj.
            </motion.p>
          </motion.div>

          {/* Main Heritage Statement */}
          <motion.div
            variants={itemVariants}
            className="bg-gradient-to-r from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-8 md:p-12 mb-16 relative overflow-hidden"
          >
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500 rounded-full -translate-y-32 translate-x-32"></div>
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-amber-500 rounded-full translate-y-24 -translate-x-24"></div>
            </div>
            
            <div className="relative z-10">
              <motion.p
                variants={itemVariants}
                className="text-3xl md:text-4xl text-white text-center leading-relaxed font-light italic"
              >
                "Throughout history, stone has symbolized{" "}
                <span className="text-orange-400 font-semibold not-italic">royalty</span>,{" "}
                <span className="text-orange-400 font-semibold not-italic">permanence</span>, and{" "}
                <span className="text-orange-400 font-semibold not-italic">pride</span>."
              </motion.p>
            </div>
          </motion.div>

          {/* Historical Timeline */}
          <motion.div variants={itemVariants} className="mb-20">
            <h3 className="text-3xl font-bold text-white text-center mb-12">
              Legacy Through <span className="text-orange-500">Ages</span>
            </h3>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {historicalEras.map((era, index) => (
                <motion.div
                  key={era.period}
                  variants={cardVariants}
                  whileHover="hover"
                  className="bg-gray-800/30 backdrop-blur-sm border border-gray-700 rounded-2xl p-8 relative overflow-hidden group"
                >
                  {/* Hover Effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  {/* Era Icon */}
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="w-16 h-16 bg-orange-500/20 rounded-2xl flex items-center justify-center mb-6 border border-orange-500/30"
                  >
                    <era.icon className="w-8 h-8 text-orange-400" />
                  </motion.div>

                  {/* Era Details */}
                  <h4 className="text-2xl font-bold text-white mb-2">
                    {era.period}
                  </h4>
                  <div className="text-orange-400 font-semibold mb-4">
                    {era.year}
                  </div>
                  <p className="text-gray-300 mb-4 leading-relaxed">
                    {era.description}
                  </p>
                  <div className="inline-block bg-orange-500/20 text-orange-400 px-4 py-2 rounded-full text-sm font-semibold border border-orange-500/30">
                    {era.highlight}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Our Heritage Continuation */}
          <motion.div variants={itemVariants} className="mb-16">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Content */}
              <motion.div
                variants={itemVariants}
                className="space-y-6"
              >
                <h3 className="text-4xl font-bold text-white">
                  Continuing the <span className="text-orange-500">Legacy</span>
                </h3>
                
                <p className="text-xl text-gray-300 leading-relaxed">
                  At <span className="text-orange-400 font-semibold">Stone N Art</span>, we carry this heritage forward—infusing every creation with the wisdom of ancient craftsmen and the vision of modern artisans.
                </p>

                <p className="text-xl text-gray-300 leading-relaxed">
                  Our work embodies the same permanence and pride that stone has represented for millennia, now reimagined for contemporary spaces while honoring traditional excellence.
                </p>

                {/* Heritage Values */}
                <div className="grid grid-cols-1 gap-6 mt-8">
                  {heritageValues.map((value, index) => (
                    <motion.div
                      key={value.title}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.2 }}
                      className="flex items-start space-x-4 p-4 rounded-xl bg-gray-800/30 border border-gray-700"
                    >
                      <div className="w-12 h-12 bg-orange-500/20 rounded-lg flex items-center justify-center flex-shrink-0 border border-orange-500/30">
                        <value.icon className="w-6 h-6 text-orange-400" />
                      </div>
                      <div>
                        <h4 className="text-white font-bold text-lg mb-2">
                          {value.title}
                        </h4>
                        <p className="text-gray-300">
                          {value.description}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Image */}
              <motion.div
                variants={itemVariants}
                className="relative"
              >
                <div className="relative rounded-2xl overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1755279692997-9c877af80040?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8c3RvbmUlMjBDcmFmdCUyMCUyNiUyMEhlcml0YWdlfGVufDB8MHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=600"
                    alt="Ancient Stone Craftsmanship"
                    className="w-full h-[600px] object-cover rounded-2xl"
                  />
                  {/* Overlay Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                  
                  {/* Floating Badge */}
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    whileInView={{ scale: 1, rotate: 0 }}
                    transition={{ delay: 0.5, type: "spring" }}
                    className="absolute bottom-8 left-8 bg-orange-500 text-white px-6 py-3 rounded-full font-bold shadow-lg"
                  >
                    Heritage Since 1998
                  </motion.div>
                </div>

                {/* Decorative Element */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="absolute -top-4 -right-4 w-20 h-20 border-2 border-orange-500/30 rounded-full"
                ></motion.div>
              </motion.div>
            </div>
          </motion.div>

        
        </motion.div>
      </div>
    </div>
  );
};

export default CraftHeritage;