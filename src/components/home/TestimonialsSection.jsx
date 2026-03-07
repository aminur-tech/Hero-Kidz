"use client";
import React from "react";
import { motion } from "framer-motion";
import { FaStar, FaQuoteLeft } from "react-icons/fa";

const TestimonialsSection = () => {
  const reviews = [
    { 
        name: "Sarah Khan", 
        role: "Parent of 2", 
        text: "My kids love these toys! Amazing quality and fast delivery. It's rare to find such durable educational tools.",
        stars: 5 
    },
    { 
        name: "David Smith", 
        role: "Primary Teacher", 
        text: "Great service and safe products. Highly recommended for early childhood development and classroom play!", 
        stars: 5
    },
    { 
        name: "Nadia Rahman", 
        role: "Home Educator", 
        text: "Educational toys that actually help children learn. The colors are vibrant and the materials are very safe.",
        stars: 4
    },
  ];

  const brandGradient = "from-[#9b7bb6] via-[#ac75a8] to-[#bc709b]";

  return (
    <section className="py-24 bg-white dark:bg-[#0a0a0c] transition-colors duration-500 overflow-hidden relative">
      
      {/* Decorative background orbs */}
      <div className="absolute top-0 left-1/4 w-64 h-64 bg-[#ac75a8] opacity-[0.03] blur-[100px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-50 dark:bg-pink-900/10 border border-pink-100 dark:border-white/5 mb-4">
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#ac75a8]">Social Proof</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white tracking-tighter">
            Voices of <span className={`bg-gradient-to-r ${brandGradient} bg-clip-text text-transparent`}>Happy Parents</span>
          </h2>
        </motion.div>

        {/* Testimonial Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              whileHover={{ y: -10 }}
              className="relative p-8 rounded-[2.5rem] bg-gray-50 dark:bg-white/[0.02] border border-gray-100 dark:border-white/5 shadow-sm hover:shadow-xl transition-all duration-500 group"
            >
              {/* Quote Icon Decor */}
              <FaQuoteLeft className="absolute top-8 right-8 text-gray-200 dark:text-white/5 text-4xl group-hover:text-[#ac75a8]/20 transition-colors" />

              {/* Star Rating */}
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <FaStar 
                    key={i} 
                    className={`text-sm ${i < review.stars ? 'text-yellow-400' : 'text-gray-200 dark:text-gray-700'}`} 
                  />
                ))}
              </div>

              {/* Text */}
              <p className="text-gray-600 dark:text-gray-400 mb-8 italic leading-relaxed relative z-10">
                “{review.text}”
              </p>

              {/* Author Info */}
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${brandGradient} flex items-center justify-center text-white font-black text-xl shadow-lg shadow-purple-500/20`}>
                  {review.name.charAt(0)}
                </div>
                <div className="text-left">
                  <h4 className="font-black text-gray-900 dark:text-white uppercase tracking-tight text-sm">
                    {review.name}
                  </h4>
                  <p className="text-[10px] font-bold text-[#ac75a8] uppercase tracking-widest italic">
                    {review.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;