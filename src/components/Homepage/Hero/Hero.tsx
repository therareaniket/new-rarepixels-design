// "use client";

// import { useCallback, useEffect, useRef, useState } from "react";
// import Link from "next/link";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
// import "./hero.css";

// import UiSvg from "./HeroSvg/UiSvg";
// import WebSvg from "./HeroSvg/WebSvg";
// import { BrandSvg } from "./HeroSvg/BrandSvg";
// import SocialSvg from "./HeroSvg/SocialSvg";
// import {
// 	SvgShatterOverlay,
// 	type SvgShatterOverlayHandle,
// } from "./SvgShatterOverlay";

// gsap.registerPlugin(ScrollTrigger);

// const SHATTER_MIN_WIDTH = 1000;

// interface StageIllustrationProps {
// 	stageIndex: number;
// 	className?: string;
// 	onAnimationComplete?: () => void;
// }

// const StageIllustration = ({
// 	stageIndex,
// 	className = "",
// 	onAnimationComplete,
// }: StageIllustrationProps) => {
// 	switch (stageIndex) {
// 		case 0:
// 			return <UiSvg className={className} onAnimationComplete={onAnimationComplete} />;

// 		case 1:
// 			return <WebSvg className={className} onAnimationComplete={onAnimationComplete} />;

// 		case 2:
// 			return <BrandSvg className={className} onAnimationComplete={onAnimationComplete} />;

// 		case 3:
// 			return <SocialSvg className={className} onAnimationComplete={onAnimationComplete} />;

// 		default:
// 			return <UiSvg className={className} onAnimationComplete={onAnimationComplete} />;
// 	}
// };

// const HERO_STAGES = [
// 	{
// 		index: 0,
// 		title: "UI/UX Design",
// 		subtitle: "Frictionless experiences designed specifically for your users, not adapted from a template.",
// 		imageClass: "hero-ui-svg",
// 		statsnumber: "3800+",
// 		statsdesc: "Hours of UI/UX Design",
// 	},
// 	{
// 		index: 1,
// 		title: "Web & App Development",
// 		subtitle: "Bespoke platforms, SaaS products, and e-commerce builds engineered from the ground up for your exact business requirements.",
// 		imageClass: "web-ui-svg",
// 		statsnumber: "5700+",
// 		statsdesc: "Hours of Custom Development",
// 	},
// 	{
// 		index: 2,
// 		title: "Brand Identity Design",
// 		subtitle: "Original marks, visual systems, and brand architectures conceived from scratch and owned entirely by you.",
// 		imageClass: "brand-ui-svg",
// 		statsnumber: "3300+",
// 		statsdesc: "Hours of Brand Identity Design\u00A0",
// 	},
// 	{
// 		index: 3,
// 		title: "Social Media Management",
// 		subtitle: "Custom design and content strategies built around your brand voice, your audience behaviour, and your business goals.",
// 		imageClass: "social-ui-svg",
// 		statsnumber: "2400+",
// 		statsdesc: "Hours of Social Media Design",
// 	},
// ] as const;

// const WAVE_CONFIG = {
// 	turnsPerLetter: 2,
// 	letterSpinDuration: 1,
// 	waveStagger: 0.035,
// };

// function formatGlyph(char: string) {
// 	return char === " " ? "\u00A0" : char;
// }

// function createDiscSlot(char: string, width: number) {
// 	const slot = document.createElement("span");
// 	slot.className = "disc-wave-slot";
// 	slot.style.width = `${width}px`;

// 	const disc = document.createElement("span");
// 	disc.className = "disc-wave-disc";

// 	const glyph = document.createElement("span");
// 	glyph.className = "disc-wave-glyph";
// 	glyph.textContent = formatGlyph(char);

// 	disc.appendChild(glyph);
// 	slot.appendChild(disc);
// 	return { slot, disc, glyph };
// }

// const DiscWaveText = ({
// 	text,
// 	onWaveComplete,
// }: {
// 	text: string;
// 	onWaveComplete?: () => void;
// }) => {
// 	const lineRef = useRef<HTMLSpanElement>(null);
// 	const rulerRef = useRef<HTMLSpanElement>(null);
// 	const prevTextRef = useRef<string>(text);
// 	const hasMountedRef = useRef<boolean>(false);
// 	const tlRef = useRef<gsap.core.Timeline | null>(null);
// 	const onWaveCompleteRef = useRef(onWaveComplete);

// 	useEffect(() => {
// 		onWaveCompleteRef.current = onWaveComplete;
// 	}, [onWaveComplete]);

// 	useEffect(() => {
// 		const line = lineRef.current;
// 		const ruler = rulerRef.current;
// 		if (!line || !ruler) return;

// 		const measureCharWidth = (ch: string) => {
// 			if (!ch) return 0;
// 			ruler.textContent = formatGlyph(ch);
// 			return ruler.getBoundingClientRect().width;
// 		};

// 		const renderStatic = (phrase: string) => {
// 			line.innerHTML = "";
// 			line.setAttribute("aria-label", phrase);
// 			for (const ch of phrase) {
// 				line.appendChild(createDiscSlot(ch, measureCharWidth(ch)).slot);
// 			}
// 		};

// 		if (!hasMountedRef.current) {
// 			hasMountedRef.current = true;
// 			prevTextRef.current = text;
// 			renderStatic(text);
// 			onWaveCompleteRef.current?.();
// 			return;
// 		}

