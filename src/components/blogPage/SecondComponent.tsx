import Image, { StaticImageData } from "next/image";
import Link from "next/link";

interface ButtonLinkType {
  title: string;
  description: string;
  image: StaticImageData;
  mobileimage: StaticImageData;
}

interface CardType {
  id: number;
  slug: string;
  image: StaticImageData;
  date: string;
  title: string;
  buttonLabel: string;
  buttonLink: ButtonLinkType;
}

interface SeccondComponetProps {
  data: {
    cards: CardType[];
  };
}

export default function SeccondComponet({ data }: SeccondComponetProps) {
  const { cards } = data;

  return (
    <section className="w-full">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 lg:gap-10">
        {cards.map(({ id, slug, image, date, title, buttonLabel }) => (
          <Link
            href={`/blogs/${slug}`}
            key={id}
            className="bg-white rounded-xl shadow-md overflow-hidden flex flex-col transition-transform hover:scale-[1.01]"
          >
            <div className="relative w-full aspect-[4/3]">
              <Image
                src={image}
                alt={title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100w, (max-width: 1024px) 50vw, 33vw"
              />
            </div>
            <div className="p-4 sm:p-5 md:p-6 flex flex-col gap-2 flex-1">
              <p className="text-xs sm:text-sm text-[#8F8F8F]">{date}</p>
              <h3 className="text-base sm:text-lg md:text-xl font-semibold text-[#121212] leading-snug">
                {title}
              </h3>

              <span className="text-[#289976] font-medium mt-auto inline-flex items-center gap-1 hover:underline text-sm sm:text-base">
                {buttonLabel}
                <svg
                  className="w-4 h-4 mt-0.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17 8l4 4m0 0l-4 4m4 -4H3"
                  ></path>
                </svg>
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
