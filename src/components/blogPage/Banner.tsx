import Image from "next/image";
import { StaticImageData } from "next/image";

interface BannerProps {
  data: {
    title: string;
    background: StaticImageData;
    mobileBackground: StaticImageData;
  };
}

export default function Banner({ data }: BannerProps) {
  const { title, background, mobileBackground } = data;

  return (
    <section className="relative w-full overflow-hidden rounded-xl mt-28">
      {/* Desktop view */}
      <div className="hidden md:block w-full">
        <Image src={background} alt="Blog Banner" className="w-full h-full" />
      </div>

      {/* Mobile view */}
      <div className="md:hidden w-full">
        <Image
          src={mobileBackground}
          alt="Blog Banner Mobile"
          className="w-full h-full"
        />
      </div>

      <div className="absolute inset-0 flex items-center justify-center">
        <h1 className="text-white text-3xl md:text-5xl font-semibold">
          {title}
        </h1>
      </div>
    </section>
  );
}
