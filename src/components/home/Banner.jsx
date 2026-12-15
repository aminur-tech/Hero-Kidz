"use client";

import Image from "next/image";
import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";

const Banner = () => {
  // Brand colors from your image
  const brandGradient = "from-[#9b7bb6] via-[#ac75a8] to-[#bc709b]";

  const fadeInRight = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.3 } }
  };

  const float = {
    animate: {
      y: [0, -20, 0],
      transition: { duration: 4, repeat: Infinity, ease: "easeInOut" }
    }
  };

  return (
    <section className="  relative overflow-hidden py-16 lg:py-24 transition-colors duration-500
      /* Mode-sensitive background gradient */
      bg-[radial-gradient(circle_at_top_left,_#fdfaff_0%,_#ffffff_100%)] 
      dark:bg-[radial-gradient(circle_at_top_left,_#1a161f_0%,_#0f172a_100%)]">
      
      {/* Animated Background Blobs - These "glow" in both modes */}
      <motion.div 
        animate={{ scale: [1, 1.2, 1], x: [0, 30, 0], y: [0, -20, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        className={`absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-gradient-to-br ${brandGradient} opacity-[0.15] dark:opacity-[0.1] blur-[100px] rounded-full`}
      />
      
      <motion.div 
        animate={{ scale: [1, 1.3, 1], x: [0, -40, 0], y: [0, 50, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        className={`absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-gradient-to-tr ${brandGradient} opacity-[0.1] dark:opacity-[0.05] blur-[100px] rounded-full`}
      />

      <div className="w-full md:w-11/12 mx-auto px-6 relative z-10">
        <div className="flex flex-col-reverse md:flex-row justify-between items-center gap-12">
          
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInRight}
            className="flex-1 space-y-8 text-center md:text-left"
          >
            <h2 className="text-5xl lg:text-7xl font-extrabold leading-[1.1] text-gray-900 dark:text-white">
              Give your child a <br />
              <span className={`bg-gradient-to-r ${brandGradient} bg-clip-text text-transparent`}>
                beautiful future
              </span>
            </h2>
            
            <motion.p 
              variants={fadeInUp}
              className="text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-lg mx-auto md:mx-0"
            >
              Discover high-quality toys designed to spark creativity. 
              Buy every toy with up to <span className="font-bold text-[#bc709b]">15% Discount</span>.
            </motion.p>

            <motion.div variants={fadeInUp} className="flex flex-wrap justify-center md:justify-start gap-4">
              <Link href={"/products"} className={`px-8 py-4 rounded-2xl text-white font-bold bg-gradient-to-r ${brandGradient} shadow-lg shadow-[#9b7bb6]/30 hover:shadow-[#9b7bb6]/50 hover:scale-105 transition-all duration-300 active:scale-95`}>
                Explore Products
              </Link>
              
              <Link href={"/products"} className="px-8 py-4 rounded-2xl font-bold border-2 border-gray-200 dark:border-gray-800 text-gray-900 dark:text-white hover:bg-white/50 dark:hover:bg-gray-800 backdrop-blur-sm transition-all duration-300">
                View Gallery
              </Link>
            </motion.div>
          </motion.div>

          {/* Image Section */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="flex-1 relative"
          >
            <motion.div variants={float} animate="animate">
              <Image
                alt="Beautiful future toys"
                src={"/assets/hero.png"}
                width={600}
                height={500}
                className="drop-shadow-[0_20px_50px_rgba(155,123,182,0.3)] object-contain"
                priority
              />
            </motion.div>
            
            {/* Mode-Sensitive Floating Badge */}
            <motion.div 
              animate={{ y: [0, 15, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-4 right-10 bg-white/80 dark:bg-gray-800/80 backdrop-blur-md p-4 rounded-2xl shadow-2xl border border-white/20 dark:border-gray-700 hidden lg:block"
            >
              <p className={`text-2xl font-black bg-gradient-to-r ${brandGradient} bg-clip-text text-transparent`}>
                15% OFF
              </p>
              <p className="text-[10px] text-gray-500 dark:text-gray-400 uppercase tracking-widest text-center">Limited Offer</p>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Banner;