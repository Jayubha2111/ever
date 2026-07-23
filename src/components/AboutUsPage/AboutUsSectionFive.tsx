"use client";

import Image, { StaticImageData } from "next/image";
import { motion } from "framer-motion";

interface SectionFiveProps {
  data: {
    heading: string;
    highlight: string; 
    paragraphs: string[]; 
    MicrobLogo: StaticImageData;
  };
}

const AboutUsSectionFive = ({ data }: SectionFiveProps) => {
  const { heading, highlight, paragraphs, MicrobLogo } = data;

  return (
    <section className="bg-[#EFFFF9] py-16 px-4 md:px-12 lg:px-20">
      <div className="flex flex-col md:flex-row items-center gap-10">
        
        {/* Logo */}
       <motion.div
  className="border border-[#289976] rounded-md p-6 flex justify-center items-center w-full md:w-[400px] h-[400px]"
  initial={{ opacity: 0, scale: 0.8 }}
  whileInView={{ opacity: 1, scale: 1 }}
  transition={{ duration: 0.15 }}
  viewport={{ once: true }}
>
  <Image
    src={MicrobLogo}
    alt="Microb Range Logo"
    className="h-[250px] sm:h-[300px] w-auto object-contain"
  />
</motion.div>

        {/* Text Content */}
        <motion.div
          className="flex-1 space-y-4 text-justify"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          {/* Heading + Highlight */}
          <h2 className="text-2xl md:text-4xl font-semibold bg-gradient-to-r from-[#121212] to-[#121212] text-transparent bg-clip-text">
            {heading} <span className="font-bold text-[#289976]">{highlight}</span>
          </h2>

          {/* Paragraphs */}
          <div className="space-y-4">
            {paragraphs.map((para, idx) => (
              <motion.p
                key={idx}
                className="text-[#909090] leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.15 }}
                viewport={{ once: true }}
              >
                {para}
              </motion.p>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutUsSectionFive;
