import { ServicePageData } from "@/types/service";
import ServicesDetailHeroSection from "./sections/template-1/hero-section/ServicesDetailHeroSection";

interface ServiceDetailTemplateProps { service: ServicePageData; }

const ServiceDetailTemplate = ({ service }: ServiceDetailTemplateProps) => {
    return (
        <main>
            <ServicesDetailHeroSection data={service.hero} />
            {/* Section 2, Section 3, etc. will stack right below here */}
        </main>
  );
};

export default ServiceDetailTemplate;