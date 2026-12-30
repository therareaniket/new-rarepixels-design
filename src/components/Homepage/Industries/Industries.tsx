"use client"

import LazyVideo from "@/components/Global/LazyVideos/LazyVideo"
import "./industries.css"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useEffect, useRef, useState } from "react"

const INDUSTRIES_DATA = [
    {
        title: "Technology & SaaS",
        video: "https://pub-ab3a45b6cf574e698e4911642d8b38de.r2.dev/images/homepage/industries/technology-and-saas.mp4",
        lines: [
            "Complex products fail when users don't understand them.",
            "We transform powerful SaaS platforms into intuitive experiences that drive adoption, retention, and growth.",
        ],
    },
    {
        title: "Finance & FinTech",
        video: "https://pub-ab3a45b6cf574e698e4911642d8b38de.r2.dev/images/homepage/industries/finance.mp4",
        lines: [
            "Trust is the product before the product.",
            "We create secure, credible, and intuitive financial experiences that help users transact with confidence.",
        ],
    },
    {
        title: "Healthcare & MedTech",
        video: "https://pub-ab3a45b6cf574e698e4911642d8b38de.r2.dev/images/homepage/industries/healthcare.mp4",
        lines: [
            "Every second matters when people seek care.",
            "We design healthcare experiences that make information accessible, decisions easier, and journeys less stressful.",
        ],
    },
    {
        title: "E-commerce & Retail",
        video: "https://pub-ab3a45b6cf574e698e4911642d8b38de.r2.dev/images/homepage/industries/e-commerce.mp4",
        lines: [
            "Customers don't buy products. They buy experiences.",
            "We build shopping journeys that reduce hesitation, increase conversions, and encourage repeat purchases.",
        ],
    },
    {
        title: "Real Estate & PropTech",
        video: "https://pub-ab3a45b6cf574e698e4911642d8b38de.r2.dev/images/homepage/industries/real-estate.mp4",
        lines: [
            "People invest in confidence before they invest in property.",
            "We help real estate brands create digital experiences that build trust long before a site visit.",
        ],
    },
    {
        title: "Education & EdTech",
        video: "https://pub-ab3a45b6cf574e698e4911642d8b38de.r2.dev/images/homepage/industries/education-industry-new-compressed.mp4",
        lines: [
            "The best learning experiences never feel complicated.",
            "We create intuitive platforms that keep students focused on learning, not figuring out how things work.",
        ],
    },
    {
        title: "Emerging & AI Tech",
        video: "https://pub-ab3a45b6cf574e698e4911642d8b38de.r2.dev/images/homepage/industries/ai-industry.mp4",
        lines: [
            "Innovation means little if people can't understand it.",
            "We humanize emerging technologies through experiences that make complex products easier to adopt and trust.",
        ],
    },
    {
        title: "Food & Lifestyle",
        video: "https://pub-ab3a45b6cf574e698e4911642d8b38de.r2.dev/images/homepage/industries/food-industry.mp4",
        lines: [
            "People remember how brands make them feel.",
            "We help food and lifestyle brands create memorable identities that drive loyalty beyond the first purchase.",
        ],
    },
]

const TOTAL = INDUSTRIES_DATA.length

gsap.registerPlugin(ScrollTrigger)

