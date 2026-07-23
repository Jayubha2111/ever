import Image from "next/image";
import Link from "next/link";
import { StaticImageData } from "next/image";

interface CardType {
  image: StaticImageData;
  date: string;
  title: string;
  buttonLabel: string;
  buttonLink: string;  // ⭐ MAIN LINK
}

interface OurLatestSectionProps {
  data: {
    title: string;
    cards: CardType[];
  };
}

export default function OurLatestSection({ data }: OurLatestSectionProps) {
  const { title, cards } = data;

  return (
    <section className="w-full bg-[#EBFAF4] px-4 sm:px-6 py-20 sm:py-24 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-96 h-96 bg-[--primary]/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-[--secondary]/5 rounded-full blur-3xl"></div>
      </div>

      <div className="w-full relative z-10">
        {/* Section Title */}
        <div className="mb-16">
          <h2 className="text-3xl sm:text-5xl font-bold text-[#111827] relative inline-block">
            {title.split(" ").slice(0, 2).join(" ")}{" "}
            <span className="text-[--primary] relative">
              {title.split(" ").slice(2).join(" ")}
              <span className="absolute -bottom-2 left-0 w-20 h-1 bg-[--primary]/30 rounded-full"></span>
            </span>
          </h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {cards.map((card, index) => (
            <Link
              href={card.buttonLink}     // ⭐ FULL CARD CLICKABLE
              key={index}
              className="group glass-card relative bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              {/* IMAGE + TEXT */}
              <div className="relative overflow-hidden">
                <Image
                  src={card.image}
                  alt={card.title}
                  width={500}
                  height={300}
                  className="w-full h-64 sm:h-72 object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>

              <div className="p-6 flex-1">
                <p className="text-sm font-medium text-[#289976] mb-3 group-hover:text-[--primary-dark] transition-colors">
                  {card.date}
                </p>
                <h3 className="text-lg sm:text-xl font-semibold text-[#111827] leading-snug line-clamp-2 group-hover:text-[--primary] transition-colors">
                  {card.title}
                </h3>
              </div>

              {/* READ MORE (Not a Link – click handled by card) */}
              <div className="px-6 pb-6 relative">
                <div className="h-0.5 w-16 bg-[--primary] rounded-full transition-all duration-500 group-hover:w-24"></div>
                <span className="text-[--primary] font-semibold inline-flex items-center gap-2 text-base mt-3 group-hover:gap-3 transition-all">
                  {card.buttonLabel}
                  <span className="text-xl transition-transform duration-300 group-hover:translate-x-1">→</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
