"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

const NavLink = ({ href, children, className }) => {
  const pathname = usePathname();
  // Check if current path matches the href (exact match for Home, startsWith for others)
  const isActive = href === "/" ? pathname === "/" : pathname.startsWith(href);

  // Gradient from your image
  const brandGradient = "from-[#9b7bb6] via-[#ac75a8] to-[#bc709b]";

  return (
    <Link
      href={href}
      className={`relative px-3 py-2 text-sm font-semibold transition-all duration-300 
        ${isActive 
          ? `bg-gradient-to-r ${brandGradient} bg-clip-text text-transparent` 
          : "text-gray-600 dark:text-gray-300 hover:text-[#ac75a8]"
        } ${className}`}
    >
      {children}
      {/* This invisible data attribute helps the parent span know if it's active */}
      <span data-active={isActive} className="hidden active-checker"></span>
    </Link>
  );
};

export default NavLink;