const Industries = () => {
    const root = useRef<HTMLElement>(null)
    const [activeIndex, setActiveIndex] = useState(0)
    const [loadedUpTo, setLoadedUpTo] = useState(1)

    const animateToIndex = (targetIndex: number, instant = false) => {
        const clamped = Math.max(0, Math.min(TOTAL - 1, targetIndex))
        setActiveIndex(clamped)
        setLoadedUpTo((p) => Math.max(p, clamped + 1))

        if (!root.current) return
        const cards = Array.from(root.current.querySelectorAll<HTMLElement>(".indust-list"))

        cards.forEach((card, idx) => {
            // Card 0 stays at xPercent: 0; cards 1..TOTAL-1 slide in (0) when idx <= clamped, or slide out (102) when idx > clamped
            const targetX = idx === 0 || idx <= clamped ? 0 : 102
            if (instant) {
                gsap.set(card, { xPercent: targetX })
            } else {
                gsap.to(card, {
                    xPercent: targetX,
                    duration: 0.5,
                    ease: "power2.out",
                    overwrite: true,
                })
            }
        })
    }

    const handlePrev = () => {
        animateToIndex(activeIndex - 1, false)
    }

    const handleNext = () => {
        animateToIndex(activeIndex + 1, false)
    }

    useEffect(() => {
        if (!root.current) return

        const isBelow1025 = window.innerWidth <= 1025

        if (isBelow1025) {
            ScrollTrigger.getAll().forEach((st) => {
                if (st.trigger === root.current) st.kill()
            })
            root.current
                .querySelectorAll<HTMLElement>(".indust-list")
                .forEach((card, idx) => {
                    gsap.set(card, { xPercent: idx === 0 ? 0 : 102 })
                })
            return
        }

        const ctx = gsap.context(() => {
            gsap.set(".indust-list", { clearProps: "xPercent" })
            gsap.set(".indust-list:not(:nth-child(1))", { xPercent: 102 })

            ScrollTrigger.create({
                trigger: root.current,
                start: "top 150%",
                once: true,
                onEnter: () => setLoadedUpTo((p) => Math.max(p, 1)),
            })

            const tl = gsap.timeline({
                defaults: { ease: "none" },
                scrollTrigger: {
                    trigger: root.current,
                    start: "top top",
                    end: "bottom bottom",
                    scrub: 2,
                    snap: {
                        snapTo: "labelsDirectional",
                        duration: 0.8,
                        delay: 0,
                    },
                    onUpdate: (self) => {
                        const idx = Math.round(self.progress * (TOTAL - 1))
                        setLoadedUpTo((p) => (idx + 1 > p ? idx + 1 : p))
                    },
                },
            })

            tl.addLabel("first")
                .to(".indust-list:nth-child(2)", { xPercent: 0, duration: 1 })
                .addLabel("second")
                .to(".indust-list:nth-child(3)", { xPercent: 0, duration: 1 })
                .addLabel("third")
                .to(".indust-list:nth-child(4)", { xPercent: 0, duration: 1 })
                .addLabel("forth")
                .to(".indust-list:nth-child(5)", { xPercent: 0, duration: 1 })
                .addLabel("fifth")
                .to(".indust-list:nth-child(6)", { xPercent: 0, duration: 1 })
                .addLabel("sixth")
                .to(".indust-list:nth-child(7)", { xPercent: 0, duration: 1 })
                .addLabel("seventh")
                .to(".indust-list:nth-child(8)", { xPercent: 0, duration: 1 })
                .addLabel("eighth")
        }, root)

        return () => ctx.revert()
    }, [])

    return (
        <section ref={root} className="industries bg-[#F7F2EC]">
            <div className="section indust-sticky-wrapper">
                <div className="container overflow-hidden">
                    <div className="indust-headings flex flex-wrap justify-between">
                        <h2 className="">Industries We Serve</h2>

                        <p className="w-[540px] max-w-full flex flex-col justify-center text-18">
                            <span>Every industry is different but the need to earn trust, create memorable experiences, and stay relevant isn&apos;t.</span>
                        </p>
                    </div>

                    <div className="indust-list-wrapper w-max mt-[40px]">
                        <div className="indust-lists w-[1600px] h-[550px] relative">
                            {INDUSTRIES_DATA.map((item, idx) => (
                                <div
                                    key={item.title}
                                    className="indust-list absolute top-0 left-0 bg-[#F7F2EC] w-full h-full flex justify-between"
                                    style={{ zIndex: idx + 1 }}
                                >
                                    <div className="indust-video-wrapper w-[1000px] h-full relative">
                                        <LazyVideo
                                            src={item.video}
                                            load={loadedUpTo >= idx}
                                            playWhenVisible
                                            loop
                                            width={1000}
                                            height={550}
                                        />

                                        <svg className="indust-top-left-svg absolute top-0 left-0" width="170" height="150" viewBox="0 0 170 150" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <rect width="50" height="50" fill="#F7F2EC" />
                                            <rect x="50" y="50" width="50" height="50" fill="#F7F2EC" />
                                            <rect x="100" y="100" width="40" height="40" fill="#F7F2EC" />
                                            <rect x="140" y="70" width="30" height="30" fill="#F7F2EC" />
                                            <rect y="100" width="50" height="50" fill="#F7F2EC" />
                                        </svg>

                                        <svg className="indust-top-right-svg absolute top-0 right-[-1px]" width="130" height="100" viewBox="0 0 130 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <rect x="80" y="50" width="50" height="50" fill="#F7F2EC" />
                                            <rect x="30" width="50" height="50" fill="#F7F2EC" />
                                            <rect y="50" width="30" height="30" fill="#F7F2EC" />
                                        </svg>

                                        <svg className="indust-bottom-left-svg absolute bottom-0 left-0" width="50" height="50" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <rect width="50" height="50" fill="#F7F2EC" />
                                        </svg>
                                    </div>

                                    <div className="indust-details-wrapper w-[540px] h-full py-[30px] flex flex-col justify-between">
                                        <h3 className="h1 font-semibold">{item.title}</h3>

                                        <p className="flex flex-col gap-[10px] text-18">
                                            {item.lines.map((line) => (
                                                <span key={line}>{line}</span>
                                            ))}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="projects-controller w-max p-[2px] items-center gap-[6px] relative z-[20] mt-[16px]">
                            <button
                                className="indust-prev-btn hover:cursor-pointer hover:bg-white px-[14px] py-[6px] leading-1 transition-all"
                                type="button"
                                aria-label="previous-button"
                                // onClick={handlePrev}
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
                                className="hover:cursor-pointer hover:bg-white px-[14px] py-[6px] leading-1 transition-all"
                                type="button"
                                aria-label="next-button"
                                onClick={handleNext}
                                disabled={activeIndex === TOTAL - 1}
                                style={{
                                    cursor: activeIndex === TOTAL - 1 ? "not-allowed" : "pointer",
                                    opacity: activeIndex === TOTAL - 1 ? 0.5 : 1,
                                }}
                            >
                                <svg width="16" height="12" viewBox="0 0 16 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path className="arrow-hover-fill" d="M10 12L8.6 10.55L12.15 7H0V5H12.15L8.6 1.45L10 0L16 6L10 12Z" fill="black" />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Industries