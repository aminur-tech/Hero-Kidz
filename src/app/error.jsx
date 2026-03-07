"use client";
import Link from "next/link";
import React from "react";
import { BiSolidErrorAlt } from "react-icons/bi";
import { FiHome } from "react-icons/fi";

const ErrorPage = () => {
  const brandGradient = "from-[#9b7bb6] via-[#ac75a8] to-[#bc709b]";

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-white dark:bg-[#0a0a0c] transition-colors duration-500 px-6 text-center">
      
      {/* Icon with soft glow */}
      <div className="relative mb-8">
        <div className={`absolute inset-0 bg-gradient-to-r ${brandGradient} blur-3xl opacity-20 animate-pulse`} />
        <BiSolidErrorAlt size={120} className="relative z-10 text-[#ac75a8]" />
      </div>

      {/* Text Content */}
      <div className="space-y-3 mb-10">
        <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white tracking-tighter">
          Oops! <span className={`bg-gradient-to-r ${brandGradient} bg-clip-text text-transparent`}>Workshop</span> Error
        </h2>
        <p className="text-[11px] font-black uppercase tracking-[0.4em] text-gray-400">
          Something went wrong in the toy factory
        </p>
      </div>

      {/* Action Button */}
      <Link 
        href="/" 
        className={`group flex items-center gap-3 px-10 py-4 rounded-2xl bg-gradient-to-r ${brandGradient} text-white font-black uppercase tracking-[0.2em] text-xs shadow-xl shadow-purple-500/20 hover:shadow-purple-500/40 hover:-translate-y-1 transition-all active:scale-95`}
      >
        <FiHome className="text-lg group-hover:rotate-12 transition-transform" />
        Back to Safety
      </Link>

      {/* Subtle Support Text */}
      <p className="mt-12 text-[10px] font-bold text-gray-400 dark:text-gray-600 uppercase tracking-widest">
        If this persists, please contact our support heroes.
      </p>
    </div>
  );
};

export default ErrorPage;