// 		const fromPhrase = prevTextRef.current;
// 		prevTextRef.current = text;
// 		if (fromPhrase === text) {
// 			onWaveCompleteRef.current?.();
// 			return;
// 		}

// 		tlRef.current?.kill();

// 		const maxLen = Math.max(fromPhrase.length, text.length);
// 		const fromPadLeft = Math.floor((maxLen - fromPhrase.length) / 2);
// 		const toPadLeft = Math.floor((maxLen - text.length) / 2);

// 		const pairs = Array.from({ length: maxLen }, (_, i) => {
// 			const fromChar = fromPhrase[i - fromPadLeft] || "";
// 			const toChar = text[i - toPadLeft] || "";
// 			return {
// 				fromChar,
// 				toChar,
// 				fromWidth: measureCharWidth(fromChar),
// 				toWidth: measureCharWidth(toChar),
// 			};
// 		});

// 		line.innerHTML = "";
// 		line.setAttribute("aria-label", text);

// 		const nodes = pairs.map((pair) => {
// 			const built = createDiscSlot(pair.fromChar, pair.fromWidth);
// 			if (!pair.fromChar) {
// 				gsap.set(built.disc, { scale: 0, opacity: 0 });
// 			}
// 			line.appendChild(built.slot);
// 			return built;
// 		});

// 		const masterTl = gsap.timeline({
// 			onComplete: () => {
// 				renderStatic(text);
// 				onWaveCompleteRef.current?.();
// 			},
// 		});
// 		tlRef.current = masterTl;

// 		const totalRotation = 360 * WAVE_CONFIG.turnsPerLetter;
// 		const halfSpin = WAVE_CONFIG.letterSpinDuration * 0.5;

// 		pairs.forEach((pair, index) => {
// 			const { slot, disc, glyph } = nodes[index];
// 			const startTime = index * WAVE_CONFIG.waveStagger;

// 			const isAppearing = !pair.fromChar && Boolean(pair.toChar);
// 			const isDisappearing = Boolean(pair.fromChar) && !pair.toChar;

// 			masterTl.to(
// 				slot,
// 				{ width: pair.toWidth, duration: WAVE_CONFIG.letterSpinDuration, ease: "power3.inOut" },
// 				startTime
// 			);

// 			masterTl.to(
// 				disc,
// 				{ rotation: totalRotation, duration: WAVE_CONFIG.letterSpinDuration, ease: "power3.inOut" },
// 				startTime
// 			);

// 			if (isAppearing) {
// 				glyph.textContent = formatGlyph(pair.toChar);
// 				masterTl.to(
// 					disc,
// 					{ scale: 1, opacity: 1, duration: WAVE_CONFIG.letterSpinDuration * 0.75, ease: "power2.out" },
// 					startTime + WAVE_CONFIG.letterSpinDuration * 0.15
// 				);
// 			} else if (isDisappearing) {
// 				masterTl.to(
// 					disc,
// 					{ scale: 0, opacity: 0, duration: WAVE_CONFIG.letterSpinDuration * 0.75, ease: "power2.in" },
// 					startTime
// 				);
// 			} else {
// 				masterTl.to(
// 					disc,
// 					{ scale: 0.82, duration: halfSpin, ease: "power2.in" },
// 					startTime
// 				);
// 				masterTl.call(
// 					() => {
// 						glyph.textContent = formatGlyph(pair.toChar);
// 					},
// 					undefined,
// 					startTime + halfSpin
// 				);
// 				masterTl.to(
// 					disc,
// 					{ scale: 1, duration: halfSpin, ease: "power2.out" },
// 					startTime + halfSpin
// 				);
// 			}
// 		});
// 	}, [text]);

// 	useEffect(() => {
// 		return () => {
// 			tlRef.current?.kill();
// 		};
// 	}, []);

// 	return (
// 		<>
// 			<span ref={lineRef} className="disc-wave-line" />
// 			<span ref={rulerRef} className="disc-wave-line disc-wave-measure" aria-hidden="true" />
// 		</>
// 	);
// };

// const Hero = () => {
// 	const sectionRef = useRef<HTMLElement>(null);
// 	const pinInnerRef = useRef<HTMLDivElement>(null);
// 	const shatterOverlayRef = useRef<SvgShatterOverlayHandle | null>(null);

// 	// Pause shatter animation when viewport width is less than 1000px
// 	const [isDesktopViewport, setIsDesktopViewport] = useState<boolean>(false);

// 	// Immediate stage index for heading, subtitle, and stats
// 	const [activeIndex, setActiveIndex] = useState<number>(0);
// 	const currentIndexRef = useRef<number>(0);

// 	// Gated target stage index for the SVG (waits for reassembly when shattered)
// 	const [svgTargetIndex, setSvgTargetIndex] = useState<number>(0);
// 	const svgTargetIndexRef = useRef<number>(0);
// 	const pendingSvgSwapRef = useRef<boolean>(false);

// 	// Controls which SVG is currently mounted & whether its draw + entrance animations have completed
// 	const [displayedSvgIndex, setDisplayedSvgIndex] = useState<number>(0);
// 	const [isSvgAnimComplete, setIsSvgAnimComplete] = useState<boolean>(false);

// 	const isDrawCompleteRef = useRef<boolean>(false);
// 	const isEntranceCompleteRef = useRef<boolean>(true);

// 	const illustrationRef = useRef<HTMLDivElement>(null);
// 	const illustrationTimelineRef = useRef<gsap.core.Timeline | null>(null);

