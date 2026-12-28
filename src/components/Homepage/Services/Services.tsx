"use client";

import "./services.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useRef, useState } from "react";
import ServiceSvg from "@/components/Global/ServiceSvg";

const Services = () => {
    const containerRef = useRef<HTMLElement>(null);
    const [hoverKeys, setHoverKeys] = useState({
        ui: 0,
        web: 0,
        brand: 0,
        social: 0,
    });

    const handleCardHover = (type: keyof typeof hoverKeys) => {
        setHoverKeys((prev) => ({
            ...prev,
            [type]: prev[type] + 1,
        }));
    };

    gsap.registerPlugin(ScrollTrigger);

    useGSAP(() => {
        if (typeof window === "undefined") return;

        const isDesktop = window.innerWidth >= 576;

        if (isDesktop) {
            gsap.fromTo(".serv-card:nth-child(1)", { y: 600, scale: 0.6, rotate: 20 }, {
                y: 0,
                scale: 1,
                rotate: 0,
                duration: 1,
                scrollTrigger: {
                    trigger: ".serv-cards-wrapper",
                    start: () => (window.innerWidth > 1024 ? "top 60%" : "top 150%"),
                    end: () => (window.innerWidth > 1199 ? "top -50%" : "top -20%"),
                    scrub: true,
                },
            });

            gsap.fromTo(".serv-card:nth-child(2)", { y: 1600, scale: 0.6, rotate: -10 }, {
                y: 0,
                scale: 1,
                rotate: 0,
                scrollTrigger: {
                    trigger: ".serv-cards-wrapper",
                    start: () => (window.innerWidth > 1024 ? "top 60%" : "top 150%"),
                    end: () => (window.innerWidth > 1199 ? "top -70%" : "top -40%"),
                    scrub: true,
                },
            });

            gsap.fromTo(".serv-card:nth-child(3)", { y: 3200, scale: 0.6, rotate: 30 }, {
                y: 0,
                scale: 1,
                rotate: 0,
                scrollTrigger: {
                    trigger: ".serv-cards-wrapper",
                    start: () => (window.innerWidth > 1024 ? "top 60%" : "top 150%"),
                    end: () => (window.innerWidth > 1199 ? "top -90%" : "top -60%"),
                    scrub: true,
                },
            });

            gsap.fromTo(".serv-card:nth-child(4)", { y: 4800, scale: 0.6, rotate: -40 }, {
                y: 0,
                scale: 1,
                rotate: 0,
                scrollTrigger: {
                    trigger: ".serv-cards-wrapper",
                    start: () => (window.innerWidth > 1024 ? "top 60%" : "top 150%"),
                    end: () => (window.innerWidth > 1199 ? "top -110%" : "top -80%"),
                    scrub: true,
                },
            });
        } else {
            gsap.fromTo(".serv-card:nth-child(1)", { y: 200, scale: 0.6, rotate: 20 }, {
                y: 0,
                scale: 1,
                rotate: 0,
                duration: 1,
                scrollTrigger: {
                    trigger: ".serv-cards-wrapper",
                    start: "top 80%",
                    end: "top 30%",
                    scrub: true,
                },
            });

            gsap.fromTo(".serv-card:nth-child(2)", { y: 200, scale: 0.6, rotate: -10 }, {
                y: 0,
                scale: 1,
                rotate: 0,
                scrollTrigger: {
                    trigger: ".serv-cards-wrapper",
                    start: "top 50%",
                    end: "top top",
                    scrub: true,
                },
            });

            gsap.fromTo(".serv-card:nth-child(3)", { y: 200, scale: 0.6, rotate: 30 }, {
                y: 0,
                scale: 1,
                rotate: 0,
                scrollTrigger: {
                    trigger: ".serv-cards-wrapper",
                    start: "top 20%",
                    end: "top -30%",
                    scrub: true,
                },
            });

            gsap.fromTo(".serv-card:nth-child(4)", { y: 200, scale: 0.6, rotate: -40 }, {
                y: 0,
                scale: 1,
                rotate: 0,
                scrollTrigger: {
                    trigger: ".serv-cards-wrapper",
                    start: "top -10%",
                    end: "top -60%",
                    scrub: true,
                },
            });
        }

        ScrollTrigger.refresh();
    }, { scope: containerRef });

    return (
        <section className="services" ref={containerRef}>
            <div className="section sticky-wrapper">
                <div className="container">
                    <div className="serv-headings text-center">
                        <h2 className="mb-[20px]">What Businesses Need to Move Forward.</h2>
                        <p className="text-18">Every business wants to earn attention, build trust and stay memorable. The approach may differ, but the goal remains the same.</p>
                        <p className="text-18">From digital experiences and brand identities to technology and social conversations, the right solutions make businesses easier to discover, understand and choose.</p>
                    </div>

                    <div className="serv-cards-wrapper mt-[60px] flex flex-wrap items-center justify-between">
                        {/* Card 1: UI/UX */}
                        <div
                            className="serv-card serv-uiux w-[385px] h-[410px] relative bg-[#E7F3FF] rounded-[20px] p-[30px] cursor-[pointer]"
                            onMouseEnter={() => handleCardHover("ui")}
                        >
                            <div className="card-heading relative z-[2]">
                                <h3 className="font-semibold uppercase mb-[10px]">Clarity</h3>
                                <h4 className="h6">UI/UX Design</h4>
                            </div>

                            <div className="card-subtitles relative z-[2] mt-[30px]">
                                <p className="text-18">People don&apos;t abandon products. They abandon experiences that feel difficult to understand.</p>

                                <p className="text-18 mt-[10px]">Thoughtful design simplifies decisions, removes friction and creates intuitive journeys that take users from curiosity to confidence without second-guessing the next step.</p>
                            </div>

                            <div className="serv-bg-svg absolute inset-0 m-auto z-[1] w-[300px] h-[300px] flex items-center justify-center pointer-events-none">
                                <ServiceSvg key={hoverKeys.ui} type="ui" className="services-ui-ux-svg" />
                            </div>
                        </div>

                        {/* Card 2: Web & App */}
                        <div
                            className="serv-card serv-card-dev w-[385px] h-[410px] relative bg-[#FCFBEE] rounded-[20px] p-[30px] cursor-[pointer]"
                            onMouseEnter={() => handleCardHover("web")}
                        >
                            <div className="card-heading relative z-[2]">
                                <h3 className="font-semibold uppercase mb-[10px]">Momentum</h3>
                                <h4 className="h6">Web & App Development</h4>
                            </div>

                            <div className="card-subtitles relative z-[2] mt-[30px]">
                                <p className="text-18">Growth shouldn&apos;t be limited by the technology behind it.</p>

                                <p className="text-18 mt-[10px]">We build websites and applications that are reliable, scalable, and ready for the opportunities, challenges, and ambitions that come with business growth.</p>
                            </div>

                            <div className="serv-bg-svg absolute inset-0 m-auto z-[1] w-[300px] h-[300px] flex items-center justify-center pointer-events-none">
                                <ServiceSvg key={hoverKeys.web} type="web" className="services-development-svg" />
                            </div>
                        </div>

                        {/* Card 3: Brand Identity */}
                        <div
                            className="serv-card serv-brand-desi w-[385px] h-[410px] relative bg-[#FFF0FA] rounded-[20px] p-[30px] cursor-[pointer]"
                            onMouseEnter={() => handleCardHover("brand")}
                        >
                            <div className="card-heading relative z-[2]">
                                <h3 className="font-semibold uppercase mb-[10px]">Perception</h3>
                                <h4 className="h6">Brand Identity Design</h4>
                            </div>

                            <div className="card-subtitles relative z-[2] mt-[30px]">
                                <p className="text-18">People form opinions long before they become customers.</p>

                                <p className="text-18 mt-[10px]">We create brand identities that communicate credibility, consistency, and confidence from the very first interaction, helping businesses leave a stronger and more lasting impression.</p>
                            </div>

                            <div className="serv-bg-svg absolute inset-0 m-auto z-[1] w-[300px] h-[300px] flex items-center justify-center pointer-events-none">
                                <ServiceSvg key={hoverKeys.brand} type="brand" className="services-brand-identity-svg" />
                            </div>
                        </div>

                        {/* Card 4: Social Media */}
                        <div
                            className="serv-card serv-sm-manage w-[385px] h-[410px] relative bg-[#F2F9F2] rounded-[20px] p-[30px] cursor-[pointer]"
                            onMouseEnter={() => handleCardHover("social")}
                        >
                            <div className="card-heading relative z-[2]">
                                <h3 className="font-semibold uppercase mb-[10px]">Relevance</h3>
                                <h4 className="h6">Social Media Management</h4>
                            </div>

                            <div className="card-subtitles relative z-[2] mt-[30px]">
                                <p className="text-18">Being visible is easy. Staying relevant takes intention.</p>

                                <p className="text-18 mt-[10px]">We help brands stay worth remembering with content strategies built around your specific voice, your audience&apos;s behavior, and the platforms where they actually spend their time.</p>
                            </div>

                            <div className="serv-bg-svg absolute inset-0 m-auto z-[1] w-[300px] h-[300px] flex items-center justify-center pointer-events-none">
                                <ServiceSvg key={hoverKeys.social} type="social" className="serv-sm-management" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Services;