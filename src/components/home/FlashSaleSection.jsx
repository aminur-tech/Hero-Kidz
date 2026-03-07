"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiZap, FiShoppingBag } from "react-icons/fi";

const FlashSaleSection = () => {
  // Set initial time (e.g., 24 hours in seconds)
  const [timeLeft, setTimeLeft] = useState(86400);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (time) => {
    const h = Math.floor(time / 3600);
    const m = Math.floor((time % 3600) / 60);
    const s = time % 60;
    return { 
      h: h.toString().padStart(2, "0"), 
      m: m.toString().padStart(2, "0"), 
      s: s.toString().padStart(2, "0") 
    };
  };

  const { h, m, s } = formatTime(timeLeft);
  const brandGradient = "from-[#9b7bb6] via-[#ac75a8] to-[#bc709b]";

  return (
    <section className="relative py-24 overflow-hidden bg-white dark:bg-[#0a0a0c] transition-colors duration-500">
      
      {/* Background Glow Effect */}
      <div className={`absolute inset-0 bg-gradient-to-r ${brandGradient} opacity-[0.03] dark:opacity-[0.07]`} />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-[3.5rem] p-10 md:p-20 text-center border border-gray-100 dark:border-white/5 bg-white dark:bg-white/[0.02] shadow-2xl shadow-purple-500/5"
        >
          
          {/* Header */}
          <div className="flex flex-col items-center gap-4 mb-12">
            <div className={`flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r ${brandGradient} text-white`}>
              <FiZap className="animate-pulse" />
              <span className="text-[10px] font-black uppercase tracking-[0.3em]">Live Now</span>
            </div>
            
            <h2 className="text-5xl md:text-7xl font-black text-gray-900 dark:text-white tracking-tighter uppercase">
              Flash <span className={`bg-gradient-to-r ${brandGradient} bg-clip-text text-transparent`}>Sale</span>
            </h2>
            <p className="text-sm font-bold text-gray-400 uppercase tracking-widest max-w-md mx-auto">
              Limited workshop supplies! Grab your favorite educational toys before they vanish.
            </p>
          </div>

          {/* Styled Countdown Grid */}
          <div className="flex flex-wrap justify-center items-center gap-4 md:gap-8 mb-16">
            <TimeBlock value={h} label="Hours" />
            <span className="text-4xl font-black text-[#ac75a8] hidden md:block animate-pulse">:</span>
            <TimeBlock value={m} label="Minutes" />
            <span className="text-4xl font-black text-[#ac75a8] hidden md:block animate-pulse">:</span>
            <TimeBlock value={s} label="Seconds" />
          </div>

          {/* Action Button */}
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`group relative inline-flex items-center gap-3 px-12 py-5 rounded-2xl bg-gradient-to-r ${brandGradient} text-white font-black uppercase tracking-[0.2em] text-xs shadow-xl shadow-purple-500/30 overflow-hidden`}
          >
            <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity" />
            <FiShoppingBag className="text-lg" />
            Shop the Sale
          </motion.button>

        </motion.div>
      </div>
    </section>
  );
};

/* Internal Component for Time Blocks */
const TimeBlock = ({ value, label }) => (
  <div className="flex flex-col items-center">
    <div className="relative group">
      {/* Ambient background blur */}
      <div className="absolute inset-0 bg-[#ac75a8] opacity-10 blur-xl group-hover:opacity-20 transition-opacity" />
      
      <div className="relative w-20 h-24 md:w-28 md:h-32 flex items-center justify-center rounded-[2rem] bg-gray-50 dark:bg-white/[0.05] border border-gray-200 dark:border-white/10 shadow-inner">
        <span className="text-4xl md:text-5xl font-black bg-gradient-to-b from-gray-800 to-gray-500 dark:from-white dark:to-gray-500 bg-clip-text text-transparent tabular-nums">
          {value}
        </span>
      </div>
    </div>
    <span className="mt-4 text-[10px] font-black uppercase tracking-[0.2em] text-[#ac75a8]">
      {label}
    </span>
  </div>
);

export default FlashSaleSection;