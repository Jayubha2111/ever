'use client';

import Image, { StaticImageData } from "next/image";

interface AboutUsBannerProps {
  data: {
    banner: StaticImageData;
    mobileBanner: StaticImageData;
  };
}
export default function AboutUsBanner({ data }: AboutUsBannerProps) {
   const { banner,  mobileBanner } = data;


  return (
    <section className="relative mt-28">
      {/* Dextop Banner */}
      <div className="hidden md:block w-full">
        <Image
          src={banner}
          alt="Dextop About us Banner"
          className="w-full h-auto"
          placeholder="blur"
        />
      </div>

      {/* Mobile &Tablet  Banner */}
      <div className="block md:hidden w-full">
        <div className="w-full h-[40vh] sm:h-[50vh]">
          <Image
            src={mobileBanner}
            alt="mobile & Tablet About us Banner"
            className="w-full h-auto object-cover"
            placeholder="blur"
          />
        </div>
      </div>
    </section>
  );
}
 
