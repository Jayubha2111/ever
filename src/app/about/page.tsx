import AboutUsBanner from "@/components/AboutUsPage/AboutUsBanner";
import AboutUsWelcome from "@/components/AboutUsPage/AboutUsWelcome";
// import BelowWelcomeImage from "@/components/AboutUsPage/BelowWelcomeImage";
import { AboutUsPageData } from "@/Data/aboutuspage";
import VisionMissionSection from "@/components/AboutUsPage/VisionMissionSection";
import AboutUsSectionFour from "@/components/AboutUsPage/AboutUsSectionFour";
import AboutUsSectionFive from "@/components/AboutUsPage/AboutUsSectionFive";

export default function  AboutPage() {
    const { BannerSection, WelcomeSection, ImageSection  } = AboutUsPageData
    return (
      <main className="px-4 py-2 md:px-8 lg:px-20 lg:py-16 bg-[#EFFFF9] space-y-5">
        <AboutUsBanner data={BannerSection} />
        <AboutUsWelcome data={WelcomeSection} />
        {/* <BelowWelcomeImage data={ImageSection} /> */}
        <VisionMissionSection />
        <AboutUsSectionFour />
        <AboutUsSectionFive data={AboutUsPageData.SectionFive} />
      </main>
    );
}