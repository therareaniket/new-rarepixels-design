"use client"

import "./why-choose-us.css"
import Image from "next/image"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useLayoutEffect } from "react";

const CDN_URL = "https://pub-ab3a45b6cf574e698e4911642d8b38de.r2.dev";

const WhyChooseUs = () => {

    gsap.registerPlugin(ScrollTrigger);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            if (typeof window !== 'undefined' && window.innerWidth >= 1024 && window.innerHeight <= 800) {
                gsap.set(".why-pointer-1", { xPercent: 50, yPercent: 50 });
                gsap.set(".why-pointer-2", { xPercent: 50, yPercent: -50 });
                gsap.set(".why-pointer-3", { xPercent: -50, yPercent: 50 });
                gsap.set(".why-pointer-4", { xPercent: -50, yPercent: 0 });
                gsap.set(".why-pointer-5", { xPercent: -50, yPercent: -50 });

                gsap.fromTo(
                    ".why-pointer",
                    { opacity: 0, scale: 0.5 },
                    {
                        opacity: 1,
                        scale: 1,
                        xPercent: 0,
                        yPercent: 0,
                        duration: 0.5,
                        delay: 1,
                        stagger: 0.5,
                        scrollTrigger: {
                            trigger: ".why-choose-small-container",
                            start: "top 60%",
                        },
                    }
                );
            } else {
                gsap.fromTo(
                    ".why-pointer",
                    { opacity: 0, scale: 0.5, y: 100 },
                    {
                        opacity: 1,
                        scale: 1,
                        y: 0,
                        duration: 0.8,
                        delay: 0.3,
                        stagger: 0.5,
                        scrollTrigger: {
                            trigger: ".hm-why-choose-us-pointers",
                            start: "top 60%",
                        },
                    }
                );
            }

            const handStart = typeof window !== 'undefined' && window.innerWidth <= 991 ? "top 75%" : "top 40%";

            gsap.fromTo(
                ".why-choose-us-hand-img",
                { opacity: 0, scale: 0 },
                {
                    opacity: 1,
                    scale: 1,
                    duration: 1,
                    scrollTrigger: {
                        trigger: ".why-choose-small-container",
                        start: handStart,
                    },
                }
            );
        });

        return () => ctx.revert();
    }, []);

    return (
        <section className="section bg-[#01030D]">
            <div className="container">
                <div className="hm-why-choose-us-title">
                    <h2 className="text-semibold text-[white]">Why Choose Us</h2>

                    <p className="text-18 text-normal text-[#C6C6C6] w-[780px] website-subtitle-mt">Great work takes more than creative ideas. It needs original thinking, thoughtful execution, clear communication and a focus on outcomes that matter. That&apos;s what makes the difference between work that simply looks good and work that moves businesses forward.</p>
                </div>

                <div className="container-sm why-choose-small-container relative ">
                    <div className="hm-why-choose-us-pointers flex justify-between items-center mt-[60px] relative z-[2]">
                        <div className="why-choose-pointer-left flex flex-col gap-[120px]">
                            <div className="why-pointer why-pointer-1 w-[370px]">
                                <h3 className="h6 font-semibold text-[white] mb-[20px]">Built, Not Borrowed</h3>

                                <p className="text-18 font-normal text-[#C6C6C6]">No recycled concepts or one-size-fits-all solutions. Every project starts with a fresh perspective, shaped around its purpose, audience and business goals.</p>
                            </div>

                            <div className="why-pointer why-pointer-2 w-[370px]">
                                <h3 className="h6 font-semibold text-[white] mb-[20px]">Simplicity With Purpose</h3>

                                <p className="text-18 font-normal text-[#C6C6C6]">The best experiences make difficult things feel simple. Clear communication, intuitive journeys and purposeful design keep every interaction easy to understand.</p>
                            </div>
                        </div>

                        <div className="why-choose-pointer-right flex flex-col gap-[120px]">
                            <div className="why-pointer why-pointer-3 w-[370px]">
                                <h3 className="h6 font-semibold text-[white] mb-[20px]">Ideas That Get Built</h3>

                                <p className="text-18 font-normal text-[#C6C6C6]">An idea only matters when it becomes something real. From the first concept to the final delivery, every detail gets the attention needed to make the outcome count.</p>
                            </div>

                            <div className="why-pointer why-pointer-4 w-[370px]">
                                <h3 className="h6 font-semibold text-[white] mb-[20px]">Partners In The Process</h3>

                                <p className="text-18 font-normal text-[#C6C6C6]">Open conversations, shared thinking and honest collaboration make projects stronger. Every stage benefits from clear communication and a common understanding of what success looks like.</p>
                            </div>

                            <div className="why-pointer why-pointer-5 w-[370px]">
                                <h3 className="h6 font-semibold text-[white] mb-[20px]">Measured By Impact</h3>

                                <p className="text-18 font-normal text-[#C6C6C6]">Beautiful work is only the beginning. Meaningful outcomes include stronger brand recognition, better user experiences, improved adoption and measurable business progress.</p>
                            </div>
                        </div>
                    </div>

                    <div className="why-choose-image-wrapper">
                        <div className="why-choose-us-hand-img relative z-[10]">
                            <Image src={`${CDN_URL}/images/homepage/why-choose-us/why-choose-us-hand-web.webp`} alt="why-choose-us-hand-image" width={412} height={684} draggable={false} className="why-choose-hand absolute bottom-[0] left-[50%] translate-x-[-50%]" />
                        </div>

                        <div className="why-choose-us-bg-eclipse">
                            <div className="why-choose-eclipse absolute bottom-[0] left-[50%] translate-x-[-50%]">
                                <svg className="eclipse-1 w-[354]" viewBox="0 0 354 212" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <circle cx="177" cy="177" r="176" stroke="url(#paint0_linear_4268_7206)" strokeWidth="2" />
                                    <defs>
                                        <linearGradient id="paint0_linear_4268_7206" x1="177" y1="0" x2="177" y2="239.494" gradientUnits="userSpaceOnUse">
                                            <stop stopColor="#0C0C0C" />
                                            <stop offset="1" stopColor="#01030D" />
                                        </linearGradient>
                                    </defs>
                                </svg>
                            </div>

                            <div className="why-choose-eclipse absolute bottom-[0] left-[50%] translate-x-[-50%]">
                                <svg className="eclipse-2 w-[490]" viewBox="0 0 490 280" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <circle cx="245" cy="245" r="243.5" stroke="url(#paint0_linear_4268_7205)" strokeWidth="3" />
                                    <defs>
                                        <linearGradient id="paint0_linear_4268_7205" x1="245" y1="0" x2="245" y2="331.504" gradientUnits="userSpaceOnUse">
                                            <stop stopColor="#0C0C0C" />
                                            <stop offset="1" stopColor="#01030D" />
                                        </linearGradient>
                                    </defs>
                                </svg>
                            </div>

                            <div className="why-choose-eclipse absolute bottom-[0] left-[50%] translate-x-[-50%]">
                                <svg className="eclipse-3 w-[625]" viewBox="0 0 625 348" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <circle cx="312.5" cy="312.5" r="310.5" stroke="url(#paint0_linear_4268_7204)" strokeWidth="4" />
                                    <defs>
                                        <linearGradient id="paint0_linear_4268_7204" x1="312.5" y1="0" x2="312.5" y2="422.836" gradientUnits="userSpaceOnUse">
                                            <stop stopColor="#0C0C0C" />
                                            <stop offset="1" stopColor="#01030D" />
                                        </linearGradient>
                                    </defs>
                                </svg>
                            </div>

                            <div className="why-choose-eclipse absolute bottom-[0] left-[50%] translate-x-[-50%]">
                                <svg className="eclipse-4 w-[760]" viewBox="0 0 760 415" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <circle cx="380" cy="380" r="377.5" stroke="url(#paint0_linear_4268_7203)" strokeWidth="5" />
                                    <defs>
                                        <linearGradient id="paint0_linear_4268_7203" x1="380" y1="0" x2="380" y2="514.169" gradientUnits="userSpaceOnUse">
                                            <stop stopColor="#0C0C0C" />
                                            <stop offset="1" stopColor="#01030D" />
                                        </linearGradient>
                                    </defs>
                                </svg>
                            </div>

                            <div className="why-choose-eclipse absolute bottom-[0] left-[50%] translate-x-[-50%]">
                                <svg className="eclipse-5 w-[896]" viewBox="0 0 896 483" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <circle cx="448" cy="448" r="445" stroke="url(#paint0_linear_4268_7202)" strokeWidth="6" />
                                    <defs>
                                        <linearGradient id="paint0_linear_4268_7202" x1="448" y1="0" x2="448" y2="606.178" gradientUnits="userSpaceOnUse">
                                            <stop stopColor="#0C0C0C" />
                                            <stop offset="1" stopColor="#01030D" />
                                        </linearGradient>
                                    </defs>
                                </svg>
                            </div>

                            <div className=" why-choose-eclipse absolute bottom-[0] left-[50%] translate-x-[-50%]">
                                <svg className="eclipse-6 w-[1026]" viewBox="0 0 1026 546" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <circle cx="513" cy="513" r="509.5" stroke="url(#paint0_linear_4268_7209)" strokeWidth="7" />
                                    <defs>
                                        <linearGradient id="paint0_linear_4268_7209" x1="513" y1="0" x2="513" y2="694.128" gradientUnits="userSpaceOnUse">
                                            <stop stopColor="#0C0C0C" />
                                            <stop offset="1" stopColor="#01030D" />
                                        </linearGradient>
                                    </defs>
                                </svg>
                            </div>

                            <div className=" why-choose-eclipse absolute bottom-[0] left-[50%] translate-x-[-50%]">
                                <svg className="eclipse-7 w-[1164]" viewBox="0 0 1164 616" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <circle cx="582" cy="582" r="578" stroke="url(#paint0_linear_4268_7207)" strokeWidth="8" />
                                    <defs>
                                        <linearGradient id="paint0_linear_4268_7207" x1="582" y1="0" x2="582" y2="787.49" gradientUnits="userSpaceOnUse">
                                            <stop stopColor="#0C0C0C" />
                                            <stop offset="1" stopColor="#01030D" />
                                        </linearGradient>
                                    </defs>
                                </svg>
                            </div>

                            <div className="eclipse-8 why-choose-eclipse absolute bottom-[0] left-[50%] translate-x-[-50%]">
                                <svg className="eclipse-8 w-[1300]" viewBox="0 0 1300 684" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <circle cx="650" cy="650" r="645.5" stroke="url(#paint0_linear_4268_7208)" strokeWidth="9" />
                                    <defs>
                                        <linearGradient id="paint0_linear_4268_7208" x1="650" y1="0" x2="650" y2="879.499" gradientUnits="userSpaceOnUse">
                                            <stop stopColor="#0C0C0C" />
                                            <stop offset="1" stopColor="#01030D" />
                                        </linearGradient>
                                    </defs>
                                </svg>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default WhyChooseUs