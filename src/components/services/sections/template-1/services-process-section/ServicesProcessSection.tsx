"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ServicesProcessSectionData } from "@/types/service";
import "./servicesprocesssection.css";

gsap.registerPlugin(ScrollTrigger);

interface ServicesProcessProps {
	data: ServicesProcessSectionData;
}

interface Measurements {
	activeHeight: number;
	inactiveHeight: number;
	centerTop: number;
	stepGap: number;
	scaleStep: number;
	minScale: number;
	showDesc1OnActive?: boolean;
	showDesc2OnActive: boolean;
	animateDesc1?: boolean;
}

const getMeasurements = (): Measurements => {
	const w = window.innerWidth;
	const h = window.innerHeight;

	if (w <= 400 && h <= 680) {
		return {
			activeHeight: 130,
			inactiveHeight: 80,
			centerTop: 180,
			stepGap: 60,
			scaleStep: 0.1,
			minScale: 0.2,
			showDesc2OnActive: false,
			animateDesc1: true,
		};
	}
	if (w <= 400 && h >= 680) {
		return {
			activeHeight: 130,
			inactiveHeight: 80,
			centerTop: 180,
			stepGap: 63,
			scaleStep: 0.09,
			minScale: 0.09,
			showDesc2OnActive: false,
			animateDesc1: true,
		};
	}
	if (w <= 575) {
		return {
			activeHeight: 150,
			inactiveHeight: 85,
			centerTop: 180,
			stepGap: 65,
			scaleStep: 0.08,
			minScale: 0.62,
			showDesc2OnActive: false,
			animateDesc1: true,
		};
	}
	if (w <= 639) {
		return {
			activeHeight: 180,
			inactiveHeight: 80,
			centerTop: 195,
			stepGap: 105,
			scaleStep: 0.07,
			minScale: 0.6,
			showDesc1OnActive: true,
			showDesc2OnActive: true,
		};
	}
	if (w <= 839) {
		return {
			activeHeight: 230,
			inactiveHeight: 115,
			centerTop: 195,
			stepGap: 95,
			scaleStep: 0.07,
			minScale: 0.1,
			showDesc2OnActive: true,
		};
	}
	if (w <= 991) {
		return {
			activeHeight: 240,
			inactiveHeight: 130,
			centerTop: 312,
			stepGap: 95,
			scaleStep: 0.06,
			minScale: 0.58,
			showDesc2OnActive: true,
		};
	}
	if (w <= 1024 && h <= 770) {
		return {
			activeHeight: 210,
			inactiveHeight: 115,
			centerTop: 160,
			stepGap: 88,
			scaleStep: 0.06,
			minScale: 0.58,
			showDesc2OnActive: true,
		};
	}
	if (w <= 1024) {
		return {
			activeHeight: 240,
			inactiveHeight: 115,
			centerTop: 390,
			stepGap: 88,
			scaleStep: 0.06,
			minScale: 0.58,
			showDesc2OnActive: true,
		};
	}
	if (w <= 1359) {
		return {
			activeHeight: 210,
			inactiveHeight: 115,
			centerTop: 160,
			stepGap: 88,
			scaleStep: 0.06,
			minScale: 0.58,
			showDesc2OnActive: true,
		};
	}
	if (w <= 1439) {
		return {
			activeHeight: 210,
			inactiveHeight: 120,
			centerTop: 170,
			stepGap: 100,
			scaleStep: 0.06,
			minScale: 0.58,
			showDesc2OnActive: true,
		};
	}
	if (w <= 1599) {
		return {
			activeHeight: 210,
			inactiveHeight: 130,
			centerTop: 185,
			stepGap: 102,
			scaleStep: 0.06,
			minScale: 0.58,
			showDesc2OnActive: true,
		};
	}
	if (w <= 1799) {
		return {
			activeHeight: 250,
			inactiveHeight: 148,
			centerTop: 220,
			stepGap: 120,
			scaleStep: 0.06,
			minScale: 0.58,
			showDesc2OnActive: true,
		};
	}
	// Default desktop (>= 1800px)
	return {
		activeHeight: 250,
		inactiveHeight: 148,
		centerTop: 275,
		stepGap: 115,
		scaleStep: 0.06,
		minScale: 0.58,
		showDesc1OnActive: true,
		showDesc2OnActive: true,
	};
};

