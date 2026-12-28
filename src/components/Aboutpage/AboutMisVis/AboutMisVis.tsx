"use client";

import Image from 'next/image';
import './aboutmisvis.css';
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect } from 'react';

const AboutMisVis = () => {

    gsap.registerPlugin(ScrollTrigger);

    useEffect(() => {
        gsap.fromTo(".mis-vis-anim",
            { opacity: 0, scale: 0.5, y: 100 },
            {
                opacity: 1, scale: 1, y: 0, duration: 0.8, delay: 0.3, stagger: 0.5,
                scrollTrigger: {
                    trigger: ".mis-vis-text",
                    start: "top 70%",
                }
            }
        );
    }, []);

    return (
        <section className="section">
            <div className="container">
                <div className="abt-mis-vis-title-wrapper flex items-end justify-between">
                    <div className="abt-mis-title w-[952px] relative pt-[60px] pl-[44px]">
                        <h2 className="h1 font-semibold">RarePixels The Brand</h2>

                        <p className="h3 font-semibold mt-[40px]">Ideas Create Possibilities. Design Shapes Experiences. Execution Makes Them Real.</p>

                        <Image className="abt-quote-image absolute top-[0] left-[0]" src="https://pub-ab3a45b6cf574e698e4911642d8b38de.r2.dev/images/aboutpage/about-mis-vis/mis-vis-bg-quote.svg" alt='' width={307} height={327} draggable={false}></Image>
                    </div>

                    <div className="abt-mis-vis-copyright-img w-[265px] h-[225px] mr-[72px]">
                        <Image src="https://pub-ab3a45b6cf574e698e4911642d8b38de.r2.dev/images/aboutpage/about-mis-vis/vision-mission-original.png" alt='' width={265} height={225} draggable={false}></Image>
                    </div>
                </div>

                <div className="abt-mis-vis-content-wrapper flex items-center justify-between mt-[60px] w-[1415px] m-[auto]">
                    <div className="abt-mis-gif w-[520px] h-[580px]">
                        <video className='abt-mis-video' src="https://pub-ab3a45b6cf574e698e4911642d8b38de.r2.dev/images/aboutpage/about-mis-vis/mission-vision-vid.mp4" loop autoPlay muted playsInline width={528} height={580}></video>
                    </div>

                    <div className="mis-vis-text w-[650px]">
                        <h3 className="mis-vis-anim h2 font-semibold text-[#ED0180]">Our Vision & Mission</h3>

                        <p className='mis-vis-anim text-18 mt-[30px] mb-[30px]'>To bring creativity, research, technology and strategic thinking together to solve meaningful business challenges. The goal is to create practical, result-driven solutions that help businesses grow, adapt and stay ready for what's next.</p>
                        
                        <p className='mis-vis-anim text-18'>To challenge the expected, simplify the complex and create experiences that move brands forward. Every idea deserves thoughtful exploration, every problem deserves a fresh perspective, and every solution deserves purposeful execution.</p>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default AboutMisVis;