import Banner from "@/components/NutrionPage/Banner";
import { NutrionPageData } from "@/Data/deficiencypage";
import NutritionPage from "@/components/NutrionPage/NutritonPage";

export default function deficiency() {
  const { BannerSection, NutritionalDeficiencySection } = NutrionPageData;

 return (
   <main className="px-4 py-2 md:px-8 lg:px-20 lg:py-16 bg-[#EFFFF9] space-y-10">
     <Banner data={BannerSection} />
     <NutritionPage data={NutritionalDeficiencySection} />
   </main>
 );
}