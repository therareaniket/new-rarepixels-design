"use client";

import "./subservicessection.css";
import { RoundedChevronCard } from "./RoundedChevronCard";

const SubServicesSection = () => {
    return (
        <section className="section bg-[#061651]">
            <div className="container">
                <div className="sub-services-text text-[#fff] m-auto text-center">
                    <h2>Seven Disciplines. One Connected Design Approach.</h2>

                    <p className="text-18 text-normal mt-[20px]">
                        From understanding your users to refining every detail, each discipline plays a role in creating digital experiences that look right, work smoothly and serve a clear purpose.
                    </p>
                </div>

                <div className="sub-services-cards-wrapper sub-services-cards-wrapper-desktop mt-[60px] flex flex-col items-center gap-[30px]">
                    <div className="sub-services-card-row flex gap-[30px]">
                        <RoundedChevronCard
                            variant="notch-left"
                            radius={18}
                            // notchDepth={165}
                            className="sub-services-card sub-services-card-1 flex items-center"
                        >
                            <div className="sub-services-card-1-text">
                                <h3 className="font-semibold w-[514px]">Experience Strategy &amp; Research</h3>

                                <p className="text-18 font-normal mt-[20px]">
                                    Before we design anything, we need to understand who we&apos;re designing for. We study user behaviour, business goals, audience needs and existing challenges to find the right direction. Because better design decisions start with better questions.
                                </p>
                            </div>
                        </RoundedChevronCard>

                        <div className="sub-services-card sub-services-card-2 rounded-[20px] rounded-tr-[60px] bg-[#FFFFFF] p-[30px]">
                            <h3 className="font-semibold w-[80%]">Website Design</h3>

                            <p className="text-18 font-normal mt-[20px]">
                                Your website should do more than make a good first impression. We create purposeful layouts, clear navigation and engaging visual experiences that help visitors find what they need and take the next step.
                            </p>
                        </div>
                    </div>

                    <div className="sub-services-card-row flex gap-[30px]">
                        <div className="sub-services-card sub-services-card-3 rounded-[20px] rounded-tl-[60px] bg-[#D3E9FF] p-[30px]">
                            <h3 className="font-semibold w-[80%]">Product &amp; App Design</h3>

                            <p className="text-18 font-normal mt-[20px]">
                                From the first idea to the final screen, we design digital products around the people who use them. Whether it&apos;s a web application, mobile app or complex platform, every feature and interaction has a reason to be there.
                            </p>
                        </div>

                        <div className="sub-services-card sub-services-card-4 rounded-[20px] bg-[#FFFFFF] p-[30px]">
                            <h3 className="font-semibold w-[80%]">Prototype &amp; Validation</h3>

                            <p className="text-18 font-normal mt-[20px]">
                                An idea might look great on paper, but does it work in practice? We turn concepts into interactive prototypes, test them with real users and identify what needs improvement before development begins.
                            </p>
                        </div>

                        <div className="sub-services-card sub-services-card-5 rounded-[20px] rounded-br-[60px] bg-[#D3E9FF] p-[30px]">
                            <h3 className="font-semibold w-[80%]">Design Systems</h3>

                            <p className="text-18 font-normal mt-[20px]">
                                Consistency shouldn&apos;t depend on who is designing the next screen. We build organised design systems with reusable components, visual guidelines and interaction patterns that keep products consistent and easier to scale.
                            </p>
                        </div>
                    </div>

                    <div className="sub-services-card-row flex gap-[30px]">
                        <div className="sub-services-card sub-services-card-6 rounded-[20px] rounded-bl-[60px] bg-[#FFFFFF] p-[30px]">
                            <h3 className="font-semibold w-[80%]">Interface Design</h3>

                            <p className="text-18 font-normal mt-[20px]">
                                Every screen has a job to do. We bring together typography, colours, layouts and visual elements to create clear, engaging experiences that feel intuitive and stay consistent with your brand.
                            </p>
                        </div>

                        <RoundedChevronCard
                            variant="arrow-right"
                            radius={18}
                            // notchDepth={180}
                            className="sub-services-card sub-services-card-7 flex items-center"
                        >
                            <div className="sub-services-card-7-text">
                                <h3 className="font-semibold w-[320px]">Interaction &amp; Motion Design</h3>

                                <p className="text-18 font-normal mt-[20px]">
                                    The little things make a big difference. From subtle transitions to meaningful animations, we use motion to guide attention, provide feedback and make digital experiences feel more responsive and alive.
                                </p>
                            </div>
                        </RoundedChevronCard>
                    </div>
                </div>

                <div className="sub-services-cards-wrapper sub-services-cards-wrapper-mobile hidden mt-[60px] flex flex-col items-center gap-[30px]">
                    <div className="sub-services-card-row flex gap-[30px]">
                        <RoundedChevronCard variant="notch-left" radius={18} className="sub-services-card sub-services-card-1 flex items-center" >
                            <div className="sub-services-card-1-text">
                                <h3 className="font-semibold w-[514px]">Experience Strategy &amp; Research</h3>

                                <p className="text-18 font-normal mt-[20px]">
                                    Before we design anything, we need to understand who we&apos;re designing for. We study user behaviour, business goals, audience needs and existing challenges to find the right direction. Because better design decisions start with better questions.
                                </p>
                            </div>
                        </RoundedChevronCard>

                        <div className="sub-services-card sub-services-card-2 rounded-[20px] rounded-tr-[60px] bg-[#F8F8FA] p-[30px]">
                            <h3 className="font-semibold w-[80%]">Website Design</h3>

                            <p className="text-18 font-normal mt-[20px]">
                                Your website should do more than make a good first impression. We create purposeful layouts, clear navigation and engaging visual experiences that help visitors find what they need and take the next step.
                            </p>
                        </div>
                    </div>

                    <div className="sub-services-card-row flex gap-[30px]">
                        <div className="sub-services-card sub-services-card-3 rounded-[20px] rounded-tl-[60px] bg-[#ACB1C5] p-[30px]">
                            <h3 className="font-semibold w-[80%]">Product &amp; App Design</h3>

                            <p className="text-18 font-normal mt-[20px]">
                                From the first idea to the final screen, we design digital products around the people who use them. Whether it&apos;s a web application, mobile app or complex platform, every feature and interaction has a reason to be there.
                            </p>
                        </div>

                        <div className="sub-services-card sub-services-card-4 rounded-[20px] bg-[#F8F8FA] p-[30px]">
                            <h3 className="font-semibold w-[80%]">Prototype &amp; Validation</h3>

                            <p className="text-18 font-normal mt-[20px]">
                                An idea might look great on paper, but does it work in practice? We turn concepts into interactive prototypes, test them with real users and identify what needs improvement before development begins.
                            </p>
                        </div>
                    </div>

                    <div className="sub-services-card-row flex gap-[30px]">
                        <div className="sub-services-card sub-services-card-5 rounded-[20px] rounded-br-[60px] bg-[#ACB1C5] p-[30px]">
                            <h3 className="font-semibold w-[80%]">Design Systems</h3>

                            <p className="text-18 font-normal mt-[20px]">
                                Consistency shouldn&apos;t depend on who is designing the next screen. We build organised design systems with reusable components, visual guidelines and interaction patterns that keep products consistent and easier to scale.
                            </p>
                        </div>

                        <div className="sub-services-card sub-services-card-6 rounded-[20px] rounded-bl-[60px] bg-[#F8F8FA] p-[30px]">
                            <h3 className="font-semibold w-[80%]">Interface Design</h3>

                            <p className="text-18 font-normal mt-[20px]">
                                Every screen has a job to do. We bring together typography, colours, layouts and visual elements to create clear, engaging experiences that feel intuitive and stay consistent with your brand.
                            </p>
                        </div>
                    </div>

                    <div className="sub-services-card-row gap-[30px]">
                        <RoundedChevronCard variant="arrow-right" radius={18} className="sub-services-card sub-services-card-7 flex items-center" >
                            <div className="sub-services-card-7-text">
                                <h3 className="font-semibold w-[320px]">Interaction &amp; Motion Design</h3>

                                <p className="text-18 font-normal mt-[20px]">
                                    The little things make a big difference. From subtle transitions to meaningful animations, we use motion to guide attention, provide feedback and make digital experiences feel more responsive and alive.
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