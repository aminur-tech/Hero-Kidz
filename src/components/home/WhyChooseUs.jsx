"use client";
import { FiTruck, FiShield, FiSmile, FiHeadphones } from "react-icons/fi";
import { motion } from "framer-motion";

const WhyChooseUs = () => {
  const brandGradient = "from-[#9b7bb6] via-[#ac75a8] to-[#bc709b]";

  const features = [
    { icon: FiTruck, title: "Fast Delivery", desc: "Quick and reliable shipping nationwide." },
    { icon: FiShield, title: "Secure Payment", desc: "100% safe and encrypted checkout." },
    { icon: FiSmile, title: "Quality Guarantee", desc: "Premium and child-safe products." },
    { icon: FiHeadphones, title: "24/7 Support", desc: "Friendly customer support anytime." },
  ];

  // 1. Container variants to manage the "1 by 1" stagger effect
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2, // This creates the 1-by-1 delay
      },
    },
  };

  // 2. Individual card variants
  const cardVariants = {
    hidden: { 
      opacity: 0, 
      y: 40,
      scale: 0.95 
    },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { 
        duration: 0.8, 
        ease: [0.16, 1, 0.3, 1] // Custom "out-expo" easing for a premium feel
      } 
    },
  };

  return (
    <section className="relative py-12 bg-white dark:bg-[#0a0a0c] transition-colors duration-500 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white tracking-tighter">
            Why <span className={`bg-gradient-to-r ${brandGradient} bg-clip-text text-transparent`}>Hero Kidz?</span>
          </h2>
        </motion.div>

        {/* 3. The Animated Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }} // amount: 0.2 means animation starts when 20% of the grid is visible
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {features.map(({ icon: Icon, title, desc }, idx) => (
            <motion.div 
              key={idx}
              variants={cardVariants}
              whileHover={{ y: -12, transition: { duration: 0.3 } }}
              className="group p-8 rounded-[3rem] bg-gray-50 dark:bg-white/[0.03] border border-gray-100 dark:border-white/5 hover:border-[#ac75a8]/40 transition-colors shadow-sm"
            >
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#ac75a8] to-[#9b7bb6] flex items-center justify-center text-white mb-6 mx-auto group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500 shadow-lg shadow-purple-500/20">
                <Icon size={28} />
              </div>

              <h3 className="text-lg font-black text-gray-900 dark:text-white mb-3 uppercase tracking-tight">
                {title}
              </h3>
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400 leading-relaxed">
                {desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs;