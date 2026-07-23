"use client";

import { StaticImageData } from "next/image";
import Link from "next/link";  // ⭐ ADD THIS

interface WelcomeSectionProps {
  data: {
    title: string;
    highlight: string;
    everyDaySection: {
      title: string;
      description: string[];
      btntext: string;
      btnlink: string;   // ⭐ ADD THIS
    };
    WelcomeImage: StaticImageData;
  };
}

export default function Welcome({ data }: WelcomeSectionProps) {
  const { title, highlight, everyDaySection } = data;

  return (
    <section className="relative min-h-screen flex items-center bg-[#EFFFF9] overflow-hidden py-16 sm:py-20 lg:py-32">
      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-20 w-64 h-64 bg-[--primary]/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-[--primary]/5 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[--primary]/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-8">

            {/* Main Title */}
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              {title}
              <span className="text-[--primary] font-semibold block mt-2 relative">
                {highlight}
                <span className="absolute -bottom-2 left-0 w-20 h-1 bg-[--primary]/30 rounded-full"></span>
              </span>
            </h2>

            {/* Subtitle */}
            <div className="relative">
              <h3 className="text-2xl sm:text-3xl lg:text-4xl text-[--primary] font-semibold relative inline-block">
                {everyDaySection.title}
                <div className="absolute -top-4 -right-4 w-8 h-8">
                  <svg viewBox="0 0 24 24" className="w-full h-full text-[--primary]/20">
                    <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" fill="currentColor"/>
                    <path d="M12 6c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6-2.69-6-6-6zm0 10c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4z" fill="currentColor"/>
                  </svg>
                </div>
              </h3>
            </div>

            {/* Paragraphs */}
            <div className="space-y-6">
              {everyDaySection.description.map((para, index) => (
                <p
                  key={index}
                  className="text-lg sm:text-xl text-[#909090] leading-relaxed font-normal relative pl-6"
                  style={{ animationDelay: `${index * 200}ms` }}
                >
                  <span className="absolute left-0 top-0 w-1 h-full bg-[--primary] rounded-full opacity-50"></span>
                  {para}
                </p>
              ))}
            </div>

            {/* BUTTON → GO TO /about */}
            <div className="mt-12">
              <Link
                href={everyDaySection.btnlink}
                className="group relative inline-flex items-center gap-3 bg-[--primary] text-white text-base sm:text-lg font-medium px-8 py-4 sm:py-5 rounded-xl hover:bg-[--primary-dark] transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                <span>{everyDaySection.btntext}</span>
                <span className="text-xl group-hover:translate-x-1 transition-transform duration-300">→</span>
                <div className="absolute inset-0 bg-white/20 rounded-xl transform scale-0 group-hover:scale-100 transition-transform duration-300 origin-center"></div>
              </Link>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
