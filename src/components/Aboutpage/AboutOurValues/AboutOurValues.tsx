"use client";

import Image from 'next/image';
import './aboutourvalues.css';
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect } from 'react';

const AboutOurValues = () => {

    gsap.registerPlugin(ScrollTrigger);

    useEffect(() => {
        gsap.fromTo(".abt-values-image",
            { opacity: 0, y: 100 },
            {
                opacity: 1, y: 0, duration: 0.9, delay: 0,
                scrollTrigger: {
                    trigger: ".abt-our-values-left",
                    start: "top 40%",
                }
            })

        gsap.fromTo(".abt-our-values-pointer",
            { opacity: 0, scale: 0.5, y: 100 },
            {
                opacity: 1, scale: 1, y: 0, duration: 0.8, delay: 0.3, stagger: 0.5,
                scrollTrigger: {
                    trigger: ".abt-our-values-right",
                    start: "top 70%",
                }
            })
    }, [])

    return (
        <section className='section' style={{ padding: 0 }}>
            <div className="container">
                <div className="abt-our-values-wrapper flex items-end justify-between">
                    <div className="abt-our-values-left">
                        <div className="abt-our-values-title">
                            <h2 className='font-semibold h1'>Our Values</h2>

                            <p className='text-18 w-[818px] website-subtitle-mt'>Good work starts with good thinking. Curiosity, clarity, collaboration and the courage to challenge the obvious shape the way RarePixels thinks, creates and turns ideas into meaningful work.</p>
                        </div>

                        <div className="abt-our-values-gif w-[692px] h-[458px] mt-[60px]">
                            <Image className='abt-values-image' src="https://pub-ab3a45b6cf574e698e4911642d8b38de.r2.dev/images/aboutpage/abt-our-values/our-values-people.webp" alt='abt-values' width={692} height={485} draggable={false}></Image>
                        </div>
                    </div>

                    <div className="abt-our-values-right">
                        <div className="abt-our-values-pointer flex items-start gap-[20px] w-[660px]">
                            <div className='our-values-icon w-[52px] h-[52px] bg-[#c6d9c6] flex justify-center items-center rounded-[10px]'>
                                <Image src="https://pub-ab3a45b6cf574e698e4911642d8b38de.r2.dev/images/aboutpage/abt-our-values/creative.svg" alt='abt-values' width={24} height={24} draggable={false}></Image>
                            </div>

                            <div className="abt-our-values-text w-[585px]">
                                <h3 className='text-sb h4'> Creative Curiosity</h3>

                                <p className='text-18 mt-[6px]'>Fresh perspectives often lead to better ideas. Familiar thinking gets challenged, new possibilities get explored, and every experience gets the attention it deserves.</p>
                            </div>
                        </div>

                        <div className="abt-our-values-pointer flex items-start gap-[20px] w-[660px]">
                            <div className='our-values-icon w-[52px] h-[52px] bg-[#c6d9c6] flex justify-center items-center rounded-[10px]'>
                                <Image src="https://pub-ab3a45b6cf574e698e4911642d8b38de.r2.dev/images/aboutpage/abt-our-values/strategic.svg" alt='abt-values' width={24} height={24} draggable={false}></Image>
                            </div>

                            <div className="abt-our-values-text w-[585px]">
                                <h3 className='text-sb h4'>Strategic Thinking</h3>

                                <p className='text-18 mt-[6px]'>Creativity becomes more powerful when connected to business goals. Clear thinking and purposeful decisions turn interesting concepts into relevant solutions that create impact.</p>
                            </div>
                        </div>

                        <div className="abt-our-values-pointer flex items-start gap-[20px] w-[660px]">
                            <div className='our-values-icon w-[52px] h-[52px] bg-[#c6d9c6] flex justify-center items-center rounded-[10px]'>
                                <Image src="https://pub-ab3a45b6cf574e698e4911642d8b38de.r2.dev/images/aboutpage/abt-our-values/communication.svg" alt='abt-values' width={24} height={24} draggable={false}></Image>
                            </div>

                            <div className="abt-our-values-text w-[585px]">
                                <h3 className='text-sb h4'>Open Collaboration</h3>

                                <p className='text-18 mt-[6px]'>Honest conversations, shared perspectives and open communication bring stronger ideas to life. Great work grows when clients, teams and creative minds move in the same direction.</p>
                            </div>
                        </div>

                        <div className="abt-our-values-pointer flex items-start gap-[20px] w-[660px]">
                            <div className='our-values-icon w-[52px] h-[52px] bg-[#c6d9c6] flex justify-center items-center rounded-[10px]'>
                                <Image src="https://pub-ab3a45b6cf574e698e4911642d8b38de.r2.dev/images/aboutpage/abt-our-values/ownership.svg" alt='abt-values' width={24} height={24} draggable={false}></Image>
                            </div>

                            <div className="abt-our-values-text w-[585px]">
                                <h3 className='text-sb h4'>Ownership</h3>

                                <p className='text-18 mt-[6px]'>From the first thought to the final pixel, every detail matters. Accountability, commitment and attention to quality keep the work meaningful and the outcomes worth standing behind.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default AboutOurValues