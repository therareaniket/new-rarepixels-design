import InterfaceDesign from "@/components/ServicesDetailpage/InterfaceDesignSection/InterfaceDesign";
import Faq from "@/components/ServicesDetailpage/ServicesDetailFaq/Faq";
import ServicesForSection from "@/components/ServicesDetailpage/ServicesForSection/ServicesForSection";
import ServicesProcessSection from "@/components/ServicesDetailpage/ServicesProcessSection/ServicesProcessSection";
import SubServicesSection from "@/components/ServicesDetailpage/SubServicesSection/SubServicesSection";
import UiUxDesignpage from "@/components/ServicesDetailpage/ServicesHeroSection/ServicesDetailHeroSection";
import UiUxProjectSection from "@/components/ServicesDetailpage/UIUXProjectSection/UiUxProjectSection";
import WhatUIUXDesignCovers from "@/components/ServicesDetailpage/WhatUiUxDesignCovers/WhatUIUXDesignCovers";
import ServicesDetailHeroSection from "@/components/ServicesDetailpage/ServicesHeroSection/ServicesDetailHeroSection";


export default function UiUxDesign() {
    return(
        <>
            <ServicesDetailHeroSection />
            <InterfaceDesign />
            <WhatUIUXDesignCovers />
            <SubServicesSection />
            <ServicesForSection />
            <ServicesProcessSection />
            <UiUxProjectSection />
            <Faq />
        </>
    );
}