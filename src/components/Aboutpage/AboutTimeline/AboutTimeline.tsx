"use client"

import "./aboutTimeline.css"
import Image from "next/image";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export default function AboutTimeline() {

    // useGSAP(() => {
    //     if (typeof window === "undefined") return;
    //     const CARD_SLIDER_QUERY = "(max-width: 767px), (min-width: 768px) and (max-width: 1024px) and (min-height: 771px)";
    //     const DESKTOP_QUERY = "(min-width: 1025px), (min-width: 768px) and (max-width: 1024px) and (max-height: 770px)";
    //     const mm = gsap.matchMedia();

    //     mm.add(CARD_SLIDER_QUERY, () => {
    //         const card2025 = document.querySelector<HTMLElement>(".year-description-tablet .year-detail-info-2025");
    //         const card2026 = document.querySelector<HTMLElement>(".year-description-tablet .year-detail-info-2026");
    //         const year2024 = document.querySelector<HTMLElement>(".year-description-tablet .timeline-year-title-2024 > span:first-child");
    //         const year2025 = document.querySelector<HTMLElement>(".year-description-tablet .timeline-year-title-2025 > span:first-child");
    //         const year2026 = document.querySelector<HTMLElement>(".year-description-tablet .timeline-year-title-2026 > span:first-child");
    //         if (!card2025 || !card2026 || !year2024 || !year2025 || !year2026) {
    //             return;
    //         }
    //         gsap.set([card2025, card2026], { xPercent: -120, x: 0 });
    //         gsap.set([year2024, year2025, year2026], { x: 0 });

    //         const getYearEndPosition = (year: HTMLElement) => {
    //             const title = year.parentElement;
    //             if (!title) return 0;
    //             return Math.max(0, title.clientWidth - year.offsetWidth);
    //         };

    //         const tl = gsap.timeline({
    //             defaults: { ease: "none" },

    //             scrollTrigger: {
    //                 trigger: ".timeline-section",
    //                 start: "top top",
    //                 end: "bottom bottom",
    //                 scrub: 2,
    //                 invalidateOnRefresh: true,
    //                 snap: { snapTo: "labelsDirectional", duration: 0.8, delay: 0 },
    //             },
    //         });

    //         tl.addLabel("first")
    //             .to(card2025, { xPercent: 0, duration: 1 })
    //             .to(year2024, { x: () => getYearEndPosition(year2024), duration: 0.8 }, "<")
    //             .addLabel("second")

    //             .to(card2026, { xPercent: 0, duration: 1 })
    //             .to(year2025, { x: () => getYearEndPosition(year2025), duration: 0.8 }, "<")

    //             .addLabel("third");

    //         tl.to({}, { duration: 0.5 });

    //         return () => {
    //             tl.scrollTrigger?.kill();
    //             tl.kill();
    //         };
    //     });

    //     mm.add(DESKTOP_QUERY, () => {
    //         const screenWidth = window.innerWidth;
    //         const dotPosition = screenWidth < 840 ? "400px" : screenWidth < 1200 ? "450px" : screenWidth < 1440 ? "400px" : "500px";

    //         const yearFontSize = screenWidth < 576 ? "26px" : "34px";
    //         const yearFontSizeActive = screenWidth < 576 ? "40px" : "64px";
    //         gsap.set(".years-dot", { right: "100%", fontSize: yearFontSize, color: "rgba(253, 253, 253, 0.2)" });
    //         gsap.set(".the-dot", { backgroundColor: "#363E5E" });
    //         gsap.set(` .year-description-desktop .year-detail-info .h4, .year-description-desktop .details-info-text img, .year-description-desktop .details-info-text p `, { opacity: 0, scale: 0.5 });

    //         // FOR TIMELINE OF YEAR 2024
    //         gsap.to(".years-dot-2024",
    //             {
    //                 right: dotPosition,
    //                 fontSize: yearFontSizeActive,
    //                 color: "rgba(253, 253, 253, 1)",
    //                 duration: 1,
    //                 scrollTrigger: {
    //                     trigger: ".timeline-section",
    //                     start: "top top",
    //                     end: "top -60%",
    //                     scrub: 1,
    //                 }
    //             }
    //         )

    //         gsap.to(".years-dot-2024 .the-dot",
    //             {
    //                 backgroundColor: "#ED0180",
    //                 duration: 1,
    //                 scrollTrigger: {
    //                     trigger: ".timeline-section",
    //                     start: "top top",
    //                     end: "top -60%",
    //                     scrub: 1,
    //                 }
    //             }
    //         )

    //         gsap.fromTo(".year-detail-info-2024 .h4, .year-detail-info-2024 .details-info-text img, .year-detail-info-2024 .details-info-text p",
    //             { scale: 0.5, opacity: 0 },
    //             {
    //                 scale: 1,
    //                 opacity: 1,
    //                 ease: "power3.out",
    //                 duration: 1,
    //                 scrollTrigger: {
    //                     trigger: ".timeline-section",
    //                     start: "top -40%",
    //                     end: "top -60%",
    //                     scrub: 1,
    //                 }
    //             }
    //         )

    //         gsap.to({}, { duration: 3 });

    //         // FOR TIMELINE OF YEAR 2025
    //         gsap.to(".years-dot-2025",
    //             {
    //                 right: dotPosition,
    //                 fontSize: yearFontSizeActive,
    //                 color: "rgba(253, 253, 253, 1)",
    //                 duration: 1,
    //                 scrollTrigger: {
    //                     trigger: ".timeline-section",
    //                     start: "top -70%",
    //                     end: "top -130%",
    //                     scrub: 1,
    //                 }
    //             }
    //         )

    //         gsap.to(".years-dot-2025 .the-dot",
    //             {
    //                 backgroundColor: "#ED0180",
    //                 duration: 1,
    //                 scrollTrigger: {
    //                     trigger: ".timeline-section",
    //                     start: "top -70%",
    //                     end: "top -130%",
    //                     scrub: 1,
    //                 }
    //             }
    //         )

    //         gsap.to(".years-dot-2024",
    //             {
    //                 opacity: 0,
    //                 scrollTrigger: {
    //                     trigger: ".timeline-section",
    //                     start: "top -80%",
    //                     end: "top -100%",
    //                     scrub: 1,
    //                 }
    //             }
    //         )

    //         gsap.fromTo(".year-detail-info-2024 .h4, .year-detail-info-2024 .details-info-text img, .year-detail-info-2024 .details-info-text p",
    //             { scale: 1 },
    //             {
    //                 scale: 0.5,
    //                 opacity: 0,
    //                 ease: "power3.out",
    //                 duration: 1,
    //                 scrollTrigger: {
    //                     trigger: ".timeline-section",
    //                     start: "top -80%",
    //                     end: "top -100%",
    //                     scrub: 1,
    //                 }
    //             }
    //         )

    //         gsap.fromTo(".year-detail-info-2025 .h4, .year-detail-info-2025 .details-info-text img, .year-detail-info-2025 .details-info-text p",
    //             { scale: 0.5, opacity: 0 },
    //             {
    //                 scale: 1,
    //                 opacity: 1,
    //                 ease: "power3.out",
    //                 duration: 1,
    //                 scrollTrigger: {
    //                     trigger: ".timeline-section",
    //                     start: "top -110%",
    //                     end: "top -130%",
    //                     scrub: 1,
    //                 }
    //             }
    //         )

    //         gsap.to({}, { duration: 3 });

    //         // FOR TIMELINE OF YEAR 2026
    //         gsap.to(".years-dot-2026",
    //             {
    //                 right: dotPosition,
    //                 fontSize: yearFontSizeActive,
    //                 color: "rgba(253, 253, 253, 1)",
    //                 duration: 1,
    //                 scrollTrigger: {
    //                     trigger: ".timeline-section",
    //                     start: "top -140%",
    //                     end: "top -200%",
    //                     scrub: 1,
    //                 }
    //             }
    //         )

    //         gsap.to(".years-dot-2026 .the-dot",
    //             {
    //                 backgroundColor: "#ED0180",
    //                 duration: 1,
    //                 scrollTrigger: {
    //                     trigger: ".timeline-section",
    //                     start: "top -140%",
    //                     end: "top -200%",
    //                     scrub: 1,
    //                 }
    //             }
    //         )

    //         gsap.to(".years-dot-2025",
    //             {
    //                 opacity: 0,
    //                 scrollTrigger: {
    //                     trigger: ".timeline-section",
    //                     start: "top -140%",
    //                     end: "top -160%",
    //                     scrub: 1,
    //                 }
    //             }
    //         )

    //         gsap.fromTo(".year-detail-info-2025 .h4, .year-detail-info-2025 .details-info-text img, .year-detail-info-2025 .details-info-text p",
    //             { scale: 1 },
    //             {
    //                 scale: 0.5,
    //                 opacity: 0,
    //                 ease: "power3.out",
    //                 duration: 1,
    //                 scrollTrigger: {
    //                     trigger: ".timeline-section",
    //                     start: "top -140%",
    //                     end: "top -160%",
    //                     scrub: 1,
    //                 }
    //             }
    //         )

    //         gsap.fromTo(".year-detail-info-2026 .h4, .year-detail-info-2026 .details-info-text img, .year-detail-info-2026 .details-info-text p",
    //             { scale: 0.5, opacity: 0 },
    //             {
    //                 scale: 1,
    //                 opacity: 1,
    //                 ease: "power3.out",
    //                 duration: 1,
    //                 scrollTrigger: {
    //                     trigger: ".timeline-section",
    //                     start: "top -180%",
    //                     end: "top -200%",
    //                     scrub: 1,
    //                 }
    //             }
    //         )
    //     });

    //     const onLoad = () => ScrollTrigger.refresh();
    //     window.addEventListener("load", onLoad);
    //     const timer = setTimeout(() => { ScrollTrigger.refresh(); }, 300);

    //     return () => {
    //         window.removeEventListener("load", onLoad);
    //         clearTimeout(timer);
    //         mm.revert();
    //     };
    // });


    useGSAP(() => {
        if (typeof window === "undefined") return;

        // ADDED: Reset stale scroll position from the previous page before ScrollTrigger initializes
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
        ScrollTrigger.clearScrollMemory();

        const CARD_SLIDER_QUERY = "(max-width: 767px), (min-width: 768px) and (max-width: 1024px) and (min-height: 771px)";
        const DESKTOP_QUERY = "(min-width: 1025px), (min-width: 768px) and (max-width: 1024px) and (max-height: 770px)";

        const mm = gsap.matchMedia();

        mm.add(CARD_SLIDER_QUERY, () => {
            const card2025 = document.querySelector<HTMLElement>(".year-description-tablet .year-detail-info-2025");
            const card2026 = document.querySelector<HTMLElement>(".year-description-tablet .year-detail-info-2026");
            const year2024 = document.querySelector<HTMLElement>(".year-description-tablet .timeline-year-title-2024 > span:first-child");
            const year2025 = document.querySelector<HTMLElement>(".year-description-tablet .timeline-year-title-2025 > span:first-child");
            const year2026 = document.querySelector<HTMLElement>(".year-description-tablet .timeline-year-title-2026 > span:first-child");
            if (!card2025 || !card2026 || !year2024 || !year2025 || !year2026) {
                return;
            }
            gsap.set([card2025, card2026], { xPercent: -120, x: 0 });
            gsap.set([year2024, year2025, year2026], { x: 0 });

            const getYearEndPosition = (year: HTMLElement) => {
                const title = year.parentElement;
                if (!title) return 0;
                return Math.max(0, title.clientWidth - year.offsetWidth);
            };

            const tl = gsap.timeline({
                defaults: { ease: "none" },

                scrollTrigger: {
                    trigger: ".timeline-section",
                    start: "top top",
                    end: "bottom bottom",
                    scrub: 2,
                    invalidateOnRefresh: true,
                    snap: { snapTo: "labelsDirectional", duration: 0.8, delay: 0 },
                },
            });

            tl.addLabel("first")
                .to(card2025, { xPercent: 0, duration: 1 })
                .to(year2024, { x: () => getYearEndPosition(year2024), duration: 0.8 }, "<")
                .addLabel("second")

                .to(card2026, { xPercent: 0, duration: 1 })
                .to(year2025, { x: () => getYearEndPosition(year2025), duration: 0.8 }, "<")

                .addLabel("third");

            tl.to({}, { duration: 0.5 });

            return () => {
                tl.scrollTrigger?.kill();
                tl.kill();
            };
        });

        mm.add(DESKTOP_QUERY, () => {
            const screenWidth = window.innerWidth;
            const dotPosition = screenWidth < 840 ? "400px" : screenWidth < 1200 ? "450px" : screenWidth < 1440 ? "400px" : "500px";

            const yearFontSize = screenWidth < 576 ? "26px" : "34px";
            const yearFontSizeActive = screenWidth < 576 ? "40px" : "64px";
            // UPDATED: Added opacity: 1 so years always reset cleanly
            gsap.set(".years-dot", { right: "100%", fontSize: yearFontSize, color: "rgba(253, 253, 253, 0.2)", opacity: 1 });
            gsap.set(".the-dot", { backgroundColor: "#363E5E" });
            // UPDATED: Included .year-description-tablet so tablet screens matching DESKTOP_QUERY start hidden too
            gsap.set(
                `.year-description-desktop .year-detail-info .h4, .year-description-desktop .details-info-text img, .year-description-desktop .details-info-text p, .year-description-tablet .year-detail-info .h4, .year-description-tablet .details-info-text img, .year-description-tablet .details-info-text p`,
                { opacity: 0, scale: 0.5 }
            );

            // FOR TIMELINE OF YEAR 2024
            gsap.to(".years-dot-2024",
                {
                    right: dotPosition,
                    fontSize: yearFontSizeActive,
                    color: "rgba(253, 253, 253, 1)",
                    duration: 1,
                    scrollTrigger: {
                        trigger: ".timeline-section",
                        start: "top top",
                        end: "top -60%",
                        scrub: 1,
                    }
                }
            )

            gsap.to(".years-dot-2024 .the-dot",
                {
                    backgroundColor: "#ED0180",
                    duration: 1,
                    scrollTrigger: {
                        trigger: ".timeline-section",
                        start: "top top",
                        end: "top -60%",
                        scrub: 1,
                    }
                }
            )

            gsap.fromTo(".year-detail-info-2024 .h4, .year-detail-info-2024 .details-info-text img, .year-detail-info-2024 .details-info-text p",
                { scale: 0.5, opacity: 0 },
                {
                    scale: 1,
                    opacity: 1,
                    ease: "power3.out",
                    duration: 1,
                    scrollTrigger: {
                        trigger: ".timeline-section",
                        start: "top -40%",
                        end: "top -60%",
                        scrub: 1,
                    }
                }
            )

            gsap.to({}, { duration: 3 });

            // FOR TIMELINE OF YEAR 2025
            gsap.to(".years-dot-2025",
                {
                    right: dotPosition,
                    fontSize: yearFontSizeActive,
                    color: "rgba(253, 253, 253, 1)",
                    duration: 1,
                    scrollTrigger: {
                        trigger: ".timeline-section",
                        start: "top -70%",
                        end: "top -130%",
                        scrub: 1,
                    }
                }
            )

            gsap.to(".years-dot-2025 .the-dot",
                {
                    backgroundColor: "#ED0180",
                    duration: 1,
                    scrollTrigger: {
                        trigger: ".timeline-section",
                        start: "top -70%",
                        end: "top -130%",
                        scrub: 1,
                    }
                }
            )

            gsap.to(".years-dot-2024",
                {
                    opacity: 0,
                    scrollTrigger: {
                        trigger: ".timeline-section",
                        start: "top -80%",
                        end: "top -100%",
                        scrub: 1,
                    }
                }
            )

            // UPDATED: Added opacity: 1 and immediateRender: false so fade-out doesn't overwrite initial opacity: 0
            gsap.fromTo(".year-detail-info-2024 .h4, .year-detail-info-2024 .details-info-text img, .year-detail-info-2024 .details-info-text p",
                { scale: 1, opacity: 1 },
                {
                    scale: 0.5,
                    opacity: 0,
                    ease: "power3.out",
                    duration: 1,
                    immediateRender: false,
                    scrollTrigger: {
                        trigger: ".timeline-section",
                        start: "top -80%",
                        end: "top -100%",
                        scrub: 1,
                    }
                }
            )

            gsap.fromTo(".year-detail-info-2025 .h4, .year-detail-info-2025 .details-info-text img, .year-detail-info-2025 .details-info-text p",
                { scale: 0.5, opacity: 0 },
                {
                    scale: 1,
                    opacity: 1,
                    ease: "power3.out",
                    duration: 1,
                    scrollTrigger: {
                        trigger: ".timeline-section",
                        start: "top -110%",
                        end: "top -130%",
                        scrub: 1,
                    }
                }
            )

            gsap.to({}, { duration: 3 });

            // FOR TIMELINE OF YEAR 2026
            gsap.to(".years-dot-2026",
                {
                    right: dotPosition,
                    fontSize: yearFontSizeActive,
                    color: "rgba(253, 253, 253, 1)",
                    duration: 1,
                    scrollTrigger: {
                        trigger: ".timeline-section",
                        start: "top -140%",
                        end: "top -200%",
                        scrub: 1,
                    }
                }
            )

            gsap.to(".years-dot-2026 .the-dot",
                {
                    backgroundColor: "#ED0180",
                    duration: 1,
                    scrollTrigger: {
                        trigger: ".timeline-section",
                        start: "top -140%",
                        end: "top -200%",
                        scrub: 1,
                    }
                }
            )

            gsap.to(".years-dot-2025",
                {
                    opacity: 0,
                    scrollTrigger: {
                        trigger: ".timeline-section",
                        start: "top -140%",
                        end: "top -160%",
                        scrub: 1,
                    }
                }
            )

            // UPDATED: Added opacity: 1 and immediateRender: false so fade-out doesn't overwrite initial opacity: 0
            gsap.fromTo(".year-detail-info-2025 .h4, .year-detail-info-2025 .details-info-text img, .year-detail-info-2025 .details-info-text p",
                { scale: 1, opacity: 1 },
                {
                    scale: 0.5,
                    opacity: 0,
                    ease: "power3.out",
                    duration: 1,
                    immediateRender: false,
                    scrollTrigger: {
                        trigger: ".timeline-section",
                        start: "top -140%",
                        end: "top -160%",
                        scrub: 1,
                    }
                }
            )

            gsap.fromTo(".year-detail-info-2026 .h4, .year-detail-info-2026 .details-info-text img, .year-detail-info-2026 .details-info-text p",
                { scale: 0.5, opacity: 0 },
                {
                    scale: 1,
                    opacity: 1,
                    ease: "power3.out",
                    duration: 1,
                    scrollTrigger: {
                        trigger: ".timeline-section",
                        start: "top -180%",
                        end: "top -200%",
                        scrub: 1,
                    }
                }
            )
        });

        const onLoad = () => ScrollTrigger.refresh();
        window.addEventListener("load", onLoad);
        const timer = setTimeout(() => { ScrollTrigger.refresh(); }, 300);

        return () => {
            window.removeEventListener("load", onLoad);
            clearTimeout(timer);
            mm.revert();
        };
    }, []);



    return (
        <>
            <section id="second-section" className="timeline-section bg-[#061651]">
                <div className="abt-tl-sticky section">
                    <div className="container">
                        <div className="timeline-titles">
                            <h2 className="text-sb text-white">Our story is more than a timeline of milestones.</h2>

                            <div className="timeline-subtitles">
                                <div className="bold-subtitle">
                                    <p className="h5 text-sb text-white">It&apos;s a journey of learning, growing, and continuously evolving to create work that truly matters.</p>
                                </div>

                                <div className="regular-subtitle">
                                    <p className="text-18 text-white">A journey shaped by creativity, collaboration, and continuous growth, reflecting the milestones, experiences, and values that have defined RarePixels from day one.</p>
                                </div>
                            </div>
                        </div>

                        <div className="">
                            <div className="year-timeline-line">
                                <div className="tl-baseline">
                                    <div className="years-dot years-dot-2024 active h1 text-sb text-white">2024 <span className="the-dot" /></div>
                                    <div className="years-dot years-dot-2025 h1 text-sb text-white">2025<span className="the-dot" /></div>
                                    <div className="years-dot years-dot-2026 h1 text-sb text-white">2026<span className="the-dot" /></div>
                                </div>
                            </div>

                            <div className="year-description year-description-desktop">
                                <div className="year-detail-info year-detail-info-2024">
                                    <h3 className="h4 text-sb text-white">The Launch of RarePixels</h3>

                                    <div className="details-info-text">
                                        <div className="timeline-desktop-image-art">
                                            <Image src="https://pub-ab3a45b6cf574e698e4911642d8b38de.r2.dev/images/aboutpage/about-timeline/element_2024_new.svg" alt="timeline-2024" width={290} height={171} draggable={false} className="timeline-image"></Image>
                                            {/* <Image src="https://pub-ab3a45b6cf574e698e4911642d8b38de.r2.dev/images/aboutpage/about-timeline/element_2025_new.svg" alt="timeline-2024" width={290} height={171} draggable={false} className="timeline-image"></Image> */}
                                        </div>

                                        <p className="text-18 text-white">From the very beginning, our focus extended beyond aesthetics. Every project was approached with a commitment to understanding business goals, user needs, and long-term growth opportunities. This foundation shaped the way we work today combining creativity with execution to deliver experiences that are both visually compelling and strategically effective.</p>
                                    </div>
                                </div>

                                <div className="year-detail-info year-detail-info-2025">
                                    <h3 className="h4 text-sb text-white">Purposeful Growth</h3>

                                    <div className="details-info-text">
                                        <div className="timeline-desktop-image-art">
                                            <Image src="https://pub-ab3a45b6cf574e698e4911642d8b38de.r2.dev/images/aboutpage/about-timeline/element_2025_new.svg" alt="timeline-2024" width={290} height={170} draggable={false} className="timeline-image"></Image>
                                        </div>

                                        <p className="text-18 text-white">Every project brought new challenges, fresh perspectives, and valuable opportunities to grow. As RarePixels expanded its reach, we continued refining our approach and strengthening our expertise across multiple disciplines. The trust placed in us by growing brands allowed us to take on more ambitious projects, and create experiences that combined creativity, strategy, and technology.</p>
                                    </div>
                                </div>

                                <div className="year-detail-info year-detail-info-2026">
                                    <h3 className="h4 text-sb text-white">Shaping What&apos;s Next</h3>

                                    <div className="details-info-text">
                                        <div className="timeline-desktop-image-art">
                                            <Image src="https://pub-ab3a45b6cf574e698e4911642d8b38de.r2.dev/images/aboutpage/about-timeline/element_2026_new.svg" alt="timeline-2024" width={290} height={150} draggable={false} className="timeline-image"></Image>
                                        </div>

                                        <p className="text-18 text-white">Today, RarePixels continues to evolve as a creative and technology partner for ambitious brands. We remain focused on helping businesses create meaningful experiences through innovation, collaboration, and purposeful execution. Every project we take on reflects our commitment to quality, creativity, and delivering value that extends far beyond the final deliverable.</p>
                                    </div>
                                </div>
                            </div>

                            <div className="year-description year-description-tablet relative">
                                <div className="year-detail-info year-detail-info-2024">
                                    <div className="details-info-text">
                                        <div className="timeline-image-art">
                                            <Image src="https://pub-ab3a45b6cf574e698e4911642d8b38de.r2.dev/images/aboutpage/about-timeline/element_2024_new.svg" alt="timeline-2024" width={200} height={260} draggable={false} className="timeline-image"></Image>
                                        </div>

                                        <div>
                                            <h3 className="timeline-year-title timeline-year-title-2024 h1 text-white mb-[20px] relative">
                                                <span className="relative z-2 bg-[#061651] pr-[10px]">2024</span>
                                                <span className="timeline-line-tab timeline-line-tab-2024"></span>
                                            </h3>

                                            <h3 className="h4 text-sb text-white">The Launch of RarePixels</h3>

                                            <p className="text-18 text-white">From the very beginning, our focus extended beyond aesthetics. Every project was approached with a commitment to understanding business goals, user needs, and long-term growth opportunities. This foundation shaped the way we work today combining creativity with execution to deliver experiences that are both visually compelling and strategically effective.</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="year-detail-info year-detail-info-2025">
                                    <div className="details-info-text">
                                        <div className="timeline-image-art">
                                            <Image src="https://pub-ab3a45b6cf574e698e4911642d8b38de.r2.dev/images/aboutpage/about-timeline/element_2025_new.svg" alt="timeline-2024" width={200} height={260} draggable={false} className="timeline-image"></Image>
                                        </div>

                                        <div>
                                            <h3 className="timeline-year-title timeline-year-title-2025 h1 text-white mb-[20px] relative">
                                                <span className="relative z-2 bg-[#061651] pr-[10px]">2025</span>
                                                <span className="timeline-line-tab timeline-line-tab-2025"></span>
                                            </h3>

                                            <h3 className="h4 text-sb text-white">Purposeful Growth</h3>

                                            <p className="text-18 text-white">Every project brought new challenges, fresh perspectives, and valuable opportunities to grow. As RarePixels expanded its reach, we continued refining our approach and strengthening our expertise across multiple disciplines. The trust placed in us by growing brands allowed us to take on more ambitious projects, and create experiences that combined creativity, strategy, and technology.</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="year-detail-info year-detail-info-2026">
                                    <div className="details-info-text">
                                        <div className="timeline-image-art">
                                            <Image src="https://pub-ab3a45b6cf574e698e4911642d8b38de.r2.dev/images/aboutpage/about-timeline/element_2026_new.svg" alt="timeline-2024" width={200} height={260} draggable={false} className="timeline-image"></Image>
                                        </div>

                                        <div>
                                            <h3 className="timeline-year-title timeline-year-title-2026 h1 text-white mb-[20px] relative">
                                                <span className="relative z-2 bg-[#061651] pr-[10px]">2026</span>
                                                <span className="timeline-line-tab timeline-line-tab-2026"></span>
                                            </h3>

                                            <h3 className="h4 text-sb text-white">Shaping What&apos;s Next</h3>

                                            <p className="text-18 text-white">Today, RarePixels continues to evolve as a creative and technology partner for ambitious brands. We remain focused on helping businesses create meaningful experiences through innovation, collaboration, and purposeful execution. Every project we take on reflects our commitment to quality, creativity, and delivering value that extends far beyond the final deliverable.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}