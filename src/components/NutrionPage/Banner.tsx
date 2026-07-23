'use client';

import Image ,{ StaticImageData } from "next/image";

interface BannerSectionProps {
  data: {
    banner: StaticImageData; 
  };
}

export default function banner({ data }: BannerSectionProps) {
    const { banner }= data;

    return (
        <section className="relative w-auto mt-28">
         {/* Dextop View */}

         <div className=" hidden md:block w-full">
        <Image 
            src={banner}
            alt="Dextop Banner"
            className="w-full h-auto"
                 />

         </div>
        </section>
    );
}
