import { ServicePageData } from "@/types/service";
import ServicesDetailHeroSection from "./sections/template-1/hero-section/ServicesDetailHeroSection";
import SubServicesSection from "./sections/template-1/sub-services-section/ServicesDetailSubServicesSection";
import MultiDescriptionSection from "./sections/template-1/multi-description-section/MultiDescriptionSection";
import ServicesBuildForSection from "./sections/template-1/services-build-for/ServicesBuildForSection";
import ServicesProcessSection from "./sections/template-1/services-process-section/ServicesProcessSection";
import ServicesVideoSection from "./sections/template-1/video-section/ServicesVideoSection";
import ServicesToolsSection from "./sections/template-1/tools-section/ServicesToolsSection";
import TeamEngagaeSection from "./sections/template-1/team-engaged-section/TeamEngagedSection";
import DevServicesSecuritySection from "./sections/template-1/security-section-dev/DevServicesSecuritySection";
import Faq from "./sections/template-1/services-faq/ServicesFaqSection";
import ScrollToTopButton from "../Global/ScrollToTop/ScrollToTopButton";

interface ServiceDetailTemplateProps { service: ServicePageData; }

const ServiceDetailTemplate = ({ service }: ServiceDetailTemplateProps) => {
    return (
        <main>
            <ServicesDetailHeroSection data={service.hero} />
            <MultiDescriptionSection data={service.multidescription}/>
            <SubServicesSection data={service.subServices} />
            <ServicesBuildForSection data={service.servicesBuildFor} />
            <ServicesProcessSection data={service.servicesProcess} />
            <ServicesToolsSection data={service.servicesTools} />
            <TeamEngagaeSection data={service.servicesTeamEngaged} />
            {service.security && <DevServicesSecuritySection data={service.security} />}
            <ServicesVideoSection data={service.servicesVideo} />
            <Faq data={service.servicesFaq} />

            <ScrollToTopButton />
        </main>
  );
};

export default ServiceDetailTemplate;