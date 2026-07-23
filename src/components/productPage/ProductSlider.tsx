"use client";
import React, { useRef, useEffect, useState, useCallback } from "react";
import Image, { StaticImageData } from "next/image";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

interface Product {
  id: number;
  alt: string;
  svg: StaticImageData;
}

interface ProductData {
  id: number;
  banner: StaticImageData;
  classname: string;
  mobileBanner: StaticImageData;
  productimage: StaticImageData;
  icons: StaticImageData;
  titleSvg: string; // text string
  title: string;
  describation: string;
  product: Product[];
  btn: {
    link: string;
    href: string;
  };
}

interface ProductSliderProps {
  products: ProductData[];
}

export default function ProductSlider({ products }: ProductSliderProps) {
  // 🔧 HTMLElement use kiya yaha — error fix
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);
  const [activeSection, setActiveSection] = useState(0);
  const [showPopup, setShowPopup] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const observers = sectionRefs.current.map((section, index) => {
      if (!section) return null;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(index);
          }
        },
        { threshold: 0.5, rootMargin: "-10% 0px -10% 0px" }
      );
      observer.observe(section);
      return observer;
    });
    return () => {
      observers.forEach((observer) => observer?.disconnect());
    };
  }, [products]);

  const handleScroll = useCallback((index: number) => {
    const element = sectionRefs.current[index];
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const handleNavigation = useCallback(
    (href: string) => {
      if (href === "" || !href) {
        // Show Coming Soon popup for empty or missing links
        setShowPopup(true);
      } else if (href.startsWith("/")) {
        router.push(href);
      } else if (href.startsWith("#")) {
        const element = document.querySelector(href);
        element?.scrollIntoView({ behavior: "smooth" });
      } else {
        window.open(href, "_blank", "noopener noreferrer");
      }
    },
    [router]
  );

  return (
    <div className="relative w-[100vw] overflow-x-hidden">
      {/* Coming Soon Popup */}
      {showPopup && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <motion.div
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white p-6 rounded-xl w-[300px] text-center shadow-lg"
          >
            <h3 className="text-lg font-bold mb-2 text-[#279977]">Coming Soon</h3>
            <p className="text-sm text-gray-600">
              This product page will be available soon.
            </p>
            <button
              onClick={() => setShowPopup(false)}
              className="mt-4 bg-[#279977] text-white px-4 py-2 rounded-md"
            >
              Close
            </button>
          </motion.div>
        </div>
      )}
      {/* Right Side Navigation Dots */}
      <nav className="fixed top-1/2 right-4 z-50 hidden md:flex flex-col gap-2 -translate-y-1/2">
        {products.map((product, index) => (
          <button
            key={product.id}
            onClick={() => handleScroll(index)}
            className={`w-11 h-11 rounded-full flex items-center justify-center transition-all duration-300 ${
              activeSection === index ? "bg-white shadow-lg scale-110" : ""
            }`}
          >
            <Image
              src={product.icons}
              alt="navigation icons"
              width={200}
              height={200}
              className="object-contain"
            />
          </button>
        ))}
      </nav>

      {/* Sections */}
      <main className="w-full mt-22">
        {products.map((item, index) => (
          <section
            key={item.id}
            ref={(el) => {
              sectionRefs.current[index] = el;
            }}
            className={`w-full h-[200dvh] md:h-[120vh] relative flex text-left items-center justify-between ${
              index % 2 === 0 ? "flex-row-reverse" : "flex-row"
            } ${index !== 0 ? "-mt-18" : ""}`}
          >
            {/* Background */}
            <div className="absolute inset-0 w-full h-full overflow-hidden">
              <div className="hidden md:block w-full h-full">
                <Image
                  src={item.banner}
                  alt={`${item.title} background`}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="block md:hidden w-full h-full">
                <Image
                  src={item.mobileBanner}
                  alt={`${item.title} mobile background`}
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            {/* Content */}
            <div className="relative z-10 max-w-4xl text-white text-left px-28">
              {/* Mobile Product Image */}
              <div className="block md:hidden justify-center">
                <Image
                  src={item.productimage}
                  alt={`${item.title} product`}
                  className="h-auto object-contain"
                />
              </div>

              {/* Title text instead of image */}
              <div className="mb-6 flex">
                <h2 className="text-3xl md:text-5xl font-extrabold tracking-wide text-white">
                  {item.titleSvg}
                </h2>
              </div>

            <h1 className="text-xl md:text-3xl lg:text-3xl  mb-6 ">
  {item.title}
</h1>


              <p className="text-xs md:text-sm lg:text-base mb-8 max-w-3xl leading-relaxed opacity-90">
                {item.describation}
              </p>

              {/* Product Icons - Continuous Scroll */}
              <div className="mb-10 overflow-hidden relative w-full">
                <div className="animate-scroll">
                  {/* Original icons */}
                  {item.product.map((icon) => (
                    <div
                      key={icon.id}
                      className="w-24 h-25 md:w-28 md:h-25 flex items-center justify-center p-3 flex-shrink-0 mx-2"
                    >
                      <Image
                        src={icon.svg}
                        alt={icon.alt}
                        width={120}
                        height={50}
                        className="object-contain w-full h-full"
                      />
                    </div>
                  ))}
                  {/* Duplicate icons for continuous effect */}
                  {item.product.map((icon) => (
                    <div
                      key={`${icon.id}-duplicate`}
                      className="w-24 h-25 md:w-28 md:h-25 flex items-center justify-center p-3 flex-shrink-0 mx-2"
                    >
                      <Image
                        src={icon.svg}
                        alt={icon.alt}
                        width={120}
                        height={50}
                        className="object-contain w-full h-full"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Button */}
              <button
                onClick={() => handleNavigation(item.btn.href)}
                className={`${item.classname} inline-flex items-center gap-2 bg-white px-8 py-4 rounded-md text-sm md:text-base font-semibold shadow-lg`}
              >
                <span>Know More</span>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </section>
        ))}
      </main>

      {/* Mobile Dots */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex md:hidden gap-2">
        {products.map((_, index) => (
          <button
            key={index}
            onClick={() => handleScroll(index)}
            className={`w-2 h-2 rounded-full ${
              activeSection === index ? "bg-white w-8" : "bg-white/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
