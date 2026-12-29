"use client";

import { ServiceHeroData } from "@/types/service";
import "./servicesdetailhero.css";

interface ServicesDetailHeroSectionProps {
  data: ServiceHeroData;
}

const ServicesDetailHeroSection = ({ data }: ServicesDetailHeroSectionProps) => {
  return (
    <section
      id="first-section"
      className="services-detail-hero-wrapper h-[700px] mt-[68px] relative"
    >
      <div className="journey-marker marker-hero" aria-hidden="true" />

      <div className="services-hero-bg-svg absolute z-[-1] w-[100%] h-[100%] object-contain overflow-hidden">
        {data.backgroundSvg}
      </div>

      <div className="container">
        <div className="servies-detail-hero-title w-[1200] text-center m-auto pt-[80px]">
          <h1 className="font-black text-90" style={{ color: data.headingColor }}>
            {data.title}
          </h1>
        </div>

        <div className="services-detailsub-paragraph services-detailsub-paragraph-for-tablet w-[416px] hidden">
          <p className="text-18" style={{ color: data.textColor }}>
            {data.description}
          </p>
        </div>

        <div
          className="services-detail-element-art-board w-[400px] h-[400px] m-auto relative z-[5] flex justify-center journey-element"
          aria-hidden="true"
        >
          {data.artboardSvg}
        </div>

        <div className="services-detailsub-paragraph services-detailsub-paragraph-for-desktop w-[416px] absolute right-[160] bottom-[188]">
          <p className="text-18" style={{ color: data.textColor }}>
            {data.description}
          </p>
        </div>

        <div className="services-detail-heromasktext absolute z-[0] bottom-[29px] whitespace-nowrap">
          <span className="font-[900]" style={{ color: data.watermarkColor }}>
            {data.watermarkText}
          </span>
        </div>
      </div>
    </section>
  );
};

export default ServicesDetailHeroSection;