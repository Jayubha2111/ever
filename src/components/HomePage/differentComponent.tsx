"use client";

import React from "react";
import Image, { StaticImageData } from "next/image";
import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

interface CardData {
  id: number;
  icon: string;
  title: string;
  description: string;
}

interface DifferentComponentProps {
  data: {
    background: StaticImageData;
    cards: CardData[];
  };
}

export default function DifferentComponent({ data }: DifferentComponentProps) {
  const { background, cards } = data;

  return (
    <section className="relative w-full min-h-screen">
      {/* Background */}
      <Image
        src={background}
        alt="Background"
        fill
        className="object-cover object-center -z-10"
      />

      {/* Decorative overlay */}
      <div className="absolute inset-0 bg-black/60 z-0"></div>

      <div className="relative py-14 px-6 sm:px-12 lg:px-32 z-10">
        <h2 className="text-center text-4xl md:text-5xl font-bold text-white mb-14 relative">
          What makes us Different
          <span className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-[--primary] rounded-full"></span>
        </h2>

        {/* Mobile View */}
        <div className="block md:hidden space-y-6">
          {cards.map((card) => (
            <div
              key={card.id}
              className="glass-card group p-8 rounded-3xl text-center transform transition-all duration-500 hover:-translate-y-4 hover:shadow-2xl"
            >
              <div className="flex justify-center mb-6 transform transition-transform duration-300 group-hover:scale-110">
                <div className="w-20 h-20 bg-white rounded-2xl shadow-lg flex items-center justify-center group-hover:bg-[--primary] group-hover:shadow-xl transition-all">
                  <Image src={card.icon} alt={card.title} width={50} height={50} className="group-hover:brightness-0 group-hover:invert" />
                </div>
              </div>

              <h3 className="font-bold text-xl text-gray-800 mb-3 group-hover:text-[--primary] transition-colors">
                {card.title}
              </h3>

              <p className="text-base text-[#6f6f6f] leading-relaxed group-hover:text-gray-700 transition-colors">
                {card.description}
              </p>
            </div>
          ))}
        </div>

        {/* Desktop View */}
        <div className="hidden md:block">
          <Swiper
            modules={[Autoplay]}
            spaceBetween={30}
            loop
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            breakpoints={{
              1024: { slidesPerView: 3, spaceBetween: 30 },
              768: { slidesPerView: 2, spaceBetween: 25 },
              0: { slidesPerView: 1, spaceBetween: 20 },
            }}
            speed={700}
            grabCursor={true}
          >
            {cards.map((card) => (
              <SwiperSlide key={card.id}>
                <div className="glass-card group h-full p-10 rounded-3xl text-center transform transition-all duration-500 hover:-translate-y-6 hover:shadow-2xl">
                  <div className="flex justify-center mb-8 transform transition-transform duration-300 group-hover:scale-110">
                    <div className="w-24 h-24 bg-white rounded-3xl shadow-lg flex items-center justify-center group-hover:bg-[--primary] group-hover:shadow-xl transition-all">
                      <Image src={card.icon} alt={card.title} width={60} height={60} className="group-hover:brightness-0 group-hover:invert" />
                    </div>
                  </div>

                  <h3 className="font-bold text-2xl text-gray-800 mb-4 group-hover:text-[--primary] transition-colors">
                    {card.title}
                  </h3>

                  <p className="text-lg text-[#6f6f6f] leading-relaxed group-hover:text-gray-700 transition-colors line-clamp-4">
                    {card.description}
                  </p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
