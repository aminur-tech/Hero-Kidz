import Image from "next/image";
import Link from "next/link";
import React from "react";

const Logo = () => {
  // Using the exact gradient from your uploaded image
  const brandGradient = "from-[#9b7bb6] via-[#ac75a8] to-[#bc709b]";

  return (
    <Link href={"/"} className="flex items-center justify-center md:justify-start gap-2 group">
      <div className="relative">
        {/* Glow effect that appears on hover */}
        <div className={`absolute -inset-1 bg-gradient-to-r ${brandGradient} rounded-full blur opacity-0 group-hover:opacity-40 transition duration-500`}></div>
        
        <Image
          alt="logo-hero-kidz"
          src={"/assets/logo.png"}
          width={45}
          height={45}
          className="relative transition-transform duration-300 group-hover:scale-110"
        />
      </div>

      <h2 className="text-2xl font-extrabold tracking-tight text-gray-900 dark:text-white transition-colors duration-300">
        Hero 
        <span className={`bg-gradient-to-r ${brandGradient} bg-clip-text text-transparent ml-1`}>
          Kidz
        </span>
      </h2>
    </Link>
  );
};

export default Logo;