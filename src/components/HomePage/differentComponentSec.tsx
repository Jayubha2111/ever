import React from "react";
import Image from "next/image";

interface CardData {
  count: string;
  label: string;
  icon: string;
}

interface DifferentSectionSecondChildProps {
  data: {
    heading: string;
    cards: CardData[];
  };
}

export default function DifferentSectionSec({ data }: DifferentSectionSecondChildProps) {
  const { heading, cards }= data;


return (
  <section className="relative py-20 px-4 sm:px-8 md:px-16 lg:px-32 bg-gradient-to-br from-[--primary] via-[--secondary] to-[--primary-dark] overflow-hidden">
    {/* Decorative elements */}
    <div className="absolute inset-0">
      <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
    </div>

    <div className="relative text-center text-white">

      {/* Heading */}
      <h3 className="text-4xl md:text-5xl font-bold mb-16 relative inline-block">
        {heading}
        <span className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-white/50 rounded-full"></span>
      </h3>

      {/* Cards */}
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-4">
        {cards.map((card, index)=> (
          <div
            key={index}
            className="group relative glass-card bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl flex items-center gap-6 p-8 text-white max-w-xs w-full mx-auto transform transition-all duration-500 hover:-translate-y-4 hover:bg-white/20 hover:shadow-2xl"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            {/* Icon container */}
            <div className="relative flex-shrink-0">
              <div className="w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center group-hover:bg-white group-hover:scale-110 transition-all duration-300 shadow-lg">
                <Image
                  src={card.icon}
                  alt={card.label}
                  width={50}
                  height={50}
                  className="group-hover:brightness-0 group-hover:invert transition-all"
                />
              </div>
              {/* Decorative corner */}
              <div className="absolute -top-1 -right-1 w-4 h-4 border-t-2 border-r-2 border-white/50 rounded-tr-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>

            <div className="flex flex-col">
              <p className="text-5xl md:text-6xl text-left font-bold mb-2 group-hover:scale-110 transform transition-transform duration-300">
                {card.count}
              </p>
              <p className="text-base font-medium opacity-90 group-hover:opacity-100 transition-opacity">
                {card.label}
              </p>
              <div className="w-16 h-0.5 bg-white/50 mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>

            {/* Background glow effect */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          </div>
        ))}
      </div>
    </div>
  </section>
);
}

