"use client";

import { SubServicesData } from "@/types/service";
import { RoundedChevronCard } from "./RoundedChevronCard";
import "./servicesdetailsubservices.css"

interface SubServicesSectionProps {
    data: SubServicesData;
}


const SubServicesSection = ({ data }: SubServicesSectionProps) => {
    const [c1, c2, c3, c4, c5, c6, c7] = data.cards;

    return (
        <section className="section" style={{ backgroundColor: data.sectionBgColor }}>
            <div className="container">
                <div className="sub-services-text m-auto text-center">
                    <h2 style={{ color: data.titleColor }}>{data.title}</h2>

                    <p className="text-18 text-normal mt-[20px]" style={{ color: data.textColor ?? data.titleColor }} >
                        {data.description}
                    </p>
                </div>

                <div className="sub-services-cards-wrapper sub-services-cards-wrapper-desktop mt-[60px] flex flex-col items-center gap-[20px]">
                    <div className="sub-services-card-row flex gap-[20px]">
                        <RoundedChevronCard
                            variant="notch-left"
                            radius={18}
                            // notchDepth={165}
                            fill={c1.bgColor}
                            className="sub-services-card sub-services-card-1 flex items-center"
                        >
                            <div className="sub-services-card-1-text">
                                <h3 className="font-semibold w-[514px]">{c1.title}</h3>

                                <p className="text-18 font-normal mt-[20px]">
                                    {c1.description}
                                </p>
                            </div>
                        </RoundedChevronCard>

                        <div className="sub-services-card sub-services-card-2 rounded-[20px] rounded-tr-[60px] p-[30px]" style={{ backgroundColor: c2.bgColor }}>
                            <h3 className="font-semibold w-[80%]">{c2.title}</h3>

                            <p className="text-18 font-normal mt-[20px]">
                                {c2.description}
                            </p>
                        </div>
                    </div>

                    <div className="sub-services-card-row flex gap-[20px]">
                        <div className="sub-services-card sub-services-card-3 rounded-[20px] rounded-tl-[60px] p-[30px]" style={{ backgroundColor: c3.bgColor }}>
                            <h3 className="font-semibold w-[80%]">{c3.title}</h3>

                            <p className="text-18 font-normal mt-[20px]">
                                {c3.description}
                            </p>
                        </div>

                        <div className="sub-services-card sub-services-card-4 rounded-[20px] p-[30px]" style={{ backgroundColor: c4.bgColor }}>
                            <h3 className="font-semibold w-[80%]">{c4.title}</h3>

                            <p className="text-18 font-normal mt-[20px]">
                                {c4.description}
                            </p>
                        </div>

                        <div className="sub-services-card sub-services-card-5 rounded-[20px] rounded-br-[60px] p-[30px]" style={{ backgroundColor: c5.bgColor }}>
                            <h3 className="font-semibold w-[80%]">{c5.title}</h3>

                            <p className="text-18 font-normal mt-[20px]">
                                {c5.description}
                            </p>
                        </div>
                    </div>

                    <div className="sub-services-card-row flex gap-[20px]">
                        <div className="sub-services-card sub-services-card-6 rounded-[20px] rounded-bl-[60px] p-[30px]" style={{ backgroundColor: c6.bgColor }}>
                            <h3 className="font-semibold w-[80%]">{c6.title}</h3>

                            <p className="text-18 font-normal mt-[20px]">
                                {c6.description}
                            </p>
                        </div>

                        <RoundedChevronCard
                            variant="arrow-right"
                            radius={18}
                            // notchDepth={180}
                            fill={c7.bgColor}
                            className="sub-services-card sub-services-card-7 flex items-center"
                        >
                            <div className="sub-services-card-7-text">
                                <h3 className="font-semibold w-[320px]">{c7.title}</h3>

                                <p className="text-18 font-normal mt-[20px]">
                                    {c7.description}
                                </p>
                            </div>
                        </RoundedChevronCard>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default SubServicesSection;