// 	const subtitleRef = useRef<HTMLParagraphElement>(null);
// 	const statsRef = useRef<HTMLDivElement>(null);

// 	useEffect(() => {
// 		const mediaQuery = window.matchMedia(`(min-width: ${SHATTER_MIN_WIDTH}px)`);

// 		const updateViewport = () => {
// 			setIsDesktopViewport(window.innerWidth >= SHATTER_MIN_WIDTH);
// 		};

// 		updateViewport();
// 		mediaQuery.addEventListener("change", updateViewport);
// 		window.addEventListener("resize", updateViewport);

// 		return () => {
// 			mediaQuery.removeEventListener("change", updateViewport);
// 			window.removeEventListener("resize", updateViewport);
// 		};
// 	}, []);

// 	// Flush any pending scroll SVG swap immediately if resized below 1000px mid-transition
// 	useEffect(() => {
// 		if (!isDesktopViewport && pendingSvgSwapRef.current) {
// 			pendingSvgSwapRef.current = false;
// 			const latestStage = currentIndexRef.current;
// 			svgTargetIndexRef.current = latestStage;
// 			setSvgTargetIndex(latestStage);
// 		}
// 	}, [isDesktopViewport]);

// 	const handleTitleWaveComplete = useCallback(() => {
// 		if (!sectionRef.current) return;

// 		const targets = [subtitleRef.current, statsRef.current].filter(Boolean);
// 		if (!targets.length) return;

// 		gsap.context(() => {
// 			gsap.fromTo(
// 				targets,
// 				{ y: 50, opacity: 0 },
// 				{
// 					y: 0,
// 					opacity: 1,
// 					duration: 1.2,
// 					stagger: 0,
// 					ease: "power3.out",
// 					overwrite: "auto",
// 				}
// 			);
// 		}, sectionRef);
// 	}, []);

// 	const syncSvgReadyState = useCallback(() => {
// 		if (isDrawCompleteRef.current && isEntranceCompleteRef.current) {
// 			setIsSvgAnimComplete(true);
// 		}
// 	}, []);

// 	const handleSvgAnimationComplete = useCallback(() => {
// 		isDrawCompleteRef.current = true;
// 		syncSvgReadyState();
// 	}, [syncSvgReadyState]);

// 	const handleReassembleComplete = useCallback(() => {
// 		if (!pendingSvgSwapRef.current) return;
// 		pendingSvgSwapRef.current = false;

// 		const latestStage = currentIndexRef.current;
// 		svgTargetIndexRef.current = latestStage;
// 		setSvgTargetIndex(latestStage);
// 	}, []);

// 	useEffect(() => {
// 		const section = sectionRef.current;
// 		const pinTarget = pinInnerRef.current;
// 		if (!section || !pinTarget) return;

// 		const ctx = gsap.context(() => {
// 			ScrollTrigger.create({
// 				trigger: section,
// 				start: "top top",
// 				end: "+=300%",
// 				pin: pinTarget,
// 				pinSpacing: true,
// 				anticipatePin: 1,
// 				scrub: true,
// 				onUpdate: (self) => {
// 					const total = HERO_STAGES.length;
// 					const clampedProgress = Math.min(self.progress / 0.92, 0.9999);
// 					const nextIndex = Math.min(
// 						total - 1,
// 						Math.max(0, Math.floor(clampedProgress * total))
// 					);

// 					if (nextIndex !== currentIndexRef.current) {
// 						currentIndexRef.current = nextIndex;
// 						// Hide subtitle & stats while title wave transitions, then animate in on complete
// 						const detailTargets = [subtitleRef.current, statsRef.current].filter(Boolean);
// 						if (detailTargets.length) {
// 							gsap.set(detailTargets, { opacity: 0, y: 40, overwrite: "auto" });
// 						}
// 						setActiveIndex(nextIndex);

// 						if (pendingSvgSwapRef.current) {
// 							return;
// 						}

// 						if (nextIndex !== svgTargetIndexRef.current) {
// 							const currentlyShattered =
// 								shatterOverlayRef.current?.isShattered() ?? false;

// 							if (currentlyShattered) {
// 								// Hold only the SVG swap until shattered pieces gather back
// 								pendingSvgSwapRef.current = true;
// 								shatterOverlayRef.current?.forceReassemble();
// 							} else {
// 								svgTargetIndexRef.current = nextIndex;
// 								setSvgTargetIndex(nextIndex);
// 							}
// 						}
// 					}
// 				},
// 			});
// 		}, sectionRef);

// 		const syncTriggers = () => {
// 			ScrollTrigger.sort();
// 			ScrollTrigger.refresh();
// 		};

// 		const refreshTimer = window.setTimeout(syncTriggers, 250);
// 		window.addEventListener("load", syncTriggers);
// 		document.fonts?.ready?.then(syncTriggers);

// 		return () => {
// 			window.clearTimeout(refreshTimer);
// 			window.removeEventListener("load", syncTriggers);
// 			ctx.revert();
// 		};
// 	}, []);

// 	useEffect(() => {
// 		const illustration = illustrationRef.current;
// 		if (!illustration) return;

