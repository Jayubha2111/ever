"use client";

import React, { useState } from "react";
import { AboutUsPageData } from "@/Data/aboutuspage";

const AboutUsSectionFour = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const journeyData = AboutUsPageData.SectionFour.timeline;

  return (
    <section className="bg-[#EFFFF9] py-20 px-4 sm:px-8 lg:px-32 relative overflow-hidden">
      {/* Heading */}
      <h2 className="text-3xl sm:text-4xl font-semibold mb-16 text-center">
        <span className="text-black">
          {AboutUsPageData.SectionFour.heading}
        </span>{" "}
        <span className="text-[#289976]">
          {AboutUsPageData.SectionFour.highlight}
        </span>
      </h2>

      {/* Timeline container */}
      <div className="relative max-w-5xl mx-auto">
        {/* Vertical center line */}
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-[2px] h-full bg-[#289976]/70 z-0" />

        <div className="flex flex-col gap-16 relative z-10">
          {journeyData.map((item, index) => {
            const isLeft = index % 2 === 0;

            return (
              <div
                key={index}
                className="relative flex justify-center items-center min-h-[140px]"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {/* Dot */}
                <div className="absolute left-1/2 transform -translate-x-1/2 w-5 h-5 bg-[#289976] rounded-full flex items-center justify-center shadow-md">
                  <div className="w-2.5 h-2.5 bg-white rounded-full"></div>
                </div>

                {/* Timeline Card */}
                <div
                  className={`absolute w-[320px] sm:w-[360px] bg-white rounded-xl shadow-md p-6 transition-all duration-300 hover:shadow-xl ${
                    isLeft
                      ? "right-[calc(50%+40px)] text-right"
                      : "left-[calc(50%+40px)] text-left"
                  } ${hoveredIndex === index ? "scale-105" : "scale-100"}`}
                >
                  <p className="font-semibold text-[#289976] text-[16px] mb-2">
                    {item.date}
                  </p>
                  <p className="text-[#555] text-[15px] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AboutUsSectionFour;
