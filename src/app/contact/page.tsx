import ContactUsPage from "@/components/ContactUsPage/ContactUsPage";
import { ContactUsPageData } from "@/Data/contactuspage";



export default function ContactPage() {
const { ContentSection } = ContactUsPageData
 
return (
  <main className="px-4 md:px-8 lg:px-30 py-18 bg-[#EFFFF9]">
    <ContactUsPage data={ContentSection} />;
  </main>
);

}
