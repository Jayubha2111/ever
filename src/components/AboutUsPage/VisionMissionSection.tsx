"use client";

import React from "react";
import { AboutUsPageData } from "../../Data/aboutuspage";

export default function VisionMissionSection() {
  const { cards } = AboutUsPageData.VisionMissionSection;

  return (
    <section className="bg-[#2F8D6D] py-12 px-6 md:px-20">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-stretch gap-6">
        {cards.map((card, index) => (
          <div
            key={index}
            className="bg-[#E9F8F2] p-6 rounded-lg shadow-sm w-full md:w-1/2 transition-transform hover:scale-[1.02]"
          >
            <h3 className="text-lg font-semibold text-gray-800">
              {card.title.split(" ")[0]}{" "}
              <span className="text-[#2F8D6D]">{card.highlight}</span>
            </h3>
            <p className="text-gray-600 mt-3 leading-relaxed">
              {card.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
