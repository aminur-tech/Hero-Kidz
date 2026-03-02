"use client";
import Link from "next/link";
import React from "react";
import { BiSolidErrorAlt } from "react-icons/bi";
import { FiHome } from "react-icons/fi";

const Error404 = () => {
  // Matching your Hero Kidz brand gradient
  const brandGradient = "from-[#9b7bb6] via-[#ac75a8] to-[#bc709b]";

  return (
    <div className="flex flex-col min-h-screen justify-center items-center gap-6 px-4 bg-white dark:bg-[#0a0a0c] transition-colors duration-500">
      
      {/* Branded Icon with Glow */}
      <div className="relative">
        <div className={`absolute inset-0 bg-gradient-to-r ${brandGradient} blur-2xl opacity-20 dark:opacity-40 animate-pulse`} />
        <BiSolidErrorAlt size={100} className="relative text-[#ac75a8] drop-shadow-sm" />
      </div>

      <div className="text-center space-y-2">
        <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white tracking-tight">
          Page Not Found
        </h2>
        <p className="text-gray-500 dark:text-gray-400 font-medium max-w-xs mx-auto text-sm">
          Oops! The toy you are looking for seems to be missing from the shelf.
        </p>
      </div>

      {/* Hero Kidz Style Button */}
      <Link 
        href="/" 
        className={`flex items-center gap-2 px-8 py-3.5 rounded-2xl bg-gradient-to-r ${brandGradient} text-white font-black uppercase tracking-widest text-[11px] shadow-lg shadow-purple-500/20 hover:scale-105 active:scale-95 transition-all`}
      >
        <FiHome className="text-sm" /> Go to Home
      </Link>
    </div>
  );
};

export default Error404;