"use client"

import { useRef } from "react"
import Image from "next/image"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useGSAP } from "@gsap/react"
import "./clientele.css"

gsap.registerPlugin(ScrollTrigger)

interface ClientLogoItem {
    name: string
    width: number
    height: number
    borderClass: string
}

interface LogoCardProps { item: ClientLogoItem }

const BASE_PATH = "/hm-client-section"
const CARD_BASE_CLASS = "w-[320px] h-[174px] border-[2px] border-[#d8d8d8] clientele-logo-card"

const DESKTOP_ROWS: ClientLogoItem[][] = [
    [
        { name: "djk", width: 190, height: 56, borderClass: "border-b-0 border-r-0 rounded-tl-[20px]" },
        { name: "vnc", width: 111, height: 130, borderClass: "border-b-0 rounded-tr-[20px]" },
    ],
    [
        { name: "dfolds", width: 258, height: 58, borderClass: "border-b-0 border-r-0 rounded-tl-[20px]" },
        { name: "blupeak", width: 133, height: 125, borderClass: "border-b-0 border-r-0" },
        { name: "achordix", width: 108, height: 110, borderClass: "border-b-0" },
    ],
    [
        { name: "mugoray", width: 188, height: 121, borderClass: "border-r-0 rounded-tl-[20px]" },
        { name: "coglateral", width: 270, height: 63, borderClass: "border-r-0" },
        { name: "autobot", width: 266, height: 44, borderClass: "border-r-0" },
        { name: "seereen", width: 224, height: 36, borderClass: "border-r-0" },
        { name: "steamovap", width: 250, height: 89, borderClass: "" },
    ],
    [
        { name: "pious", width: 203, height: 80, borderClass: "border-t-0 border-r-0 rounded-bl-[20px]" },
        { name: "unipharma", width: 242, height: 62, borderClass: "border-t-0 border-r-0" },
        { name: "flashbook", width: 256, height: 31, borderClass: "border-t-0 border-r-0" },
        { name: "love", width: 163, height: 138, borderClass: "border-t-0 border-r-0" },
        { name: "ventek", width: 190, height: 56, borderClass: "border-t-0 rounded-br-[20px]" },
    ],
]

const MOBILE_ROWS: ClientLogoItem[][] = [
    [
        { name: "djk", width: 190, height: 56, borderClass: "border-b-0 rounded-tl-[10px] rounded-tr-[10px]" },
    ],
    [
        { name: "vnc", width: 111, height: 130, borderClass: "border-r-0 border-b-0 rounded-tl-[10px]" },
        { name: "dfolds", width: 258, height: 58, borderClass: "border-b-0" },
    ],
    [
        { name: "blupeak", width: 133, height: 125, borderClass: "border-r-0 border-b-0 rounded-tl-[10px]" },
        { name: "achordix", width: 108, height: 110, borderClass: "border-r-0 border-b-0" },
        { name: "mugoray", width: 188, height: 121, borderClass: "border-b-0" },
    ],
    [
        { name: "coglateral", width: 270, height: 63, borderClass: "border-r-0" },
        { name: "autobot", width: 266, height: 44, borderClass: "border-r-0" },
        { name: "seereen", width: 224, height: 36, borderClass: "" },
    ],
    [
        { name: "steamovap", width: 250, height: 89, borderClass: "border-t-0 border-r-0" },
        { name: "pious", width: 203, height: 80, borderClass: "border-t-0 border-r-0" },
        { name: "unipharma", width: 242, height: 62, borderClass: "border-t-0" },
    ],
    [
        { name: "flashbook", width: 256, height: 31, borderClass: "border-t-0 rounded-bl-[10px] border-r-0" },
        { name: "love", width: 163, height: 138, borderClass: "border-t-0 border-r-0" },
        { name: "ventek", width: 190, height: 56, borderClass: "border-t-0 rounded-br-[10px]" },
    ],
]

const LogoCard = ({ item }: LogoCardProps) => {
    const { name, width, height, borderClass } = item

    return (
        <div className={`${CARD_BASE_CLASS} ${borderClass}`.trim()}>
            <div className="client-logos-animate">
                <Image className="face client-logo-img front" src={`${BASE_PATH}/${name}-logo.png`} alt={`${name}-logo`} width={width} height={height} />
                <Image className="face client-logo-img back" src={`${BASE_PATH}/${name}-color-logo.png`} alt={`${name}-color-logo`} width={width} height={height} />
            </div>
        </div>
    )
}

const Clientele = () => {
    const sectionRef = useRef<HTMLElement>(null)

    useGSAP(() => {
        const mm = gsap.matchMedia()

        const animateRowsFromBottom = (wrapperSelector: string) => {
            const wrapper = sectionRef.current?.querySelector(wrapperSelector)
            if (!wrapper) return

            const rows = gsap.utils.toArray<HTMLElement>(".clientele-logos", wrapper)
            if (!rows.length) return

            gsap.from([...rows].reverse(), {
                xPercent: -100,
                opacity: 0,
                duration: 1,
                ease: "power3.out",
                stagger: 0.40,
                clearProps: "transform,opacity",
                scrollTrigger: {
                    trigger: wrapper,
                    start: "top 40%",
                    once: true,
                },
            })
        }

        // 640px–839px uses desktop rows
        mm.add("(min-width: 640px) and (max-width: 839px)", () => {
            animateRowsFromBottom(".clientele-logos-desktop")
        })

        // Below 640px uses mobile rows
        mm.add("(max-width: 639px)", () => {
            animateRowsFromBottom(".clientele-logos-mobile")
        })
    }, { scope: sectionRef })

    return (
        <section ref={sectionRef} className="section clientele-section" style={{ paddingTop: 0 }}>
            <div className="container relative">
                <div className="clientele-text absolute top-0">
                    <h2 className="font-semibold">Brands We Partnered With Last Year</h2>

                    <p className="text-18 font-normal w-[585px] mt-[20px]">
                        A selection of the businesses RarePixels designed and built for over the past year, across UI/UX, development, branding and social media.
                    </p>
                </div>

                <div className="clientele-logos-wrapper clientele-logos-desktop flex flex-col">
                    {DESKTOP_ROWS.map((row, rowIndex) => (
                        <div key={`desktop-row-${rowIndex}`} className="clientele-logos flex justify-end">
                            {row.map((item) => (
                                <LogoCard key={`desktop-${item.name}`} item={item} />
                            ))}
                        </div>
                    ))}
                </div>

                <div className="clientele-logos-wrapper clientele-logos-mobile hidden max-sm:flex flex-col">
                    {MOBILE_ROWS.map((row, rowIndex) => (
                        <div key={`mobile-row-${rowIndex}`} className="clientele-logos flex justify-end">
                            {row.map((item) => (
                                <LogoCard key={`mobile-${item.name}`} item={item} />
                            ))}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Clientele