import BannerComponent from "@/components/HomePage/BannerComponent";
import Welcome from "@/components/HomePage/welcome";
import DifferentComponent from "@/components/HomePage/differentComponent";
import DifferentSectionSec from "@/components/HomePage/differentComponentSec";
import OurlatestSection from "@/components/HomePage/ourlatestSection";
import { HomePageData } from "@/Data/homepage";

export default function Home() {
 const { BannerSection ,EverVitalSection, OurLatestSection, DifferentSectionSecondChild, DifferentSectionFirstChild  } =  HomePageData
  return (
    <main>
       <BannerComponent hello={BannerSection} />
      <Welcome  data={EverVitalSection} />
      <DifferentComponent  data={DifferentSectionFirstChild} />
      <DifferentSectionSec data={DifferentSectionSecondChild}  />
      <OurlatestSection data={OurLatestSection} />
    </main>
  );
}
