"use client";

import { useRef, useState } from "react";
import type { Swiper as SwiperType } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import Link from "next/link";
import "./aboutteams.css";
import Image from "next/image";

const TEAM_MEMBERS = [
    {
        name: "Bina Yogesh",
        role: "Founder",
        story: "At RarePixels, Bina brings together creativity, curiosity, and a sharp eye for what makes an experience meaningful. She believes great work starts by understanding the problem, asking the right questions, and finding a better way forward. Her approach blends creative thinking with purpose, shaping the vision and the culture behind RarePixels.",
        image: "https://pub-ab3a45b6cf574e698e4911642d8b38de.r2.dev/images/aboutpage/abt-teams/our-og-mam.png",
        cardBg: "bg-[#ED0180]",
        class: "bina-mam-img",
    },
    {
        name: "Yogesh Patel",
        role: "Co-founder",
        story: "Yogesh brings a balance of strategic thinking, execution, and a constant drive to make things better. He believes ideas become valuable when they are thoughtfully built and made to work in the real world. From shaping solutions to pushing projects forward, he plays a key role in turning the RarePixels vision into meaningful work.",
        image: "https://pub-ab3a45b6cf574e698e4911642d8b38de.r2.dev/images/aboutpage/abt-teams/team-yp-image-resized.png",
        cardBg: "bg-[#061651]",
        class: "yogesh-sir-img",
    },
];

