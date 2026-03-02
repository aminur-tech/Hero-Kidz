import React from "react";
import Logo from "./Logo";
import { FaFacebook, FaTwitter, FaGithub, FaMailBulk } from "react-icons/fa";
import { FiMail, FiPhone, FiMapPin } from "react-icons/fi";
import { CiMail } from "react-icons/ci";
import { FaXTwitter } from "react-icons/fa6";

const Footer = () => {
  const brandGradient = "from-[#9b7bb6] via-[#ac75a8] to-[#bc709b]";

  return (
    <footer className="relative bg-white dark:bg-[#0a0a0c] transition-colors duration-500 border-t border-gray-100 dark:border-white/5">
      {/* Decorative Top Border */}
      <div className={`h-[2px] w-full bg-gradient-to-r ${brandGradient} opacity-30`}></div>

      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-12 xl:gap-8">

          {/* 1. Brand Section */}
          <div className="space-y-6 text-center md:text-left flex flex-col items-center md:items-start">

            <Logo />

            <p className="text-sm leading-6 text-gray-500 dark:text-gray-400 max-w-xs">
              Inspiring the next generation through play. Join the Hero Kidz community for the latest in educational and fun toys.
            </p>

            <div className="flex space-x-5">
              {[
                { icon: FaFacebook, link: "https://www.facebook.com/aminur.rahman4078" },
                { icon: FaXTwitter, link: "https://x.com/Aminur4078" },
                { icon: CiMail, link: "https://mail.google.com/mail/?view=cm&fs=1&to=aminur.programme@gmail.com&subject=Project Inquiry: Hero Kidz Workshop&body=Hello Hero Kidz Team,%0A%0AI am reaching out to learn more about your premium collection and potential partnership opportunities.%0A%0AHere are my details:%0A- Name: %0A- Topic of Interest: %0A%0AKind regards." },
                { icon: FaGithub, link: "https://github.com/aminur-tech/Hero-Kidz" },
              ].map(({ icon: Icon, link }, idx) => (
                <a
                  key={idx}
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-[#ac75a8] dark:hover:text-white transition-all hover:-translate-y-1"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>

          </div>

          {/* 2. Quick Links */}
          <div className="space-y-6 hidden xl:block">
            <h3 className={`text-[10px] font-black uppercase tracking-[0.2em] bg-gradient-to-r ${brandGradient} bg-clip-text text-transparent`}>
              Explore
            </h3>
            <ul className="space-y-4">
              {["New Arrivals", "Best Sellers", "STEM Toys", "Outdoor Play"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-[#ac75a8] transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* 3. Company & Legal */}
          <div className="space-y-6 hidden xl:block">
            <h3 className={`text-[10px] font-black uppercase tracking-[0.2em] bg-gradient-to-r ${brandGradient} bg-clip-text text-transparent`}>
              Company
            </h3>
            <ul className="space-y-4">
              {["About Us", "Privacy Policy", "Terms of Service", "Returns"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-[#ac75a8] transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* 4. CONTACT COLUMN (New) */}
          <div className="space-y-6 hidden xl:block">
            <h3 className={`text-[10px] font-black uppercase tracking-[0.2em] bg-gradient-to-r ${brandGradient} bg-clip-text text-transparent`}>
              Contact Us
            </h3>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 group">
                <div className="p-2 rounded-lg bg-gray-50 dark:bg-white/5 text-[#ac75a8]">
                  <FiPhone size={14} />
                </div>
                <a href="tel:+8801327694078" className="text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-[#ac75a8] transition-colors">
                  +880 1327694078
                </a>
              </li>
              <li className="flex items-center gap-3 group">
                <div className="p-2 rounded-lg bg-gray-50 dark:bg-white/5 text-[#ac75a8]">
                  <FiMail size={14} />
                </div>
                <a href="https://mail.google.com/mail/?view=cm&fs=1&to=aminur.programme@gmail.com" className="text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-[#ac75a8] transition-colors">
                  aminur.programme@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <div className="p-2 mt-0.5 rounded-lg bg-gray-50 dark:bg-white/5 text-[#ac75a8]">
                  <FiMapPin size={14} />
                </div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  Satkhira <br />Khula, Bangladesh
                </p>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 border-t border-gray-100 dark:border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
            &copy; {new Date().getFullYear()} Hero Kidz Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-2 bg-gray-50 dark:bg-white/5 px-4 py-2 rounded-full">
            <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
            <span className="text-[10px] font-black uppercase tracking-widest text-gray-500 dark:text-gray-400">
              Workshop Online
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;