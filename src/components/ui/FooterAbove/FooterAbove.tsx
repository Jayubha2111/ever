"use client";

import React from "react";
import Image from "next/image";

const features = [
  {
    icon: "/Svg/above-footer/bestpriceicon.svg",
    title: "Best Prices & Deals",
    description: "Don’t miss our daily amazing deals and prices",
  },
  {
    icon: "/Svg/above-footer/refundableicon.svg",
    title: "Refundable",
    description: "If your items have damage we agree to refund it",
  },
  {
    icon: "/Svg/above-footer/delieveryicon.svg",
    title: "Free delivery",
    description: "Do purchase over Rs.999 and get free delivery anywhere",
  },
];

const FooterAbove = () => {
  return (
    <section className="relative py-16 px-4 sm:px-6 md:px-8 lg:px-32 bg-gradient-to-br from-[--primary] to-[--secondary] overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative grid grid-cols-1 md:grid-cols-3 gap-10 text-white">
        {features.map((item, index) => (
          <div 
            key={index} 
            className="group flex items-start gap-6 transform transition-all duration-500 hover:-translate-y-2"
            style={{ animationDelay: `${index * 200}ms` }}
          >
            <div className="relative flex-shrink-0">
              <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center group-hover:bg-white group-hover:scale-110 transition-all duration-300 shadow-lg group-hover:shadow-xl">
                <Image
                  src={item.icon}
                  alt={item.title}
                  width={48}
                  height={48}
                  className="group-hover:brightness-0 group-hover:invert transition-all duration-300"
                />
              </div>
              {/* Decorative corner */}
              <div className="absolute -bottom-1 -right-1 w-6 h-6 border-b-2 border-r-2 border-white/30 rounded-br-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
            <div className="flex-1">
              <h4 className="font-bold text-xl mb-3 group-hover:text-white transition-colors duration-300">
                {item.title}
              </h4>
              <p className="text-base leading-relaxed opacity-90 group-hover:opacity-100 transition-opacity duration-300">
                {item.description}
              </p>
              <div className="h-0.5 w-12 bg-white/50 mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full"></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FooterAbove;
