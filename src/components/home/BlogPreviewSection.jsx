"use client";
import React from "react";
import { motion } from "framer-motion";
import { FiArrowRight, FiCalendar, FiClock } from "react-icons/fi";
import Link from "next/link";

const BlogPreviewSection = () => {
  const blogs = [
    { 
      title: "Benefits of STEM Toys", 
      desc: "Discover how science and math-based play can boost your child's cognitive growth and creativity.",
      date: "Oct 12, 2024",
      readTime: "5 min"
    },
    { 
      title: "Best Toys by Age", 
      desc: "A comprehensive guide to choosing developmentally appropriate toys for every milestone.",
      date: "Oct 10, 2024",
      readTime: "8 min"
    },
    { 
      title: "Outdoor Play Importance", 
      desc: "Why physical activity and nature-based play are essential for modern childhood development.",
      date: "Oct 08, 2024",
      readTime: "4 min"
    },
  ];

  const brandGradient = "from-[#9b7bb6] via-[#ac75a8] to-[#bc709b]";

  return (
    <section className="py-24 bg-white dark:bg-[#0a0a0c] transition-colors duration-500 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="max-w-xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-50 dark:bg-purple-900/10 border border-purple-100 dark:border-white/5 mb-4">
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#ac75a8]">Parenting Guide</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white tracking-tighter uppercase leading-none">
              Hero <span className={`bg-gradient-to-r ${brandGradient} bg-clip-text text-transparent`}>Insights</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Link href="/blog" className="text-[10px] font-black uppercase tracking-[0.2em] text-[#ac75a8] hover:underline underline-offset-8">
              View All Articles —
            </Link>
          </motion.div>
        </div>

        {/* Blog Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {blogs.map((blog, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group flex flex-col p-8 rounded-[2.5rem] bg-gray-50 dark:bg-white/[0.02] border border-gray-100 dark:border-white/5 hover:border-[#ac75a8]/30 transition-all duration-500"
            >
              {/* Meta Info */}
              <div className="flex items-center gap-4 mb-6 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                <span className="flex items-center gap-1.5"><FiCalendar className="text-[#ac75a8]" /> {blog.date}</span>
                <span className="flex items-center gap-1.5"><FiClock className="text-[#ac75a8]" /> {blog.readTime}</span>
              </div>

              {/* Title & Desc */}
              <h3 className="text-xl font-black text-gray-900 dark:text-white mb-4 leading-tight group-hover:text-[#ac75a8] transition-colors">
                {blog.title}
              </h3>
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-8 flex-grow leading-relaxed">
                {blog.desc}
              </p>

              {/* Read More Link */}
              <Link 
                href="#" 
                className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-[#ac75a8] group/btn"
              >
                Continue Reading 
                <FiArrowRight className="group-hover/btn:translate-x-2 transition-transform" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogPreviewSection;