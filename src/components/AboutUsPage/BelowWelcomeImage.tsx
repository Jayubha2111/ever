'use client'

import Image, { StaticImageData } from "next/image";

interface BelowWelcomeImageProps {
  data: {
    BelowWelcomeImage: StaticImageData;
  };
}

export default function BelowWelcomeImage({ data }: BelowWelcomeImageProps) {
  const { BelowWelcomeImage } = data;

  return (
    <section className="mt-8 md:mt-12 lg:mt-16">
      <div className="w-full max-w-7xl mx-auto">
        <Image 
              src={BelowWelcomeImage}
              alt="About Us Section Image"
              className="w-full md:w-4/5 lg:w-3/5 h-auto object-cover rounded-xl mx-auto"
              priority
              />
      </div>
    </section>
  );
}