// 		if (svgTargetIndex === displayedSvgIndex) {
// 			// If user scrolled back to the currently displayed SVG mid-exit, restore it cleanly
// 			illustrationTimelineRef.current?.kill();
// 			gsap.to(illustration, {
// 				autoAlpha: 1,
// 				scale: 1,
// 				rotation: 0,
// 				filter: "blur(0px)",
// 				duration: 0.35,
// 				ease: "power2.out",
// 				clearProps: "filter",
// 				onComplete: () => {
// 					isEntranceCompleteRef.current = true;
// 					syncSvgReadyState();
// 				},
// 			});
// 			return;
// 		}

// 		// Lock shatter interaction immediately when transitioning to a new SVG stage
// 		isDrawCompleteRef.current = false;
// 		isEntranceCompleteRef.current = false;
// 		setIsSvgAnimComplete(false);
// 		illustrationTimelineRef.current?.kill();

// 		const timeline = gsap.timeline();
// 		illustrationTimelineRef.current = timeline;

// 		timeline.to(illustration, {
// 			autoAlpha: 0,
// 			scale: 0.88,
// 			rotation: -10,
// 			filter: "blur(8px)",
// 			duration: 0.4,
// 			ease: "power2.inOut",
// 			onComplete: () => {
// 				setDisplayedSvgIndex(svgTargetIndex);

// 				requestAnimationFrame(() => {
// 					if (!illustrationRef.current) return;
// 					gsap.fromTo(
// 						illustrationRef.current,
// 						{ autoAlpha: 0, scale: 0.88, rotation: 10, filter: "blur(8px)" },
// 						{
// 							autoAlpha: 1,
// 							scale: 1,
// 							rotation: 0,
// 							filter: "blur(0px)",
// 							duration: 0.65,
// 							ease: "power3.out",
// 							clearProps: "filter",
// 							onComplete: () => {
// 								isEntranceCompleteRef.current = true;
// 								syncSvgReadyState();
// 							},
// 						}
// 					);
// 				});
// 			},
// 		});

// 		return () => {
// 			timeline.kill();
// 		};
// 	}, [svgTargetIndex, displayedSvgIndex, syncSvgReadyState]);

// 	const activeStage = HERO_STAGES[activeIndex] ?? HERO_STAGES[0];
// 	const isShatterEnabled = isSvgAnimComplete && isDesktopViewport;

// 	return (
// 		<section ref={sectionRef} id="first-section" className="home-hero overflow-x-clip">
// 			<div ref={pinInnerRef} className="hm-hero-sticky-inner">
// 				{/* Full-screen shatter canvas active ONLY after SVG finishes drawing AND viewport >= 1000px */}
// 				<SvgShatterOverlay
// 					ref={shatterOverlayRef}
// 					containerRef={pinInnerRef}
// 					svgWrapperRef={illustrationRef}
// 					enabled={isShatterEnabled}
// 					stageKey={displayedSvgIndex}
// 					onReassembleComplete={handleReassembleComplete}
// 				/>

// 				<div className="hm-hero-wrapper">
// 					<div className="hm-hero-btm-wrapper bg-[#040E36] pt-[100px] pb-[100px] relative">
// 						<div className="container">
// 							<div className="hm-hero-btm-text flex justify-between items-end">
// 								<div className="hm-hero-btm-text-left w-[460px] text-[#fff]">
// 									<h1 className="font-semibold h2">Building Brands People Choose First.</h1>

// 									<p className="text-18 flex flex-col gap-[18px] py-[30px] text-[#C6C6C6]">
// 										<span className="font-normal">
// 											From original brand identities to custom-engineered digital products conceived from scratch, built to last.
// 										</span>

// 										<span className="font-semibold">Creativity That Businesses Can Measure.</span>
// 									</p>

// 									<Link
// 										href="/Contact"
// 										title="Start Your Project"
// 										className="cyber-cta-btn group relative inline-flex h-[40px] items-center text-white transition-colors duration-200"
// 									>
// 										<span className="relative z-10 flex items-center pl-[20px] pr-[35px] text-14 tracking-[1px] website-link-text">
// 											Start Your Project
// 										</span>

// 										<span className="cyber-pink-pixels" aria-hidden="true">
// 											<span className="cyber-pink-box cyber-pink-lg" />
// 											<span className="cyber-pink-box cyber-pink-sm" />
// 										</span>
// 									</Link>
// 								</div>

// 								<div className="hm-3d-model-artboard w-[500px] h-[500px] flex items-center justify-center absolute left-[50%] translate-x-[-50%] top-[-130px] overflow-visible z-[999]">
// 									<div
// 										ref={illustrationRef}
// 										className="hm-hero-svg-stage hero-illustration-transition flex h-full w-full items-center justify-center"
// 									>
// 										<StageIllustration
// 											key={displayedSvgIndex}
// 											stageIndex={displayedSvgIndex}
// 											className={`hm-stage-svg h-full w-full object-contain ${HERO_STAGES[displayedSvgIndex]?.imageClass ?? ""}`}
// 											onAnimationComplete={handleSvgAnimationComplete}
// 										/>
// 									</div>
// 								</div>

// 								<div className="hm-hero-btm-text-right w-[459px]">
// 									<p className="text-18 flex flex-col gap-[18px] text-[#C6C6C6]">
// 										<span className="font-normal">
// 											Most brands compete for attention. The memorable ones earn it. At RarePixels, we blend strategy, creativity, and technology to create digital experiences that people notice, trust, and return to.
// 										</span>

// 										<span className="font-normal">
// 											Nothing off the shelf. Nothing assembled from parts that existed before you walked in. Everything built for you.
// 										</span>

