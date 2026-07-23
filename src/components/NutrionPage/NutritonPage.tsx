'use client';

import { section } from "framer-motion/client";
import Image, { StaticImageData } from "next/image";
import React from "react";

interface CauseItem {
  id: number;
  title: string;
  subdescription: string;
}

interface CommonItem {
  id: number;
  title: string;
  subdescription: string;
}

interface SymptomItem {
  id: number;
  description: string;
}

interface NutritionPageProps {
  data: {
    title: string;
    highlight: string;
    description: string;

    cause: {
      title: string;
      highlight: string;
      description: CauseItem[];
    };

    common: {
      description: CommonItem[];
    };

    symptoms: {
      title: string;
      bullets: SymptomItem[];
    };
    
    addressing: {
      title: string;
      highlight: string;
      description: string;
    };

    support: {
      title: string;
      highlight: string;
      description: string;
    };

    YourEveryDay: {
      youreveryday: StaticImageData;
    };
  };
}


export default function NutrionPage({ data}: NutritionPageProps) {
  const { title, highlight , description, cause, common, symptoms, addressing, support, YourEveryDay,}= data;

  return (
      <div className="mx-auto">
        
        {/* Main Header */}
        <div className=" rounded-lg  p-6 mb-6">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">
            What is <span className="text-teal-600">{highlight}</span>
          </h1>
          <p className="text-gray-600 leading-relaxed">
            {description}
          </p>
        </div>

        {/* Causes Section */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
           {cause.title} <span className="text-teal-600">Nutritional Deficiency</span> 
          </h2>
          <ul className="space-y-4">
            {cause.description.map((item) => (
              <li key={item.id} className="flex items-start">
                <span className="text-teal-500 mr-3 mt-1">•</span>
                <div>
                  <div className="font-semibold text-teal-600 mb-1">{item.title}</div>
                  <div className="text-gray-600 text-sm leading-relaxed">• {item.subdescription}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Common Deficiencies Section */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Common <span className="text-teal-600">Nutritional Deficiencies</span> and <span className="text-teal-600">Their Effects</span>
          </h2>
          <ul className="space-y-4">
            {common.description.map((item) => (
              <li key={item.id} className="flex items-start">
                <span className="text-teal-500 mr-3 mt-1">•</span>
                <div>
                  <div className="font-semibold text-teal-600 mb-1">{item.title}</div>
                  <div className="text-gray-600 text-sm leading-relaxed">• {item.subdescription}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Symptoms Section */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            <span className="text-[#121212]">{symptoms.title}</span>
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {symptoms.bullets.map((item) => (
              <div key={item.id} className="flex items-start">
                <span className="text-[#121212] mr-2 mt-0.5">•</span>
                <span className="text-[#121212] text-sm font-medium rounded-2xl bg-[#EFFFF9] px-4 py-3">{item.description}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Why Addressing Matters Section */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-3">
            Why Addressing <span className="text-teal-600">{addressing.highlight}</span> 
          </h2>
          <p className="text-gray-600 leading-relaxed">
            {addressing.description}
          </p>
        </div>

        {/* Support Section */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-3">
            How <span className="text-teal-600">{support.highlight}</span> 
          </h2>
          <p className="text-gray-600 leading-relaxed">
            {support.description}
          </p>
        </div>

      </div>
  );
}