"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { FiSend, FiMail } from "react-icons/fi";
import Swal from "sweetalert2";

const NewsletterSection = () => {
  const [email, setEmail] = useState("");
  const brandGradient = "from-[#9b7bb6] via-[#ac75a8] to-[#bc709b]";

  const handleSubmit = (e) => {
    e.preventDefault();
    
    Swal.fire({
      icon: "success",
      title: "Welcome to the Family!",
      text: "Check your inbox for your first Hero discount.",
      confirmButtonColor: "#ac75a8",
      background: document.documentElement.classList.contains('dark') ? '#1a1a1a' : '#fff',
      color: document.documentElement.classList.contains('dark') ? '#fff' : '#000',
    });
    
    setEmail("");
  };

  return (
    <section className="py-24 relative overflow-hidden bg-white dark:bg-[#0a0a0c] transition-colors duration-500">
      
      {/* Decorative Blur Orbs */}
      <div className={`absolute top-0 right-0 w-96 h-96 bg-gradient-to-br ${brandGradient} opacity-[0.05] blur-[120px] rounded-full`} />
      <div className={`absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-br ${brandGradient} opacity-[0.05] blur-[120px] rounded-full`} />

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative p-10 md:p-16 rounded-[3.5rem] bg-gray-50 dark:bg-white/[0.02] border border-gray-100 dark:border-white/10 shadow-2xl text-center"
        >
          {/* Animated Icon */}
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className={`inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-gradient-to-br ${brandGradient} text-white shadow-xl shadow-purple-500/20 mb-8`}
          >
            <FiSend size={32} className="rotate-12" />
          </motion.div>

          <div className="max-w-2xl mx-auto space-y-4 mb-10">
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white tracking-tighter uppercase">
              Join the <span className={`bg-gradient-to-r ${brandGradient} bg-clip-text text-transparent`}>Hero Family</span>
            </h2>
            <p className="text-sm font-bold text-gray-400 uppercase tracking-widest leading-relaxed">
              Get exclusive toy drops, parenting tips, and secret discounts directly in your inbox.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="max-w-md mx-auto relative group">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <FiMail className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#ac75a8] transition-colors" />
                <input
                  type="email"
                  required
                  placeholder="hero@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-12 pr-6 py-4 rounded-2xl bg-white dark:bg-white/5 border border-gray-100 dark:border-white/10 outline-none focus:border-[#ac75a8] transition-all dark:text-white"
                />
              </div>
              <button
                type="submit"
                className={`px-8 py-4 rounded-2xl bg-gradient-to-r ${brandGradient} text-white font-black uppercase tracking-[0.2em] text-xs shadow-xl shadow-purple-500/20 hover:shadow-purple-500/40 hover:-translate-y-1 transition-all active:scale-95`}
              >
                Join Now
              </button>
            </div>
            
            {/* Subtle Spam Notice */}
            <p className="mt-6 text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest">
              We respect your inbox. No spam, just hero stuff.
            </p>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default NewsletterSection;