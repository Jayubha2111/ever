"use client";

import Image from "next/image";
import Link from "next/link";
import navLinks from "./navLinksHeader";
import { usePathname } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import { Menu, X } from "lucide-react";

import Leaf from "../../../../public/Svg/Common/leaf.svg";
import Headericon1 from "../../../../public/Svg/Common/headerIcon1.svg";
import Headericon2 from "../../../../public/Svg/Common/headerIcon2.svg";

import ProfileIcon from "../../../../public/Svg/Common/my-profile.svg";
import OrdersIcon from "../../../../public/Svg/Common/orders.svg";
import WishlistIcon from "../../../../public/Svg/Common/wishlist.svg";
import LogoutIcon from "../../../../public/Svg/Common/logout.svg";

const Header = () => {
  const pathName = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleMouseEnter = () => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    setIsDropdownOpen(true);
  };

  const handleMouseLeave = () => {
    hoverTimeoutRef.current = setTimeout(() => {
      setIsDropdownOpen(false);
    }, 200);
  };

  // Close dropdown when clicked outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="w-full bg-white/80 backdrop-blur-md fixed top-0 left-0 z-50 shadow-sm transition-all duration-300">
      {/* Leaf design */}
      <Image
        src={Leaf}
        alt="Leaf"
        className="hidden lg:block absolute top-0 right-[35%] w-14 h-10"
      />

      <div className="max-w-[1400px] mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-10 py-4">
        
        {/* LOGO */}
        <Link href="/" className="flex items-center group">
          <Image
            src="/Logo/evervitalLogo.svg"
            alt="EverVital Logo"
            width={120}
            height={90}
            className="w-28 sm:w-32 lg:w-36 h-auto transition-transform duration-300 group-hover:scale-105"
          />
        </Link>

        {/* DESKTOP NAV */}
        <nav className="hidden md:flex items-center gap-10 lg:gap-14">
          {navLinks.map((link, index) => (
            <Link
              key={index}
              href={link.href}
              className={`relative text-lg font-medium transition-all duration-300 hover:text-[--primary] ${
                link.href === pathName
                  ? "text-[--primary] font-semibold after:absolute after:-bottom-2 after:left-0 after:right-0 after:h-0.5 after:bg-[--primary] after:rounded-full"
                  : "text-gray-900 hover:text-[--primary]"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* DESKTOP ICONS */}
        <div className="hidden md:flex items-center gap-4">
          
          {/* USER ICON + DROPDOWN */}
          <div
            className="relative"
            ref={dropdownRef}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <Link href="/signin">
              <button className="rounded-full p-2 hover:bg-[--off-white] transition-all duration-300 hover:scale-110">
                <Image src={Headericon1} alt="User" width={32} height={32} className="transition-transform" />
              </button>
            </Link>

            {isDropdownOpen && (
              <div className="absolute right-0 mt-3 w-56 bg-white/90 backdrop-blur-md shadow-xl rounded-xl border border-gray-200/50 py-3 z-50 animate-scaleIn">
                <Link
                  href="/profile"
                  className="flex items-center gap-3 px-4 py-3 hover:bg-[--off-white] transition-colors duration-200"
                >
                  <div className="w-9 h-9 bg-[--secondary] rounded-full flex justify-center items-center transition-transform hover:scale-110">
                    <Image src={ProfileIcon} alt="Profile" width={18} />
                  </div>
                  My Profile
                </Link>

                <Link
                  href="/orders"
                  className="flex items-center gap-3 px-4 py-3 hover:bg-[--off-white] transition-colors duration-200"
                >
                  <div className="w-9 h-9 bg-[--secondary] rounded-full flex justify-center items-center transition-transform hover:scale-110">
                    <Image src={OrdersIcon} alt="Orders" width={18} />
                  </div>
                  Orders
                </Link>

                <Link
                  href="/wishlist"
                  className="flex items-center gap-3 px-4 py-3 hover:bg-[--off-white] transition-colors duration-200"
                >
                  <div className="w-9 h-9 bg-[--secondary] rounded-full flex justify-center items-center transition-transform hover:scale-110">
                    <Image src={WishlistIcon} alt="Wishlist" width={18} />
                  </div>
                  Wishlist
                </Link>

                <Link
                  href="/logout"
                  className="flex items-center gap-3 px-4 py-3 hover:bg-[--off-white] transition-colors duration-200"
                >
                  <div className="w-9 h-9 bg-[--secondary] rounded-full flex justify-center items-center transition-transform hover:scale-110">
                    <Image src={LogoutIcon} alt="Logout" width={18} />
                  </div>
                  Logout
                </Link>
              </div>
            )}
          </div>

          {/* CART ICON */}
          <button className="p-2 rounded-full hover:bg-[--off-white] transition-all duration-300 hover:scale-110">
            <Image src={Headericon2} alt="Cart" width={32} height={32} />
          </button>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          className="md:hidden p-2 rounded-full hover:bg-[--off-white] transition-all duration-300"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? (
            <X className="w-7 h-7 text-[--primary]" />
          ) : (
            <Menu className="w-7 h-7 text-[--primary]" />
          )}
        </button>
      </div>

      {/* MOBILE SIDEBAR */}
      {isMenuOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
          onClick={() => setIsMenuOpen(false)}
        >
          <div
            className="fixed top-0 right-0 w-64 h-full bg-white/95 backdrop-blur-md shadow-2xl p-6 flex flex-col gap-6 z-50 animate-slideLeft"
            onClick={(e) => e.stopPropagation()}
          >
            {navLinks.map((link, index) => (
              <Link
                key={index}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className={`text-lg font-medium transition-all duration-300 hover:text-[--primary] pl-4 border-l-2 ${
                  link.href === pathName
                    ? "text-[--primary] border-[--primary] bg-[--off-white]"
                    : "text-gray-800 hover:border-[--primary] border-transparent"
                }`}
              >
                {link.label}
              </Link>
            ))}

            <div className="flex gap-4 mt-auto">
              <Link href="/signup">
                <div className="p-2 rounded-full hover:bg-[--off-white] transition-all duration-300">
                  <Image
                    src={Headericon1}
                    alt="User"
                    width={30}
                    height={30}
                    className="cursor-pointer"
                  />
                </div>
              </Link>

              <div className="p-2 rounded-full hover:bg-[--off-white] transition-all duration-300">
                <Image
                  src={Headericon2}
                  alt="Cart"
                  width={30}
                  height={30}
                  className="cursor-pointer"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
