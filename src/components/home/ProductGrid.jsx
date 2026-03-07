"use client";

import React, { useState } from "react";
import ProductCard from "../cards/ProductCard";
import { FiPlus, FiMinus } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";

const ProductGrid = ({ products, title = "Featured Toys" }) => {
  const [showAll, setShowAll] = useState(false);
  const brandGradient = "from-[#9b7bb6] via-[#ac75a8] to-[#bc709b]";
  const visibleProducts = showAll ? products : products.slice(0, 4);

  
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2, 
        delayChildren: 0.3,  
      },
    },
  };

  const titleVariants = {
    hidden: { opacity: 0, y: -20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };


  const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    show: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { 
        duration: 0.6, 
        ease: [0.215, 0.61, 0.355, 1] 
      } 
    },
  };

  return (
    <motion.div 
      className="space-y-12 py-10"
      variants={containerVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.1 }}
    >
     
      <motion.div variants={titleVariants} className="text-center">
         <h2 className="text-4xl font-black text-gray-900 dark:text-white tracking-tighter uppercase">
            Our <span className={`bg-gradient-to-r ${brandGradient} bg-clip-text text-transparent`}>Workshop</span>
         </h2>
         <div className="h-1 w-20 bg-[#ac75a8] mx-auto mt-2 rounded-full" />
      </motion.div>

     
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-10">
        <AnimatePresence mode="popLayout">
          {visibleProducts.map((product) => (
            <motion.div 
              key={product._id} 
              variants={cardVariants}
              layout
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

     
      {products.length > 4 && (
        <motion.div variants={titleVariants} className="flex justify-center pt-4">
          <button
            onClick={() => setShowAll(!showAll)}
            className="group relative flex items-center gap-3 px-10 py-4 rounded-2xl overflow-hidden bg-gray-50 dark:bg-white/[0.03] border border-gray-100 dark:border-white/10 transition-all hover:border-[#ac75a8]/50"
          >
            <div className={`absolute inset-0 bg-gradient-to-r ${brandGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
            <div className="relative z-10 flex items-center gap-2">
              <span className="text-[11px] font-black uppercase tracking-[0.3em] text-gray-600 dark:text-gray-300 group-hover:text-white transition-colors">
                {showAll ? "Show Less" : "View More"}
              </span>
              {showAll ? <FiMinus className="text-[#ac75a8] group-hover:text-white" /> : <FiPlus className="text-[#ac75a8] group-hover:text-white" />}
            </div>
          </button>
        </motion.div>
      )}
    </motion.div>
  );
};

export default ProductGrid;