// 										<span className="font-normal">
// 											RarePixels designs and builds UI/UX, websites, apps, brand identities and social media. Every project starts with your goals, your audience and a blank page.
// 										</span>
// 									</p>
// 								</div>
// 							</div>
// 						</div>
// 					</div>

// 					<div className="hm-hero-text-wrapper relative overflow-hidden bg-white text-center pt-[152px] pb-[115px]">
// 						<h2 className="h1 font-semibold disc-wave-title">
// 							<DiscWaveText
// 								text={activeStage.title}
// 								onWaveComplete={handleTitleWaveComplete}
// 							/>
// 						</h2>

// 						<div className="mt-[32px] hm-hero-'top 150%'-text">
// 							<p ref={subtitleRef} className="text-18 font-normal">{activeStage.subtitle}</p>
// 						</div>

// 						<div ref={statsRef} className="hm-hero-stats absolute bottom-[59px] right-[160px] flex flex-col items-start w-[230px]">
// 							<span className="h2 text-[#ed0180]">{activeStage.statsnumber}</span>
// 							<p className="font-medium text-14">{activeStage.statsdesc}</p>
// 						</div>
// 					</div>
// 				</div>
// 			</div>
// 		</section>
// 	);
// };

// export default Hero;




































"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./hero.css";

import UiSvg from "./HeroSvg/UiSvg";
import type { SvgShatterOverlayHandle } from "./SvgShatterOverlay";

const WebSvg = dynamic(() => import("./HeroSvg/WebSvg"), { ssr: false });
const BrandSvg = dynamic(
	() => import("./HeroSvg/BrandSvg").then((mod) => mod.BrandSvg),
	{ ssr: false }
);
const SocialSvg = dynamic(() => import("./HeroSvg/SocialSvg"), { ssr: false });
const SvgShatterOverlay = dynamic(
	() => import("./SvgShatterOverlay").then((mod) => mod.SvgShatterOverlay),
	{ ssr: false }
);

gsap.registerPlugin(ScrollTrigger);

const SHATTER_MIN_WIDTH = 1000;

interface StageIllustrationProps {
	stageIndex: number;
	className?: string;
	onAnimationComplete?: () => void;
}

const StageIllustration = ({
	stageIndex,
	className = "",
	onAnimationComplete,
}: StageIllustrationProps) => {
	switch (stageIndex) {
		case 0:
			return <UiSvg className={className} onAnimationComplete={onAnimationComplete} />;

		case 1:
			return <WebSvg className={className} onAnimationComplete={onAnimationComplete} />;

		case 2:
			return <BrandSvg className={className} onAnimationComplete={onAnimationComplete} />;

		case 3:
			return <SocialSvg className={className} onAnimationComplete={onAnimationComplete} />;

		default:
			return <UiSvg className={className} onAnimationComplete={onAnimationComplete} />;
	}
};

const HERO_STAGES = [
	{
		index: 0,
		title: "UI/UX Design",
		subtitle: "Frictionless experiences designed specifically for your users, not adapted from a template.",
		imageClass: "hero-ui-svg",
		statsnumber: "3800+",
		statsdesc: "Hours of UI/UX Design",
	},
	{
		index: 1,
		title: "Web & App Development",
		subtitle: "Bespoke platforms, SaaS products, and e-commerce builds engineered from the ground up for your exact business requirements.",
		imageClass: "web-ui-svg",
		statsnumber: "5700+",
		statsdesc: "Hours of Custom Development",
	},
	{
		index: 2,
		title: "Brand Identity Design",
		subtitle: "Original marks, visual systems, and brand architectures conceived from scratch and owned entirely by you.",
		imageClass: "brand-ui-svg",
		statsnumber: "3300+",
		statsdesc: "Hours of Brand Identity Design\u00A0",
	},
	{
		index: 3,
		title: "Social Media Management",
		subtitle: "Custom design and content strategies built around your brand voice, your audience behaviour, and your business goals.",
		imageClass: "social-ui-svg",
		statsnumber: "2400+",
		statsdesc: "Hours of Social Media Design",
	},
] as const;

const WAVE_CONFIG = {
	turnsPerLetter: 2,
	letterSpinDuration: 1,
	waveStagger: 0.035,
};

function formatGlyph(char: string) {
	return char === " " ? "\u00A0" : char;
}

function createDiscSlot(char: string, width?: number) {
	const slot = document.createElement("span");
	slot.className = "disc-wave-slot";
	if (typeof width === "number") {
		slot.style.width = `${width}px`;
	}

	const disc = document.createElement("span");
	disc.className = "disc-wave-disc";

	const glyph = document.createElement("span");
	glyph.className = "disc-wave-glyph";
	glyph.textContent = formatGlyph(char);

	disc.appendChild(glyph);
	slot.appendChild(disc);
	return { slot, disc, glyph };
}