const ServicesProcessSection = ({ data }: ServicesProcessProps) => {
	const trackRef = useRef<HTMLDivElement>(null);
	const wrapperRef = useRef<HTMLDivElement>(null);
	const cards = data.cards;

	const defaultActiveBg = cards.find((c) => c.activeBgColor)?.activeBgColor || "#061651";
	const defaultActiveTitle = cards.find((c) => c.activeTitleColor)?.activeTitleColor || "#ffffff";
	const defaultActiveText = cards.find((c) => c.activeTextColor)?.activeTextColor || "#ffffff";

	const defaultBg = cards.find((c) => c.bgColor)?.bgColor || "#ffffff";
	const defaultTitle = cards.find((c) => c.titleColor)?.titleColor || "#000000";
	const defaultText = cards.find((c) => c.textColor)?.textColor || "#000000";

	// Total scroll distance for the CSS track (450px per card transition)
	const totalSteps = Math.max(1, cards.length - 1);
	const scrollDistance = totalSteps * 450;

	useEffect(() => {
		const track = trackRef.current;
		const wrapper = wrapperRef.current;
		if (!track || !wrapper || cards.length === 0) return;

		const cardEls = gsap.utils.toArray<HTMLElement>(
			".services-process-card",
			wrapper
		);
		if (!cardEls.length) return;

		let lastActiveIndex = -1;
		let lastWidth = window.innerWidth;

		const applyCardColors = (activeIndex: number) => {
			cardEls.forEach((el, i) => {
				const isActive = i === activeIndex;
				const cardData = cards[i];

				const targetBg = isActive
					? cardData.activeBgColor || defaultActiveBg
					: cardData.bgColor || defaultBg;
				const targetTitle = isActive
					? cardData.activeTitleColor || defaultActiveTitle
					: cardData.titleColor || defaultTitle;
				const targetText = isActive
					? cardData.activeTextColor || defaultActiveText
					: cardData.textColor || defaultText;

				// Let CSS transition handle the smooth 0.25s color fade on mobile
				el.style.backgroundColor = targetBg;

				const numberEl = el.querySelector<HTMLElement>(".services-process-number");
				const titleEl = el.querySelector<HTMLElement>(".services-process-card-text h3");
				const descEls = el.querySelectorAll<HTMLElement>(".services-process-card-text p");

				if (numberEl) numberEl.style.color = targetText;
				if (titleEl) titleEl.style.color = targetTitle;
				descEls.forEach((p) => {
					p.style.color = targetText;
				});
			});
		};

		const setActiveCard = (activeIndex: number, isMobile: boolean) => {
			if (activeIndex === lastActiveIndex) return;
			lastActiveIndex = activeIndex;

			cardEls.forEach((el, i) => {
				el.classList.toggle("is-active", i === activeIndex);
			});

			if (isMobile) {
				applyCardColors(activeIndex);
			}
		};

		const getSlotStyles = (
			el: HTMLElement,
			index: number,
			slot: number,
			m: Measurements,
			isMobile: boolean
		) => {
			const cardData = cards[index];
			const absSlot = Math.abs(slot);
			const isActive = slot === 0;

			const scale = Math.max(m.minScale, 1 - absSlot * m.scaleStep);
			const zIndex = 10 - absSlot;

			let targetPos = m.centerTop;
			if (slot > 0) {
				targetPos = m.centerTop + m.activeHeight - 15 + (slot - 1) * m.stepGap;
			} else if (slot < 0) {
				targetPos = m.centerTop - m.inactiveHeight + 15 + (slot + 1) * m.stepGap;
			}

			const targetBg = isActive
				? cardData.activeBgColor || defaultActiveBg
				: cardData.bgColor || defaultBg;
			const targetTitle = isActive
				? cardData.activeTitleColor || defaultActiveTitle
				: cardData.titleColor || defaultTitle;
			const targetText = isActive
				? cardData.activeTextColor || defaultActiveText
				: cardData.textColor || defaultText;

			const targetHeight = isActive ? m.activeHeight : m.inactiveHeight;

			const numberEl = el.querySelector<HTMLElement>(".services-process-number");
			const titleEl = el.querySelector<HTMLElement>(".services-process-card-text h3");
			const descEls = el.querySelectorAll<HTMLElement>(".services-process-card-text p");
			const desc1El = el.querySelector<HTMLElement>(".services-process-card-text .h6");
			const desc2El = el.querySelector<HTMLElement>(".services-process-card-text .text-18");

			const cardVars: gsap.TweenVars = isMobile
				? {
					y: targetPos,
					top: 0,
					scale,
					height: targetHeight,
					zIndex,
					transformOrigin: "top center",
					xPercent: -50,
					force3D: true,
					ease: "power1.out",
				}
				: {
					top: targetPos,
					scale,
					height: targetHeight,
					backgroundColor: targetBg,
					zIndex,
					transformOrigin: "top center",
					xPercent: -50,
					ease: "none",
				};

			return {
				cardVars,
				numberEl,
				titleEl,
				descEls,
				desc1El,
				desc2El,
				targetTitle,
				targetText,
				isActive,
			};
		};

		let ctx: gsap.Context | null = null;

		const initAnimation = () => {
			ctx?.revert();
			lastActiveIndex = -1;

			ctx = gsap.context(() => {
				const m = getMeasurements();
				const isMobile = window.innerWidth <= 575;

				setActiveCard(0, isMobile);
				wrapper.classList.remove("is-complete");

				cardEls.forEach((el, i) => {
					const s = getSlotStyles(el, i, i, m, isMobile);
					gsap.set(el, s.cardVars);

					if (!isMobile) {
						if (s.numberEl) gsap.set(s.numberEl, { color: s.targetText });
						if (s.titleEl) gsap.set(s.titleEl, { color: s.targetTitle });
						s.descEls.forEach((p) => gsap.set(p, { color: s.targetText }));
					}

					if (s.desc1El) {
						gsap.set(s.desc1El, {
							opacity: m.animateDesc1 ? (s.isActive ? 1 : 0) : 1,
							height: m.animateDesc1 ? (s.isActive ? "auto" : 0) : "auto",
							marginTop: m.animateDesc1 ? (s.isActive ? 12 : 0) : undefined,
							overflow: m.animateDesc1 ? "hidden" : "visible",
						});
					}
					if (s.desc2El) {
						gsap.set(s.desc2El, {
							opacity: s.isActive && m.showDesc2OnActive ? 1 : 0,
						});
					}
				});

				const tl = gsap.timeline({
					scrollTrigger: {
						trigger: track,
						start: "top top",
						end: "bottom bottom",
						scrub: isMobile ? 0.25 : 0.8,
						invalidateOnRefresh: true,
						onUpdate: (self) => {
							const currentIdx = Math.round(self.progress * totalSteps);
							setActiveCard(currentIdx, isMobile);
							wrapper.classList.toggle("is-complete", self.progress >= 0.99);
						},
					},
				});

				for (let activeIdx = 1; activeIdx < cards.length; activeIdx++) {
					const stepLabel = `step-${activeIdx}`;
					tl.addLabel(stepLabel);

					cardEls.forEach((el, i) => {
						const slot = i - activeIdx;
						const s = getSlotStyles(el, i, slot, m, isMobile);

						tl.to(el, { ...s.cardVars, duration: 1 }, stepLabel);

						if (!isMobile) {
							if (s.numberEl) {
								tl.to(s.numberEl, { color: s.targetText, duration: 1, ease: "none" }, stepLabel);
							}
							if (s.titleEl) {
								tl.to(s.titleEl, { color: s.targetTitle, duration: 1, ease: "none" }, stepLabel);
							}
							s.descEls.forEach((p) => {
								tl.to(p, { color: s.targetText, duration: 1, ease: "none" }, stepLabel);
							});
						}

						if (s.desc1El && m.animateDesc1) {
							tl.to(
								s.desc1El,
								{
									opacity: s.isActive ? 1 : 0,
									height: s.isActive ? "auto" : 0,
									marginTop: s.isActive ? 12 : 0,
									duration: isMobile ? 0.35 : 0.6,
									ease: isMobile ? "power1.out" : "none",
								},
								stepLabel
							);
						}
						if (s.desc2El && !m.animateDesc1) {
							tl.to(
								s.desc2El,
								{
									opacity: s.isActive && m.showDesc2OnActive ? 1 : 0,
									duration: 0.6,
									ease: "none",
								},
								stepLabel
							);
						}
					});
				}
			}, trackRef);
		};

		initAnimation();

		let resizeTimer: ReturnType<typeof setTimeout>;
		const handleResize = () => {
			const currentWidth = window.innerWidth;
			// Prevent mobile address bar show/hide from resetting scroll animation
			if (currentWidth <= 575 && currentWidth === lastWidth) return;
			lastWidth = currentWidth;

			clearTimeout(resizeTimer);
			resizeTimer = setTimeout(() => {
				initAnimation();
				ScrollTrigger.refresh();
			}, 200);
		};

		window.addEventListener("resize", handleResize);
		return () => {
			clearTimeout(resizeTimer);
			window.removeEventListener("resize", handleResize);
			ctx?.revert();
		};
	}, [
		cards,
		totalSteps,
		defaultActiveBg,
		defaultActiveTitle,
		defaultActiveText,
		defaultBg,
		defaultTitle,
		defaultText,
	]);

	return (
		<div
			ref={trackRef}
			className="services-process-scroll-track service-process"
			style={{ height: `calc(100vh + ${scrollDistance}px)` }}
		>
			<section className="services-process-section">
				<div className="journey-marker marker-process" aria-hidden="true" />
				<div className="container">
					<div className="services-process-title-text w-[1118px] text-center m-auto">
						<h2 className="font-semibold" style={{ color: data.titleColor }}>
							{data.title}
						</h2>
						<p className="text-18 font-normal mt-[20px]" style={{ color: data.textColor }}>
							{data.description}
						</p>
					</div>

					<div
						ref={wrapperRef}
						className="services-process-card-wrapper w-[100%] flex flex-col items-center mt-[60px] h-[800px] relative z-[10]"
					>
						{cards.map((card, index) => {
							const isFirst = index === 0;
							const bgColor = isFirst ? card.activeBgColor || defaultActiveBg : card.bgColor || defaultBg;
							const titleColor = isFirst ? card.activeTitleColor || defaultActiveTitle : card.titleColor || defaultTitle;
							const textColor = isFirst ? card.activeTextColor || defaultActiveText : card.textColor || defaultText;

							return (
								<div
									key={card.id || index}
									className={`services-process-card services-process-card-${index + 1} ${isFirst ? "is-active" : ""} w-[1000px] h-[250px] rounded-[20px] py-[30px] px-[92px] flex gap-[20px]`}
									style={{ backgroundColor: bgColor }}
								>
									<span className="services-process-number h3 font-semibold" style={{ color: textColor }}>
										{card.numberText}
									</span>

									<div className="services-process-card-text">
										<h3 style={{ color: titleColor }}>{card.title}</h3>
										<p className="h6 font-medium mt-[12px]" style={{ color: textColor }}>
											{card.description1}
										</p>
										<p className="text-18 font-normal mt-[30px]" style={{ color: textColor }}>
											{card.description2}
										</p>
									</div>
								</div>
							);
						})}
					</div>
				</div>
			</section>
		</div>
	);
};

export default ServicesProcessSection;
