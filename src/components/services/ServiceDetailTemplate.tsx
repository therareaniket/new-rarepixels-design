"use client";

import { useMemo } from "react";
import { ServicePageData } from "@/types/service";
import { servicesList } from "@/data/services";
import { useScrollElementJourney, JourneyStep } from "@/hooks/useScrollElementJourney";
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
import NextServicesPopup from "./next-service-popup/NextServicesPopup";

interface ServiceDetailTemplateProps {
    service: ServicePageData;
}

const ServiceDetailTemplate = ({ service }: ServiceDetailTemplateProps) => {
const journeySteps = useMemo<JourneyStep[]>(() => [
    { section: ".services-detail-hero-wrapper", marker: ".marker-hero", zIndex: 5, opacity: 1 },
    { section: ".service-multidescription", marker: ".marker-desc", zIndex: 20, opacity: 0.6 },
    { section: ".service-subservices", marker: ".marker-subservices", zIndex: 1, opacity: 0.6 },
    { section: ".service-buildfor", marker: ".marker-buildfor", zIndex: 1, opacity: 0.7 },
    { section: ".service-process", marker: ".marker-process", zIndex: 1, opacity: 0.3 },
    { section: ".services-tools-section", marker: ".marker-tools", zIndex: 1, opacity: 0.3 },
    { section: ".service-team-model-section", marker: ".marker-model", zIndex: 1, opacity: 0.9 },
    { section: ".service-security-section", marker: ".marker-security", zIndex: 1, opacity: 0.6 },
    { section: ".services-video-section", marker: ".marker-video", zIndex: 1, opacity: 0.3 },
], []);

    useScrollElementJourney(".journey-element", journeySteps);

    return (
        <main key={service.slug} className={`service-page-${service.slug}`}>
            <ServicesDetailHeroSection data={service.hero} />
            <MultiDescriptionSection data={service.multidescription} />
            <SubServicesSection data={service.subServices} />
            <ServicesBuildForSection data={service.servicesBuildFor} />
            <ServicesProcessSection data={service.servicesProcess} />
            <ServicesToolsSection data={service.servicesTools} />
            <TeamEngagaeSection data={service.servicesTeamEngaged} />
            {service.security && <DevServicesSecuritySection data={service.security} />}
            <div id="video-section">
                <ServicesVideoSection data={service.servicesVideo} />
            </div>
            <NextServicesPopup currentSlug={service.slug} services={servicesList} basePath="/services" targetId="video-section" />
            <Faq data={service.servicesFaq} />
        </main>
    );
};

export default ServiceDetailTemplate;