const DiscWaveText = ({
	text,
	onWaveComplete,
}: {
	text: string;
	onWaveComplete?: () => void;
}) => {
	const lineRef = useRef<HTMLSpanElement>(null);
	const rulerRef = useRef<HTMLSpanElement>(null);
	const prevTextRef = useRef<string>(text);
	const hasMountedRef = useRef<boolean>(false);
	const tlRef = useRef<gsap.core.Timeline | null>(null);
	const onWaveCompleteRef = useRef(onWaveComplete);

	useEffect(() => {
		onWaveCompleteRef.current = onWaveComplete;
	}, [onWaveComplete]);

	useEffect(() => {
		const line = lineRef.current;
		const ruler = rulerRef.current;
		if (!line || !ruler) return;

		const measureCharWidth = (ch: string) => {
			if (!ch) return 0;
			ruler.textContent = formatGlyph(ch);
			return ruler.getBoundingClientRect().width;
		};

		// Render static glyphs without synchronous getBoundingClientRect() reflows
		const renderStatic = (phrase: string) => {
			line.innerHTML = "";
			line.setAttribute("aria-label", phrase);
			const fragment = document.createDocumentFragment();
			for (const ch of phrase) {
				fragment.appendChild(createDiscSlot(ch).slot);
			}
			line.appendChild(fragment);
		};

		if (!hasMountedRef.current) {
			hasMountedRef.current = true;
			prevTextRef.current = text;
			renderStatic(text);
			onWaveCompleteRef.current?.();
			return;
		}

		const fromPhrase = prevTextRef.current;
		prevTextRef.current = text;
		if (fromPhrase === text) {
			onWaveCompleteRef.current?.();
			return;
		}

		tlRef.current?.kill();

		const maxLen = Math.max(fromPhrase.length, text.length);
		const fromPadLeft = Math.floor((maxLen - fromPhrase.length) / 2);
		const toPadLeft = Math.floor((maxLen - text.length) / 2);

		const pairs = Array.from({ length: maxLen }, (_, i) => {
			const fromChar = fromPhrase[i - fromPadLeft] || "";
			const toChar = text[i - toPadLeft] || "";
			return {
				fromChar,
				toChar,
				fromWidth: measureCharWidth(fromChar),
				toWidth: measureCharWidth(toChar),
			};
		});

		line.innerHTML = "";
		line.setAttribute("aria-label", text);

		const fragment = document.createDocumentFragment();
		const nodes = pairs.map((pair) => {
			const built = createDiscSlot(pair.fromChar, pair.fromWidth);
			if (!pair.fromChar) {
				gsap.set(built.disc, { scale: 0, opacity: 0 });
			}
			fragment.appendChild(built.slot);
			return built;
		});
		line.appendChild(fragment);

		const masterTl = gsap.timeline({
			onComplete: () => {
				renderStatic(text);
				onWaveCompleteRef.current?.();
			},
		});
		tlRef.current = masterTl;

		const totalRotation = 360 * WAVE_CONFIG.turnsPerLetter;
		const halfSpin = WAVE_CONFIG.letterSpinDuration * 0.5;

		pairs.forEach((pair, index) => {
			const { slot, disc, glyph } = nodes[index];
			const startTime = index * WAVE_CONFIG.waveStagger;

			const isAppearing = !pair.fromChar && Boolean(pair.toChar);
			const isDisappearing = Boolean(pair.fromChar) && !pair.toChar;

			masterTl.to(
				slot,
				{ width: pair.toWidth, duration: WAVE_CONFIG.letterSpinDuration, ease: "power3.inOut" },
				startTime
			);

			masterTl.to(
				disc,
				{ rotation: totalRotation, duration: WAVE_CONFIG.letterSpinDuration, ease: "power3.inOut" },
				startTime
			);

			if (isAppearing) {
				glyph.textContent = formatGlyph(pair.toChar);
				masterTl.to(
					disc,
					{ scale: 1, opacity: 1, duration: WAVE_CONFIG.letterSpinDuration * 0.75, ease: "power2.out" },
					startTime + WAVE_CONFIG.letterSpinDuration * 0.15
				);
			} else if (isDisappearing) {
				masterTl.to(
					disc,
					{ scale: 0, opacity: 0, duration: WAVE_CONFIG.letterSpinDuration * 0.75, ease: "power2.in" },
					startTime
				);
			} else {
				masterTl.to(
					disc,
					{ scale: 0.82, duration: halfSpin, ease: "power2.in" },
					startTime
				);
				masterTl.call(
					() => {
						glyph.textContent = formatGlyph(pair.toChar);
					},
					undefined,
					startTime + halfSpin
				);
				masterTl.to(
					disc,
					{ scale: 1, duration: halfSpin, ease: "power2.out" },
					startTime + halfSpin
				);
			}
		});
	}, [text]);

	useEffect(() => {
		return () => {
			tlRef.current?.kill();
		};
	}, []);

	return (
		<>
			<span ref={lineRef} className="disc-wave-line" />
			<span ref={rulerRef} className="disc-wave-line disc-wave-measure" aria-hidden="true" />
		</>
	);
};

