import Banner from "@/components/blogPage/Banner";
import { BlogPageData } from "@/Data/blogpage";
import SeccondComponet from "@/components/blogPage/SecondComponent";
export default function blog() {
  const { BackgroundSection, SecondSection } = BlogPageData;

  return (
    <main className="px-4 py-2 md:px-8 lg:px-20 lg:py-18 bg-[#EFFFF9] space-y-15">
      <Banner data={BackgroundSection} />
      <SeccondComponet data={SecondSection} />
    </main>
  );
}
