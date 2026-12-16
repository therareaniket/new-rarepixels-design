'use client';

import './servicesprocesssection.css'

const ServicesProcessSection = () => {
    return (
        <section className="section" style={{ paddingBottom: 0 }}>
            <div className="container">
                <div className="services-process-title-text w-[1118px] text-center m-auto">
                    <h2 className="font-semibold">Our UI/UX Design Process</h2>
                    <p className="text-18 font-normal mt-[20px]">Eight stages, each building on the one before it, with research completed before design decisions are made. The same process guides every UI/UX engagement, from a single-screen redesign to a full product build. Scope decides how much time each stage takes.</p>
                </div>

                <div className="services-process-card-wrapper w-[100%] flex flex-col items-center mt-[60px] h-[800px] relative ">
                    <div className="services-process-card services-process-card-1 services-process-active w-[1000px] h-[250px] bg-[#F1F2F5] rounded-[20px] py-[30px] px-[92px] flex gap-[20px]">
                        <span className="services-process-number h3 font-semibold ">01</span>

                        <div className="services-process-card-text">
                            <h3 className="">Discovery & Brief</h3>

                            <p className="h6 font-medium  mt-[12px]">Understand the business before designing anything.</p>

                            <p className="text-18 font-normal  mt-[30px]">We discuss your business goals, audience, project requirements and challenges. This gives us a clear brief and a shared direction before the design work begins.</p>
                        </div>
                    </div>

                    <div className="services-process-card services-process-card-2 services-process-active w-[1000px] h-[250px] bg-[#F1F2F5] rounded-[20px] py-[30px] px-[92px] flex gap-[20px]">
                        <span className="services-process-number h3 font-semibold ">02</span>

                        <div className="services-process-card-text">
                            <h3 className="">User Research & Strategy</h3>

                            <p className="h6 font-medium  mt-[12px]">Know your users. Design with purpose.</p>

                            <p className="text-18 font-normal  mt-[30px]">We explore user behaviour, expectations and pain points to understand what people need. These insights help shape a design strategy based on real users, not assumptions.</p>
                        </div>
                    </div>

                    <div className="services-process-card services-process-card-3 services-process-active w-[1000px] h-[250px] bg-[#F1F2F5] rounded-[20px] py-[30px] px-[92px] flex gap-[20px]">
                        <span className="services-process-number h3 font-semibold ">03</span>

                        <div className="services-process-card-text">
                            <h3 className="">Competitor Analysis</h3>

                            <p className="h6 font-medium  mt-[12px]">Learn what&apos;s working. Find room to do better.</p>

                            <p className="text-18 font-normal  mt-[30px]">We study competitors, industry trends and existing digital experiences to identify gaps, opportunities and ways to make your product stand out.</p>
                        </div>
                    </div>

                    <div className="services-process-card services-process-card-4 services-process-active w-[1000px] h-[250px] bg-[#F1F2F5] rounded-[20px] py-[30px] px-[92px] flex gap-[20px]">
                        <span className="services-process-number h3 font-semibold ">04</span>

                        <div className="services-process-card-text">
                            <h3 className="">Information Architecture & Wireframes</h3>

                            <p className="h6 font-medium  mt-[12px]">Get the structure right before the visuals.</p>

                            <p className="text-18 font-normal  mt-[30px]">We organise content, map user journeys and create wireframes to establish how each page, feature and interaction will work before visual design begins.</p>
                        </div>
                    </div>

                    <div className="services-process-card services-process-card-5 services-process-active w-[1000px] h-[250px] bg-[#F1F2F5] rounded-[20px] py-[30px] px-[92px] flex gap-[20px]">
                        <span className="services-process-number h3 font-semibold ">05</span>

                        <div className="services-process-card-text">
                            <h3 className="">Moodboard Design</h3>

                            <p className="h6 font-medium  mt-[12px]">Set the visual direction before bringing it to life.</p>

                            <p className="text-18 font-normal  mt-[30px]">We explore colours, typography, imagery and design references to establish a visual style that reflects your brand and creates a consistent direction.</p>
                        </div>
                    </div>

                    <div className="services-process-card services-process-car6 services-process-active w-[1000px] h-[250px] bg-[#F1F2F5] rounded-[20px] py-[30px] px-[92px] flex gap-[20px]">
                        <span className="services-process-number h3 font-semibold ">06</span>

                        <div className="services-process-card-text">
                            <h3 className=""> UI Design & Prototyping</h3>

                            <p className="h6 font-medium  mt-[12px]">Turn ideas into experiences you can explore.</p>

                            <p className="text-18 font-normal  mt-[30px]">We transform wireframes into detailed screens and interactive prototypes, helping you see how the product will look, feel and respond before development starts.</p>
                        </div>
                    </div>

                    <div className="services-process-card services-process-card-7 services-process-active w-[1000px] h-[250px] bg-[#F1F2F5] rounded-[20px] py-[30px] px-[92px] flex gap-[20px]">
                        <span className="services-process-number h3 font-semibold ">07</span>

                        <div className="services-process-card-text">
                            <h3 className="">Usability Testing & Refinement</h3>

                            <p className="h6 font-medium  mt-[12px]">Test with real users. Improve what matters.</p>

                            <p className="text-18 font-normal  mt-[30px]">We evaluate how easily users navigate and interact with the product, gather feedback and refine areas that need improvement to make the experience smoother.</p>
                        </div>
                    </div>

                    <div className="services-process-card services-process-card-8 services-process-active w-[1000px] h-[250px] bg-[#F1F2F5] rounded-[20px] py-[30px] px-[92px] flex gap-[20px]">
                        <span className="services-process-number h3 font-semibold ">08</span>

                        <div className="services-process-card-text">
                            <h3 className="">Handoff & Design QA</h3>

                            <p className="h6 font-medium  mt-[12px]">Keep the final build true to the design.</p>

                            <p className="text-18 font-normal  mt-[30px]">We prepare organised design files, reusable components and development specifications. We also review the implementation to ensure the finished product matches the approved experience.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default ServicesProcessSection