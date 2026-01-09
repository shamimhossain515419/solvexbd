import AboutSection from "@/components/pages/home/AboutSection";
import ClientSection from "@/components/pages/home/ClientSection";
import ContactSection from "@/components/pages/home/ContactSection";
import Footer from "@/components/pages/home/Footer";
import HeroSection from "@/components/pages/home/HeroSection";
import ServicesSection from "@/components/pages/home/ServicesSection";
import TechnologyStack from "@/components/pages/home/TechnologyStack";
import WhyChooseUs from "@/components/pages/home/WhyChooseUs";

export default function Home() {
  return (
    <div className="">
     <div>
      <HeroSection />
        <AboutSection/>
       <ServicesSection />
       <WhyChooseUs/>
       <TechnologyStack/>
       <ClientSection/>
       <ContactSection/>
       <Footer/>
    
    </div>
    </div>
  );
}
