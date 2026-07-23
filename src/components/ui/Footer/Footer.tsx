"use client";

import Image from "next/image";
import Link from "next/link";
import navLinks from "../Footer/navLinksFooter";
import { SocialData, Brand } from "@/Data/Social";
import Call from "../../../../public/Svg/Common/call.svg";
import Location from "../../../../public/Svg/Common/location.svg";
import Mail from "../../../../public/Svg/Common/mail.svg";
import { useState } from "react";
import { motion } from "framer-motion";

const Footer = () => {
  const [showPopup, setShowPopup] = useState(false);

  const handleSocialClick = (href: string, index: number) => {
    if (index === SocialData.length - 1) {
      // LAST ICON → SHOW POPUP
      setShowPopup(true);
    } else {
      // OPEN OTHER SOCIAL LINKS
      window.open(href, "_blank");
    }
  };

  const handleBrandClick = (href: string, e: React.MouseEvent) => {
    e.preventDefault();
    if (href === "#comingsoon") {
      // SHOW POPUP for Our Brand
      setShowPopup(true);
    } else {
      // OPEN LINK IN NEW TAB for Parent Company
      window.open(href, "_blank");
    }
  };

  return (
    <footer className="relative bg-gradient-to-b from-[--off-white] via-[--off-white] to-white dark:from-[#0a0a0a] dark:via-[#0a0a0a] dark:to-[#0f1f18] transition-colors duration-300">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[--primary]/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[--secondary]/5 rounded-full blur-3xl"></div>
      </div>

      {/* POPUP — Coming Soon */}
      {showPopup && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 animate-fadeIn">
          <motion.div
            initial={{ scale: 0.8, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 20 }}
            className="glass-card p-8 rounded-2xl w-[90%] max-w-md text-center shadow-2xl"
          >
            <div className="w-16 h-16 bg-[--off-white] rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-[--primary]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-3 text-[--primary]">Coming Soon</h3>
            <p className="text-gray-600 dark:text-gray-300">
              This social platform will be available soon.
            </p>

            <button
              onClick={() => setShowPopup(false)}
              className="mt-6 bg-[--primary] hover:bg-[--primary-dark] text-white px-6 py-3 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Close
            </button>
          </motion.div>
        </div>
      )}

      <div className="relative max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Logo + Social Icons */}
          <div className="lg:col-span-1">
            <div className="flex flex-col items-center md:items-start">
              <div className="mb-8 transform transition-transform duration-300 hover:scale-105">
                <Image
                  src="/Logo/evervitalLogo.svg"
                  alt="EverVital Logo"
                  width={300}
                  height={300}
                  className="w-40 sm:w-48 h-auto"
                />
              </div>

              {/* Social Icons */}
              <div className="flex gap-4">
                {SocialData.map((item, index) => (
                  <button
                    key={index}
                    onClick={() => handleSocialClick(item.href, index)}
                    className="group relative w-12 h-12 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 hover:scale-110"
                    title={item.alt}
                  >
                    <Image 
                      src={item.icon} 
                      alt={item.alt} 
                      width={24} 
                      height={24} 
                      className="group-hover:brightness-0 group-hover:invert transition-all duration-300" 
                    />
                    <div className="absolute inset-0 rounded-full bg-[--primary] opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-1">
            <div className="flex flex-col items-center md:items-start">
              <h4 className="text-xl font-bold mb-6 text-gray-800 dark:text-white relative">
                Quick Links
                <span className="absolute -bottom-2 left-0 w-12 h-0.5 bg-[--primary] rounded-full"></span>
              </h4>
              <ul className="space-y-4">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link 
                      href={link.href} 
                      className="group relative text-gray-600 dark:text-gray-300 hover:text-[--primary] transition-all duration-300 inline-block"
                    >
                      {link.label}
                      <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[--primary] transition-all duration-300 group-hover:w-full"></span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Our Brands */}
          <div className="lg:col-span-1">
            <div className="flex flex-col items-center md:items-start">
              <div className="mb-6">
                <h2 className="text-xl font-bold text-gray-800 dark:text-white relative">
                  Our Brands
                  <span className="absolute -bottom-2 left-0 w-16 h-0.5 bg-[--primary] rounded-full"></span>
                </h2>
              </div>
              <div className="flex flex-col gap-6">
                {Brand.map((brand) => (
                  <div key={brand.href}>
                    <h3 className="mb-3 text-base font-semibold text-gray-700 dark:text-gray-200">
                      {brand.title}
                    </h3>
                    <div 
                      onClick={(e) => handleBrandClick(brand.href, e)} 
                      className="group relative cursor-pointer transform transition-all duration-300 hover:scale-105"
                    >
                      <Image
                        src={brand.icon}
                        width={140}
                        height={80}
                        alt={brand.alt}
                        className="transition-all duration-300 group-hover:opacity-80"
                      />
                      <div className="absolute inset-0 bg-[--primary] opacity-0 group-hover:opacity-10 rounded-lg transition-opacity duration-300"></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Contact */}
          <div className="lg:col-span-1">
            <div className="flex flex-col items-center md:items-start">
              <h4 className="text-xl font-bold mb-6 text-gray-800 dark:text-white relative">
                Contact
                <span className="absolute -bottom-2 left-0 w-16 h-0.5 bg-[--primary] rounded-full"></span>
              </h4>

              <div className="space-y-6">
                {/* Address */}
                <div className="group flex items-start gap-4">
                  <div className="w-10 h-10 bg-[--off-white] dark:bg-gray-800 rounded-lg flex items-center justify-center group-hover:bg-[--primary] group-hover:text-white transition-all duration-300">
                    <Image src={Location} alt="Location" width={20} height={20} className="group-hover:brightness-0 group-hover:invert" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-700 dark:text-gray-200 mb-1">Our Location</p>
                    <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed max-w-[200px]">
                      1311, Shilp Zaveri, Shyamal Cross Road, Vejalpur, Ellisbridge,
                      Ahmedabad, Gujarat, India, 380006
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="group flex items-center gap-4">
                  <div className="w-10 h-10 bg-[--off-white] dark:bg-gray-800 rounded-lg flex items-center justify-center group-hover:bg-[--primary] group-hover:text-white transition-all duration-300">
                    <Image src={Call} alt="Call" width={20} height={20} className="group-hover:brightness-0 group-hover:invert" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-700 dark:text-gray-200 mb-1">Phone</p>
                    <p className="text-sm text-gray-600 dark:text-gray-300">+91 9909915575</p>
                  </div>
                </div>

                {/* Email */}
                <div className="group flex items-start gap-4">
                  <div className="w-10 h-10 bg-[--off-white] dark:bg-gray-800 rounded-lg flex items-center justify-center group-hover:bg-[--primary] group-hover:text-white transition-all duration-300 mt-1">
                    <Image src={Mail} alt="Mail" width={20} height={20} className="group-hover:brightness-0 group-hover:invert" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-700 dark:text-gray-200 mb-1">Email</p>
                    <div className="text-sm text-gray-600 dark:text-gray-300">
                      <p className="mb-1">microbrange@gmail.com</p>
                      <p>rutikparmar1163@gmail.com</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Border */}
        <div className="w-full border-t border-[--primary]/20 dark:border-[--primary]/10 mt-16"></div>

        {/* Bottom Footer Row */}
        <div className="flex flex-col md:flex-row justify-between items-center mt-8 pb-8">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            © {new Date().getFullYear()} EverVital. All Right Reserved.
          </p>

          <div className="flex gap-8 mt-4 md:mt-0">
            <Link href="/terms" className="group text-sm text-gray-600 dark:text-gray-400 hover:text-[--primary] transition-colors duration-300">
              <span className="relative">
                Terms Of Use
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[--primary] transition-all duration-300 group-hover:w-full"></span>
              </span>
            </Link>
            <Link href="/privacy" className="group text-sm text-gray-600 dark:text-gray-400 hover:text-[--primary] transition-colors duration-300">
              <span className="relative">
                Privacy Policy
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[--primary] transition-all duration-300 group-hover:w-full"></span>
              </span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
