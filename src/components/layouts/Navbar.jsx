"use client";
import React, { useState, useEffect } from "react";
import Logo from "./Logo";
import Link from "next/link";
import { FiShoppingCart, FiMenu, FiX, FiSun, FiMoon } from "react-icons/fi";
import AuthButtons from "../buttons/AuthButtons";
import { usePathname } from "next/navigation";
import NavLink from "../buttons/NavLink";

const Navbar = () => {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  /* ================= THEME INIT ================= */
 useEffect(() => {
  // 1. Determine the theme
  const savedTheme = localStorage.getItem("theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  
  // If there's a saved theme, use it. Otherwise, fallback to system preference.
  const isDark = savedTheme ? savedTheme === "dark" : prefersDark;

  // 2. Apply to DOM
  if (isDark) {
    document.documentElement.classList.add("dark");
  } else {
    document.documentElement.classList.remove("dark");
  }

  // 3. Sync State
  setDarkMode(isDark);
}, []);

  /* ================= SCROLL EFFECT ================= */
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /* ================= TOGGLE THEME ================= */
  const toggleTheme = () => {
    if (darkMode) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
      setDarkMode(false);
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
      setDarkMode(true);
    }
  };

  const brandGradient = "from-[#9b7bb6] via-[#ac75a8] to-[#bc709b]";

  const nav = (
    <>
      {["Home", "Products", "Blog", "Contact"].map((item) => {
        const href = item === "Home" ? "/" : `/${item.toLowerCase()}`;
        const isActive =
          item === "Home" ? pathname === "/" : pathname.startsWith(href);

        return (
          <li key={item} className="group relative list-none">
            <NavLink href={href}>{item}</NavLink>

            <span
              className={`absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-gradient-to-r ${brandGradient} transition-all duration-300 
              ${
                isActive
                  ? "opacity-100 scale-100"
                  : "opacity-0 scale-50 group-hover:opacity-100 group-hover:scale-100"
              }`}
            ></span>
          </li>
        );
      })}
    </>
  );

  return (
    <div
      className={`fixed top-0 z-50 w-full transition-all duration-500 ${
        scrolled ? "pt-2" : "pt-0"
      }`}
    >
      <nav
        className={`mx-auto transition-all duration-500 ease-in-out
          ${
            scrolled
              ? "max-w-[100%] lg:max-w-[85%] rounded-2xl border border-white/20 shadow-[0_8px_32px_0_rgba(155,123,182,0.2)] bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl"
              : "max-w-full bg-white dark:bg-gray-900 border-b border-transparent"
          }`}
      >
        <div className="mx-auto w-full md:w-11/12 px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            {/* Logo + Mobile Button */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="inline-flex items-center justify-center rounded-xl p-2 text-gray-600 dark:text-gray-300 hover:bg-purple-50 dark:hover:bg-gray-800 lg:hidden transition-colors"
              >
                {isOpen ? (
                  <FiX className="h-6 w-6 text-[#9b7bb6]" />
                ) : (
                  <FiMenu className="h-6 w-6" />
                )}
              </button>
              <Logo />
            </div>

            {/* Desktop Nav */}
            <div className="hidden lg:block">
              <ul className="flex items-center space-x-4 bg-gray-100/50 dark:bg-white/5 px-6 py-2 rounded-full border border-gray-200/50 dark:border-white/10">
                {nav}
              </ul>
            </div>

            {/* Actions */}
            <div className="flex items-center space-x-2">
              <button
                onClick={toggleTheme}
                className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all"
              >
                {darkMode ? (
                  <FiSun className="text-yellow-400" />
                ) : (
                  <FiMoon />
                )}
              </button>

              <Link
                href="/cart"
                className="group relative flex items-center justify-center rounded-xl p-2.5"
              >
                <FiShoppingCart className="text-xl text-gray-700 dark:text-gray-300 group-hover:text-[#bc709b]" />
                <span
                  className={`absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-gradient-to-r ${brandGradient} text-[10px] font-bold text-white`}
                >
                  0
                </span>
              </Link>

              <div className="h-6 w-[1px] bg-gray-200 dark:bg-gray-800 mx-2 hidden sm:block"></div>
              <AuthButtons />
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`absolute left-0 right-0 top-full mt-2 mx-4 overflow-hidden rounded-2xl border border-white/20 bg-white/95 dark:bg-gray-900/90 backdrop-blur-2xl transition-all duration-500 lg:hidden
          ${
            isOpen
              ? "max-h-[200px] opacity-100 shadow-2xl py-2"
              : "max-h-0 opacity-0 pointer-events-none"
          }`}
        >
          <ul className="flex flex-col space-y-2 text-lg font-medium px-4">
            {nav}
          </ul>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;