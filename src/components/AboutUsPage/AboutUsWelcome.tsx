'use client'

interface WelcomeSectionProps {
  data: {
    title: string;
    highlight: string;
    description: string[];
  };
}

export default function Welcome({ data }: WelcomeSectionProps) {
  const { title, highlight, description } = data;


return (
  <section className="space-y-4 md:space-y-1 lg:space-y-5 text-[#909090] mt-6 md:mt-10 lg:mt-15">
    {/* Title */}
    <h2 className="md:w-full text-3xl md:text-5xl lg:text-5xl font-bold text-[#121212]">
      {title} <span className="text-[#289976]">{highlight}</span>
    </h2>

    {/* Description */}
    <div className="space-y-4 md:space-y-8 text-sm md:text-base leading-relaxed md:leading-7">
      {description.map((paragraph, index) => (
        <p key={index}>{paragraph}</p>
      ))}
    </div>
  </section>
);
}