const Hero = () => {
	const sectionRef = useRef<HTMLElement>(null);
	const pinInnerRef = useRef<HTMLDivElement>(null);
	const shatterOverlayRef = useRef<SvgShatterOverlayHandle | null>(null);

	// Pause & skip loading shatter animation when viewport width is less than 1000px
	const [isDesktopViewport, setIsDesktopViewport] = useState<boolean>(false);

	// Immediate stage index for heading, subtitle, and stats
	const [activeIndex, setActiveIndex] = useState<number>(0);
	const currentIndexRef = useRef<number>(0);

	// Gated target stage index for the SVG (waits for reassembly when shattered)
	const [svgTargetIndex, setSvgTargetIndex] = useState<number>(0);
	const svgTargetIndexRef = useRef<number>(0);
	const pendingSvgSwapRef = useRef<boolean>(false);

	// Controls which SVG is currently mounted & whether its draw + entrance animations have completed
	const [displayedSvgIndex, setDisplayedSvgIndex] = useState<number>(0);
	const [isSvgAnimComplete, setIsSvgAnimComplete] = useState<boolean>(false);

	const isDrawCompleteRef = useRef<boolean>(false);
	const isEntranceCompleteRef = useRef<boolean>(true);

	const illustrationRef = useRef<HTMLDivElement>(null);
	const illustrationTimelineRef = useRef<gsap.core.Timeline | null>(null);

	const subtitleRef = useRef<HTMLParagraphElement>(null);
	const statsRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const mediaQuery = window.matchMedia(`(min-width: ${SHATTER_MIN_WIDTH}px)`);

		const updateViewport = (e?: MediaQueryListEvent) => {
			setIsDesktopViewport(e ? e.matches : mediaQuery.matches);
		};

		updateViewport();
		mediaQuery.addEventListener("change", updateViewport);

		return () => {
			mediaQuery.removeEventListener("change", updateViewport);
		};
	}, []);

	// Flush any pending scroll SVG swap immediately if resized below 1000px mid-transition
	useEffect(() => {
		if (!isDesktopViewport && pendingSvgSwapRef.current) {
			pendingSvgSwapRef.current = false;
			const latestStage = currentIndexRef.current;
			svgTargetIndexRef.current = latestStage;
			setSvgTargetIndex(latestStage);
		}
	}, [isDesktopViewport]);

	const handleTitleWaveComplete = useCallback(() => {
		if (!sectionRef.current) return;

		const targets = [subtitleRef.current, statsRef.current].filter(Boolean);
		if (!targets.length) return;

		gsap.context(() => {
			gsap.fromTo(
				targets,
				{ y: 50, opacity: 0 },
				{
					y: 0,
					opacity: 1,
					duration: 1.2,
					stagger: 0,
					ease: "power3.out",
					overwrite: "auto",
				}
			);
		}, sectionRef);
	}, []);

	const syncSvgReadyState = useCallback(() => {
		if (isDrawCompleteRef.current && isEntranceCompleteRef.current) {
			setIsSvgAnimComplete(true);
		}
	}, []);

	const handleSvgAnimationComplete = useCallback(() => {
		isDrawCompleteRef.current = true;
		syncSvgReadyState();
	}, [syncSvgReadyState]);

	const handleReassembleComplete = useCallback(() => {
		if (!pendingSvgSwapRef.current) return;
		pendingSvgSwapRef.current = false;

		const latestStage = currentIndexRef.current;
		svgTargetIndexRef.current = latestStage;
		setSvgTargetIndex(latestStage);
	}, []);

	useEffect(() => {
		const section = sectionRef.current;
		const pinTarget = pinInnerRef.current;
		if (!section || !pinTarget) return;

		let ctx: gsap.Context | null = null;
		let refreshTimer: number | null = null;

		const syncTriggers = () => {
			ScrollTrigger.sort();
			ScrollTrigger.refresh();
		};

		// Defer pin-spacer DOM mutation until after initial paint so LCP is not blocked
		const rafId = window.requestAnimationFrame(() => {
			ctx = gsap.context(() => {
				ScrollTrigger.create({
					trigger: section,
					start: "top top",
					end: "+=300%",
					pin: pinTarget,
					pinSpacing: true,
					anticipatePin: 1,
					scrub: true,
					onUpdate: (self) => {
						const total = HERO_STAGES.length;
						const clampedProgress = Math.min(self.progress / 0.92, 0.9999);
						const nextIndex = Math.min(
							total - 1,
							Math.max(0, Math.floor(clampedProgress * total))
						);

						if (nextIndex !== currentIndexRef.current) {
							currentIndexRef.current = nextIndex;
							const detailTargets = [subtitleRef.current, statsRef.current].filter(Boolean);
							if (detailTargets.length) {
								gsap.set(detailTargets, { opacity: 0, y: 40, overwrite: "auto" });
							}
							setActiveIndex(nextIndex);

							if (pendingSvgSwapRef.current) {
								return;
							}

							if (nextIndex !== svgTargetIndexRef.current) {
								const currentlyShattered =
									shatterOverlayRef.current?.isShattered() ?? false;

								if (currentlyShattered) {
									pendingSvgSwapRef.current = true;
									shatterOverlayRef.current?.forceReassemble();
								} else {
									svgTargetIndexRef.current = nextIndex;
									setSvgTargetIndex(nextIndex);
								}
							}
						}
					},
				});
			}, sectionRef);

			refreshTimer = window.setTimeout(syncTriggers, 250);
			window.addEventListener("load", syncTriggers);
			document.fonts?.ready?.then(syncTriggers);
		});

		return () => {
			window.cancelAnimationFrame(rafId);
			if (refreshTimer !== null) window.clearTimeout(refreshTimer);
			window.removeEventListener("load", syncTriggers);
			ctx?.revert();
		};
	}, []);

	useEffect(() => {
		const illustration = illustrationRef.current;
		if (!illustration) return;

		if (svgTargetIndex === displayedSvgIndex) {
			illustrationTimelineRef.current?.kill();
			gsap.to(illustration, {
				autoAlpha: 1,
				scale: 1,
				rotation: 0,
				filter: "blur(0px)",
				duration: 0.35,
				ease: "power2.out",
				clearProps: "filter",
				onComplete: () => {
					isEntranceCompleteRef.current = true;
					syncSvgReadyState();
				},
			});
			return;
		}

		isDrawCompleteRef.current = false;
		isEntranceCompleteRef.current = false;
		setIsSvgAnimComplete(false);
		illustrationTimelineRef.current?.kill();

		const timeline = gsap.timeline();
		illustrationTimelineRef.current = timeline;

		timeline.to(illustration, {
			autoAlpha: 0,
			scale: 0.88,
			rotation: -10,
			filter: "blur(8px)",
			duration: 0.4,
			ease: "power2.inOut",
			onComplete: () => {
				setDisplayedSvgIndex(svgTargetIndex);

				requestAnimationFrame(() => {
					if (!illustrationRef.current) return;
					gsap.fromTo(
						illustrationRef.current,
						{ autoAlpha: 0, scale: 0.88, rotation: 10, filter: "blur(8px)" },
						{
							autoAlpha: 1,
							scale: 1,
							rotation: 0,
							filter: "blur(0px)",
							duration: 0.65,
							ease: "power3.out",
							clearProps: "filter",
							onComplete: () => {
								isEntranceCompleteRef.current = true;
								syncSvgReadyState();
							},
						}
					);
				});
			},
		});

		return () => {
			timeline.kill();
		};
	}, [svgTargetIndex, displayedSvgIndex, syncSvgReadyState]);

	const activeStage = HERO_STAGES[activeIndex] ?? HERO_STAGES[0];
	const isShatterEnabled = isSvgAnimComplete && isDesktopViewport;

	return (
		<section ref={sectionRef} id="first-section" className="home-hero overflow-x-clip">
			<div ref={pinInnerRef} className="hm-hero-sticky-inner">
				{/* Only mount and load shatter overlay on desktop viewports (>= 1000px) */}
				{isDesktopViewport && (
					<SvgShatterOverlay
						ref={shatterOverlayRef}
						containerRef={pinInnerRef}
						svgWrapperRef={illustrationRef}
						enabled={isShatterEnabled}
						stageKey={displayedSvgIndex}
						onReassembleComplete={handleReassembleComplete}
					/>
				)}

				<div className="hm-hero-wrapper">
					<div className="hm-hero-btm-wrapper bg-[#040E36] pt-[100px] pb-[100px] relative">
						<div className="container">
							<div className="hm-hero-btm-text flex justify-between items-end">
								<div className="hm-hero-btm-text-left w-[460px] text-[#fff]">
									<h1 className="font-semibold h2">Building Brands People Choose First.</h1>

									<p className="text-18 flex flex-col gap-[18px] py-[30px] text-[#C6C6C6]">
										<span className="font-normal">
											From original brand identities to custom-engineered digital products conceived from scratch, built to last.
										</span>

										<span className="font-semibold">Creativity That Businesses Can Measure.</span>
									</p>

									<Link
										href="/Contact"
										title="Start Your Project"
										className="cyber-cta-btn group relative inline-flex h-[40px] items-center text-white transition-colors duration-200"
									>
										<span className="relative z-10 flex items-center pl-[20px] pr-[35px] text-14 tracking-[1px] website-link-text">
											Start Your Project
										</span>

										<span className="cyber-pink-pixels" aria-hidden="true">
											<span className="cyber-pink-box cyber-pink-lg" />
											<span className="cyber-pink-box cyber-pink-sm" />
										</span>
									</Link>
								</div>

								<div className="hm-3d-model-artboard w-[500px] h-[500px] flex items-center justify-center absolute left-[50%] translate-x-[-50%] top-[-130px] overflow-visible z-[999]">
									<div
										ref={illustrationRef}
										className="hm-hero-svg-stage hero-illustration-transition flex h-full w-full items-center justify-center"
									>
										<StageIllustration
											key={displayedSvgIndex}
											stageIndex={displayedSvgIndex}
											className={`hm-stage-svg h-full w-full object-contain ${HERO_STAGES[displayedSvgIndex]?.imageClass ?? ""}`}
											onAnimationComplete={handleSvgAnimationComplete}
										/>
									</div>
								</div>

								<div className="hm-hero-btm-text-right w-[459px]">
									<p className="text-18 flex flex-col gap-[18px] text-[#C6C6C6]">
										<span className="font-normal">
											Most brands compete for attention. The memorable ones earn it. At RarePixels, we blend strategy, creativity, and technology to create digital experiences that people notice, trust, and return to.
										</span>

										<span className="font-normal">
											Nothing off the shelf. Nothing assembled from parts that existed before you walked in. Everything built for you.
										</span>

										<span className="font-normal">
											RarePixels designs and builds UI/UX, websites, apps, brand identities and social media. Every project starts with your goals, your audience and a blank page.
										</span>
									</p>
								</div>
							</div>
						</div>
					</div>

					<div className="hm-hero-text-wrapper relative overflow-hidden bg-white text-center pt-[152px] pb-[115px]">
						<h2 className="h1 font-semibold disc-wave-title">
							<DiscWaveText
								text={activeStage.title}
								onWaveComplete={handleTitleWaveComplete}
							/>
						</h2>

						<div className="mt-[32px] hm-hero-'top 150%'-text">
							<p ref={subtitleRef} className="text-18 font-normal">{activeStage.subtitle}</p>
						</div>

						<div ref={statsRef} className="hm-hero-stats absolute bottom-[59px] right-[160px] flex flex-col items-start w-[230px]">
							<span className="h2 text-[#ed0180]">{activeStage.statsnumber}</span>
							<p className="font-medium text-14">{activeStage.statsdesc}</p>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
};

export default Hero;