"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ServicesBuildForData } from "@/types/service";
import "./servicesbuildforsection.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface ServicesBuildForProps {
    data: ServicesBuildForData;
}

const CARD_SIZE_CLASSES = [
    "w-[340px] h-[340px]",
    "w-[370px] h-[370px]",
    "w-[400px] h-[400px]",
    "w-[430px] h-[430px]",
];

const RIGHT_PEEK_OFFSETS = [80, 60, 40, 20];
const LEFT_STACK_STEP = 40;

const ServicesBuildForSection = ({ data }: ServicesBuildForProps) => {
    const trackRef = useRef<HTMLDivElement>(null);
    const sectionRef = useRef<HTMLElement>(null);
    const wrapperRef = useRef<HTMLDivElement>(null);
    const numberContainerRef = useRef<HTMLDivElement>(null);
    const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
    const numRefs = useRef<(HTMLButtonElement | null)[]>([]);

    const [activeIndex, setActiveIndex] = useState(0);
    const [c1, c2, c3, c4] = data.cards;

    const applyMobileSlide = (targetIndex: number, immediate = false) => {
        const wrapper = wrapperRef.current;
        const numberContainer = numberContainerRef.current;
        const cards = cardRefs.current.filter((el): el is HTMLDivElement => Boolean(el));
        const nums = numRefs.current.filter((el): el is HTMLButtonElement => Boolean(el));

        if (!wrapper || !numberContainer || cards.length < 4 || nums.length < 4) return;

        const clamped = Math.max(0, Math.min(3, targetIndex));
        const gap = parseFloat(getComputedStyle(wrapper).columnGap || getComputedStyle(wrapper).gap || "20") || 20;
        const containerRect = numberContainer.getBoundingClientRect();
        const containerPaddingLeft = parseFloat(getComputedStyle(numberContainer).paddingLeft) || 0;
        const leftAnchor = containerRect.left + containerPaddingLeft;

        const targetCard = cards[clamped];
        const currentCardX = (gsap.getProperty(targetCard, "x") as number) || 0;
        const baseCardLeft = targetCard.getBoundingClientRect().left - currentCardX;
        const trackShiftX = leftAnchor - baseCardLeft;

        cards.forEach((card, idx) => {
            const distanceFromActive = idx - clamped;
            const xVal =
                distanceFromActive < 0
                    ? trackShiftX - (Math.abs(distanceFromActive) * (card.offsetWidth + gap) + 120)
                    : trackShiftX;

            const cardProps = {
                x: xVal,
                zIndex: idx === clamped ? 4 : 3 - Math.abs(distanceFromActive),
            };

            if (immediate) {
                gsap.set(card, cardProps);
            } else {
                gsap.to(card, {
                    ...cardProps,
                    duration: 0.55,
                    ease: "power2.inOut",
                    overwrite: "auto",
                });
            }
        });

        nums.forEach((numEl, idx) => {
            const isActive = idx === clamped;
            const isInLeftStack = idx <= clamped;

            const currentX = (gsap.getProperty(numEl, "x") as number) || 0;
            const baseLeft = numEl.getBoundingClientRect().left - currentX;

            const targetX = isInLeftStack
                ? leftAnchor + idx * LEFT_STACK_STEP - baseLeft
                : 0;

            const zIndex = isActive
                ? 20
                : isInLeftStack
                  ? 10 + idx
                  : 4 - idx;

            const btnProps = {
                x: targetX,
                backgroundColor: isActive ? data.activeBtnBgColor : data.btnBgColor,
                color: isActive ? data.activeBtnTextColor : data.btnTextColor,
                opacity: 1,
                zIndex,
            };

            if (immediate) {
                gsap.set(numEl, btnProps);
            } else {
                gsap.to(numEl, {
                    ...btnProps,
                    duration: 0.55,
                    ease: "power2.inOut",
                    overwrite: "auto",
                });
            }
        });
    };

    useGSAP(
        () => {
            const mm = gsap.matchMedia();

            mm.add("(min-width: 992px)", () => {
                const track = trackRef.current;
                const section = sectionRef.current;
                const wrapper = wrapperRef.current;
                const numberContainer = numberContainerRef.current;
                if (!track || !section || !wrapper || !numberContainer) return;

                const cards = cardRefs.current.filter((el): el is HTMLDivElement => Boolean(el));
                const nums = numRefs.current.filter((el): el is HTMLButtonElement => Boolean(el));
                if (cards.length < 4 || nums.length < 4) return;

                // Keep desktop (>= 992px) buttons on default colors
                gsap.set(nums, {
                    backgroundColor: data.btnBgColor,
                    color: data.btnTextColor,
                });

                const getNumBaseLefts = () => {
                    const prevX = nums.map((el) => Number(gsap.getProperty(el, "x")) || 0);
                    gsap.set(nums, { x: 0 });
                    const lefts = nums.map((el) => el.getBoundingClientRect().left);
                    nums.forEach((el, i) => gsap.set(el, { x: prevX[i] }));
                    return lefts;
                };

                let numBaseLefts = getNumBaseLefts();
                const currentNumX = [0, 0, 0, 0];
                const numSetX = nums.map(
                    (numEl) => gsap.quickSetter(numEl, "x", "px") as (val: number) => void
                );

                const getBounds = () => {
                    const rect = numberContainer.getBoundingClientRect();
                    const styles = getComputedStyle(numberContainer);
                    return {
                        minLeft: rect.left + (parseFloat(styles.paddingLeft) || 0),
                        maxRight: rect.right - (parseFloat(styles.paddingRight) || 0),
                    };
                };

                let bounds = getBounds();

                const getCardPeekX = (card: HTMLElement, idx: number) => {
                    const sectionRect = section.getBoundingClientRect();
                    const currentX = (gsap.getProperty(card, "x") as number) || 0;
                    const baseLeft = card.getBoundingClientRect().left - currentX;
                    const targetLeft = sectionRect.right - RIGHT_PEEK_OFFSETS[idx];
                    return targetLeft - baseLeft;
                };

                cards.forEach((card, idx) => {
                    gsap.set(card, {
                        x: () => getCardPeekX(card, idx),
                        zIndex: idx + 1,
                        opacity: 1,
                    });
                });

                const syncTick = () => {
                    cards.forEach((card, idx) => {
                        const numEl = nums[idx];
                        const cardLeft = card.getBoundingClientRect().left;
                        const maxLeft = bounds.maxRight - numEl.offsetWidth;

                        const targetX =
                            cardLeft >= maxLeft
                                ? 0
                                : Math.max(bounds.minLeft, cardLeft) - numBaseLefts[idx];

                        currentNumX[idx] = gsap.utils.interpolate(currentNumX[idx], targetX, 0.22);
                        numSetX[idx](currentNumX[idx]);
                    });
                };

                gsap.ticker.add(syncTick);

                const tl = gsap.timeline({
                    scrollTrigger: {
                        trigger: track,
                        start: "top top",
                        end: "bottom bottom",
                        scrub: 1.4,
                        invalidateOnRefresh: true,
                        onRefresh: () => {
                            bounds = getBounds();
                            numBaseLefts = getNumBaseLefts();
                        },
                    },
                });

                const stepDuration = 1.8;
                const stepGap = 2.3;

                [0, 1, 2, 3].forEach((idx) => {
                    const startAt = idx * stepGap;

                    tl.to(
                        cards[idx],
                        {
                            x: 0,
                            duration: stepDuration,
                            ease: "sine.inOut",
                        },
                        startAt
                    );
                });

                tl.to({}, { duration: 1.2 });

                return () => {
                    gsap.ticker.remove(syncTick);
                };
            });

            mm.add("(max-width: 991px)", () => {
                gsap.set(cardRefs.current, { clearProps: "transform,zIndex" });
                gsap.set(numRefs.current, { clearProps: "transform,opacity,zIndex" });
                applyMobileSlide(activeIndex, true);
            });

            return () => mm.revert();
        },
        { scope: trackRef, dependencies: [data] }
    );

    const handleSelectSlide = (index: number) => {
        if (typeof window !== "undefined" && window.innerWidth >= 992) return;
        setActiveIndex(index);
        applyMobileSlide(index, false);
    };

    const cardData = [c1, c2, c3, c4];

    return (
        <div ref={trackRef} className="services-for-sticky-track">
            <section ref={sectionRef} className="services-for-section section bg-[#FFFFFF]">
                <div className="container">
                    <div className="services-for-section-text w-[820px]">
                        <h2 className="font-semibold" style={{ color: data.titleColor }}>
                            {data.title}
                        </h2>
                        <p className="text-18 font-normal mt-[20px]" style={{ color: data.descriptionColor }}>
                            {data.description}
                        </p>
                    </div>

                    <div
                        ref={wrapperRef}
                        className="services-for-card-wrapper services-for-card-wrapper-desktop relative h-[430px] mt-[60px] flex items-end gap-[20px]"
                    >
                        {cardData.map((card, idx) => (
                            <div
                                key={idx}
                                ref={(el) => {
                                    cardRefs.current[idx] = el;
                                }}
                                className={`services-for-card services-for-card-${idx + 1} ${CARD_SIZE_CLASSES[idx]} rounded-[20px] p-[30px]`}
                                style={{ backgroundColor: card.bgColor }}
                            >
                                <h3 className="h4 font-semibold" style={{ color: card.titleColor }}>
                                    {card.title}
                                </h3>
                                <p className="text-18 font-normal mt-[20px]" style={{ color: card.textColor }}>
                                    {card.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="services-for-card-number-wrapper h-[45px] relative mt-[30px]">
                    <div>
                        <span
                            className="services-for-line absolute w-[100%] h-[2px]"
                            style={{ backgroundColor: data.lineHeightBgColor }}
                        ></span>

                        <div ref={numberContainerRef} className="container relative">
                            {[0, 1, 2, 3].map((idx) => {
                                const isActive = idx === activeIndex;
                                return (
                                    <button
                                        key={idx}
                                        type="button"
                                        ref={(el) => {
                                            numRefs.current[idx] = el;
                                        }}
                                        onClick={() => handleSelectSlide(idx)}
                                        aria-pressed={isActive}
                                        className={`absolute appearance-none services-for-number services-for-number-${idx + 1} px-[30px] py-[8px] text-18 font-semibold border cursor-pointer`}
                                        style={{
                                            backgroundColor: data.btnBgColor,
                                            color: data.btnTextColor,
                                            borderColor: data.btnBorderColor,
                                        }}
                                    >
                                        {idx + 1}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default ServicesBuildForSection;