const AboutTeams = () => {
    const swiperRef = useRef<SwiperType | null>(null);
    const [activeIndex, setActiveIndex] = useState(0);

    const handlePrev = () => {
        swiperRef.current?.slidePrev();
    };

    const handleNext = () => {
        swiperRef.current?.slideNext();
    };

    return (
        <section className="section">
            <div className="container-sm">
                <div className="teams-container relative">
                    <div className="abt-teams-wrapper w-[1200px] m-auto flex justify-between items-end">
                        <div className="abt-teams-left">
                            <h2 className="h1 w-[287px] mb-[40px]">People Behind The Pixels</h2>

                            <Link href="#" title="Life at RPD" className="cyber-cta-btn cyber-white-bg group relative inline-flex h-[40px] items-center text-white transition-colors duration-200" >
                                <span className="relative z-10 flex items-center pl-[20px] pr-[35px] text-14 tracking-[1px] website-link-text white-bg"> Life at RPD </span>

                                <span className="cyber-pink-pixels" aria-hidden="true">
                                    <span className="cyber-pink-box cyber-pink-lg" />
                                    <span className="cyber-pink-box cyber-pink-sm" />
                                </span>
                            </Link>
                        </div>

                        <div className="abt-teams-right w-[768px]">
                            <Swiper
                                modules={[Autoplay]}
                                slidesPerView={1}
                                spaceBetween={20}
                                speed={1000}
                                className="abt-teams-swiper"
                                autoplay={{ delay: 2500, disableOnInteraction: false, pauseOnMouseEnter: false, }}
                                onSwiper={(swiper) => { swiperRef.current = swiper; setActiveIndex(swiper.activeIndex); }}
                                onSlideChange={(swiper) => { setActiveIndex(swiper.activeIndex); }}
                            >
                                {TEAM_MEMBERS.map((member) => (
                                    <SwiperSlide key={member.name} className="flex items-end w-[100%]">
                                        <div className="abt-author-wrapper w-[100%] flex items-end">
                                            <div className={`abt-author-story w-[400px] ${member.cardBg} h-[max-content]`}>
                                                <p className="text-18 font-normal text-[white]">{member.story}</p>
                                                <div className="teams-authorname pt-[20px] mt-[20px]">
                                                    <h3 className="h5 font-semibold text-[white]">{member.name}</h3>
                                                    <p className="text-18 font-normal text-[white]">{member.role}</p>
                                                </div>
                                            </div>

                                            <div className="abt-author-image relative z-[-1]">
                                                <Image className={member.class} src={member.image} alt={member.name} width={417} height={516} draggable={false} />
                                            </div>
                                        </div>
                                    </SwiperSlide>
                                ))}
                            </Swiper>

                            <div className="teams-controller w-max p-[2px] flex items-center gap-[6px] relative z-[10]" style={{ display: "flex" }} >
                                <button
                                    className="hover:cursor-pointer px-[14px] py-[6px] transform scale-x-[-1] leading-1 transition-all team-prev-btn"
                                    type="button"
                                    aria-label="previous-button"
                                    onClick={handlePrev}
                                    disabled={activeIndex === 0}
                                    style={{
                                        cursor: activeIndex === 0 ? "not-allowed" : "pointer",
                                        opacity: activeIndex === 0 ? 0.5 : 1,
                                    }}
                                >
                                    <svg width="16" height="12" viewBox="0 0 16 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path className="arrow-hover-fill" d="M10 12L8.6 10.55L12.15 7H0V5H12.15L8.6 1.45L10 0L16 6L10 12Z" fill="black" />
                                    </svg>
                                </button>

                                <button
                                    className="hover:cursor-pointer px-[14px] py-[6px] leading-1 transition-all team-next-btn"
                                    type="button"
                                    aria-label="next-button"
                                    onClick={handleNext}
                                    disabled={activeIndex === TEAM_MEMBERS.length - 1}
                                    style={{
                                        cursor: activeIndex === TEAM_MEMBERS.length - 1 ? "not-allowed" : "pointer",
                                        opacity: activeIndex === TEAM_MEMBERS.length - 1 ? 0.5 : 1,
                                    }}
                                >
                                    <svg width="16" height="12" viewBox="0 0 16 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path className="arrow-hover-fill" d="M10 12L8.6 10.55L12.15 7H0V5H12.15L8.6 1.45L10 0L16 6L10 12Z" fill="black" />
                                    </svg>
                                </button>
                            </div>


                            <div className="abt-teams-mobile-view hidden">
                                {TEAM_MEMBERS.map((member) => (
                                    <div key={member.name} className="abt-author-wrapper w-[100%] flex items-end">
                                        <div className={`abt-author-story w-[400px] ${member.cardBg} h-[max-content]`}>
                                            <p className="text-18 font-normal text-[white]">{member.story}</p>
                                            <div className="teams-authorname pt-[20px] mt-[20px]">
                                                <h3 className="h5 font-semibold text-[white]">{member.name}</h3>
                                                <p className="text-18 font-normal text-[white]">{member.role}</p>
                                            </div>
                                        </div>

                                        <div className="abt-author-image relative z-[-1]">
                                            <Image className={member.class} src={member.image} alt={member.name} width={417} height={516} draggable={false} />
                                        </div>
                                    </div>
                                        ))}
                            </div>
                        </div>
                    </div>

                    <div className="teams-sections-pixels">
                        <Image className="teams-pixel-1 absolute top-[0] left-[0]" src="https://pub-ab3a45b6cf574e698e4911642d8b38de.r2.dev/images/aboutpage/abt-teams/teams-pixel-1.svg" alt="teams-pixel" width={152} height={232} draggable={false} />
                        <Image className="teams-pixel-2 absolute top-[0] right-[0]" src="https://pub-ab3a45b6cf574e698e4911642d8b38de.r2.dev/images/aboutpage/abt-teams/teams-pixel-2.svg" alt="teams-pixel" width={186} height={205} draggable={false} />
                        <Image className="teams-pixel-3 absolute bottom-[0] left-[0] z-[-1]" src="https://pub-ab3a45b6cf574e698e4911642d8b38de.r2.dev/images/aboutpage/abt-teams/teams-pixel-3.svg" alt="teams-pixel" width={186} height={205} draggable={false} />
                        <Image className="teams-pixel-4 absolute bottom-[0] right-[0] z-[3]" src="https://pub-ab3a45b6cf574e698e4911642d8b38de.r2.dev/images/aboutpage/abt-teams/teams-pixel-4.svg" alt="teams-pixel" width={312} height={296} draggable={false} />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutTeams;