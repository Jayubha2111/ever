import Image, { StaticImageData } from "next/image";

interface BannerSectionProps {
  hello: {
    banner: StaticImageData;
    mobileBanner: StaticImageData;
  };
}

export default function BannerComponent({ hello }: BannerSectionProps) {
  return (
    <section className="relative w-full mt-22">
      {/* Desktop Banner */}
      <div className="hidden md:block w-full relative group">
        <Image
          src={hello.banner}
          alt="Desktop Banner"
          className="w-full h-auto transition-transform duration-700 group-hover:scale-105"
          placeholder="blur"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <div className="absolute bottom-8 left-8 text-white">
            <span className="inline-block px-4 py-2 bg-[--primary] rounded-full text-sm font-medium mb-4">
              New Collection
            </span>
            <h2 className="text-5xl font-bold">Premium Health Solutions</h2>
          </div>
        </div>
      </div>

      {/* Mobile Banner */}
      <div className="md:hidden w-full relative group">
        <Image
          src={hello.mobileBanner}
          alt="Mobile Banner"
          className="w-full h-auto transition-transform duration-700"
          placeholder="blur"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent">
          <div className="absolute bottom-6 left-6 right-6 text-white">
            <span className="inline-block px-3 py-1 bg-[--primary] rounded-full text-xs font-medium mb-3">
              New Collection
            </span>
            <h2 className="text-3xl font-bold">Premium Health Solutions</h2>
          </div>
        </div>
      </div>
    </section>
  );
}
