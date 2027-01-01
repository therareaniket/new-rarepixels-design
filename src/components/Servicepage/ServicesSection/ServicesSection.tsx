"use client";

import "./services.css";
import Link from "next/link";
import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ServiceSvg, { ServiceSvgType } from "@/components/Global/ServiceSvg";

gsap.registerPlugin(ScrollTrigger);

const SERVICE_TYPES: ServiceSvgType[] = ["ui", "web", "brand", "social"];

const ServicesSection = () => {
	const sectionRef = useRef<HTMLElement | null>(null);
	const [activeIndex, setActiveIndex] = useState(0);

	useLayoutEffect(() => {
		const context = gsap.context(() => {
			if (!sectionRef.current) return;

			const section = sectionRef.current;

			const contentTrack = section.querySelector<HTMLElement>(".services-desktop-text");
			const contentViewport = section.querySelector<HTMLElement>(".services-text-wrapper");
			const circleRotator = section.querySelector<HTMLElement>(".services-circle-rotator");
			const circleWrapper = section.querySelector<HTMLElement>(".services-circle-wrapper");
			const activeDot = section.querySelector<HTMLElement>(".services-active-dot");
			const activeDotPosition = section.querySelector<HTMLElement>(".services-active-dot-position");
			const contentPanels = gsap.utils.toArray<HTMLElement>(".services-text-pointers", section);
			const visualItems = gsap.utils.toArray<HTMLElement>(".services-visuals-items", section);
			const numberItems = gsap.utils.toArray<HTMLElement>(".services-number", section);

			if (
				!contentTrack ||
				!contentViewport ||
				!circleRotator ||
				!circleWrapper ||
				!activeDot ||
				!activeDotPosition ||
				contentPanels.length === 0 ||
				visualItems.length === 0 ||
				numberItems.length === 0
			) {
				return;
			}

			const transitions = contentPanels.length - 1;
			const holdDuration = 0.2;
			const sectionColors = ["#fff", "#fff", "#fff", "#fff", "#fff"];

			const getPanelDistance = () => {
				const trackStyles = window.getComputedStyle(contentTrack);
				const contentGap = Number.parseFloat(trackStyles.rowGap) || 0;
				return contentViewport.offsetHeight + contentGap;
			};

			const getNumberGap = () => {
				const circleStyles = window.getComputedStyle(circleWrapper);
				return Number.parseFloat(circleStyles.getPropertyValue("--number-gap").trim()) || 0;
			};

			const getNumberStartAngle = () => {
				const circleStyles = window.getComputedStyle(circleWrapper);
				return Number.parseFloat(circleStyles.getPropertyValue("--number-start-angle").trim()) || 0;
			};

			const getNumberOffset = (
				property: "--active-number-offset" | "--inactive-number-offset"
			) => {
				const circleStyles = window.getComputedStyle(circleWrapper);
				return Number.parseFloat(circleStyles.getPropertyValue(property).trim()) || 0;
			};

			const getNumberAngle = (index: number) =>
				getNumberStartAngle() + getNumberGap() * index;

			const desktopQuery =
				"(min-width: 1025px), " +
				"(min-width: 840px) and (max-width: 1024px) and (max-height: 770px)";

			const tabletMobileQuery =
				"(max-width: 839px), " +
				"(min-width: 840px) and (max-width: 1024px) and (min-height: 771px)";

			const updateActiveVisual = (progress: number) => {
				const nextIndex = Math.min(
					visualItems.length - 1,
					Math.round(progress * transitions)
				);
				setActiveIndex((prev) => (prev === nextIndex ? prev : nextIndex));
			};

			const media = gsap.matchMedia();

			media.add(desktopQuery, () => {
				gsap.set(section, { backgroundColor: sectionColors[0] });
				gsap.set(contentTrack, { y: 0 });
				gsap.set(contentPanels, {
					clearProps: "position,top,left,inset",
					scale: 0.7,
					autoAlpha: 1,
					transformOrigin: "50% 50%",
				});
				gsap.set(contentPanels[0], { scale: 1 });
				gsap.set(circleRotator, { rotation: 0, transformOrigin: "50% 50%" });
				gsap.set(numberItems, {
					xPercent: -50,
					yPercent: -50,
					rotation: (index) => -getNumberAngle(index),
					opacity: 0.3,
					scale: 0.75,
					paddingLeft: "25px",
					"--current-number-offset": () => `${getNumberOffset("--inactive-number-offset")}px`,
					transformOrigin: "50% 50%",
				});
				gsap.set(numberItems[0], {
					opacity: 1,
					scale: 1,
					paddingLeft: "0",
					"--current-number-offset": () => `${getNumberOffset("--active-number-offset")}px`,
				});
				gsap.set(visualItems, { autoAlpha: 0, scale: 0.65, y: 60, transformOrigin: "50% 50%" });
				gsap.set(visualItems[0], { autoAlpha: 1, scale: 1, y: 0 });
				gsap.set(activeDotPosition, { rotation: getNumberStartAngle(), transformOrigin: "left center" });
				gsap.set(activeDot, { scale: 1, transformOrigin: "50% 50%" });

				const timeline = gsap.timeline({
					defaults: { ease: "none" },
					scrollTrigger: {
						trigger: section,
						start: "top top",
						end: "bottom bottom",
						scrub: 1,
						invalidateOnRefresh: true,
						onRefresh: (self) => updateActiveVisual(self.progress),
						onUpdate: (self) => updateActiveVisual(self.progress),
					},
				});

				timeline.to(contentTrack, { y: () => -(getPanelDistance() * transitions), duration: transitions }, 0);
				timeline.to(circleRotator, { rotation: () => -(getNumberGap() * transitions), duration: transitions }, 0);
				numberItems.forEach((numberItem, index) => {
					timeline.to(
						numberItem,
						{
							rotation: () => {
								const circleRotation = -(getNumberGap() * transitions);
								return -(getNumberAngle(index) + circleRotation);
							},
							duration: transitions,
						},
						0
					);
				});

				for (let index = 1; index < contentPanels.length; index++) {
					const previousVisual = visualItems[index - 1];
					const nextVisual = visualItems[index];
					const nextContent = contentPanels[index];
					const transitionStart = index - 1;
					const transitionMiddle = transitionStart + 0.5;
					const previousNumber = numberItems[index - 1];
					const nextNumber = numberItems[index];

					timeline.to(section, { backgroundColor: sectionColors[index], duration: 0.5 }, transitionMiddle);
					timeline.to(previousVisual, { autoAlpha: 0, scale: 0.7, y: -60, duration: 0.65 }, transitionStart);
					timeline.fromTo(
						nextVisual,
						{ autoAlpha: 0, scale: 0.65, y: 60 },
						{ autoAlpha: 1, scale: 1, y: 0, duration: 0.65, ease: "power2.out", immediateRender: false },
						transitionStart + 0.35
					);
					timeline.fromTo(nextContent, { scale: 0.7 }, { scale: 1, duration: 1, immediateRender: false }, transitionStart);
					timeline.to(activeDotPosition, { rotation: () => getNumberStartAngle() - getNumberGap() * 0.5, duration: 0.5 }, transitionStart);
					timeline.to(activeDot, { scale: 0, duration: 0.5 }, transitionStart);
					timeline.set(activeDotPosition, { rotation: () => getNumberStartAngle() + getNumberGap() * 0.5 }, transitionMiddle);
					timeline.to(activeDotPosition, { rotation: () => getNumberStartAngle(), duration: 0.5 }, transitionMiddle);
					timeline.to(activeDot, { scale: 1, duration: 0.5 }, transitionMiddle);
					timeline.to(
						previousNumber,
						{
							opacity: 0.3,
							scale: 0.75,
							paddingLeft: "25px",
							"--current-number-offset": () => `${getNumberOffset("--inactive-number-offset")}px`,
							duration: 0.5,
							ease: "power2.inOut",
						},
						transitionStart
					);
					timeline.fromTo(
						nextNumber,
						{
							opacity: 0.3,
							scale: 0.75,
							paddingLeft: "25px",
							"--current-number-offset": () => `${getNumberOffset("--inactive-number-offset")}px`,
						},
						{
							opacity: 1,
							scale: 1,
							paddingLeft: "0",
							"--current-number-offset": () => `${getNumberOffset("--active-number-offset")}px`,
							duration: 0.5,
							ease: "power2.inOut",
							immediateRender: false,
						},
						transitionStart
					);
				}

				timeline.to({}, { duration: holdDuration }, transitions);
			});

			media.add(tabletMobileQuery, () => {
				gsap.set(section, { backgroundColor: sectionColors[0] });
				gsap.set(contentTrack, { x: 0, y: 0, clearProps: "transform" });
				gsap.set(contentPanels, {
					position: "absolute",
					inset: 0,
					y: 100,
					scale: 0.9,
					autoAlpha: 0,
					pointerEvents: "none",
					transformOrigin: "50% 50%",
				});
				gsap.set(contentPanels[0], { y: 0, scale: 1, autoAlpha: 1, pointerEvents: "auto" });
				gsap.set(visualItems, { y: 80, scale: 0.8, autoAlpha: 0, transformOrigin: "50% 50%" });
				gsap.set(visualItems[0], { y: 0, scale: 1, autoAlpha: 1 });
				gsap.set(circleRotator, { rotation: 0, transformOrigin: "50% 50%" });
				gsap.set(numberItems, {
					xPercent: -50,
					yPercent: -50,
					rotation: (index) => -getNumberAngle(index),
					opacity: 0.5,
					scale: 0.75,
					transformOrigin: "50% 50%",
				});
				gsap.set(numberItems[0], { opacity: 1, scale: 1 });
				gsap.set(activeDotPosition, { rotation: getNumberStartAngle(), transformOrigin: "left center" });
				gsap.set(activeDot, { scale: 1, transformOrigin: "50% 50%" });

				const mobileTimeline = gsap.timeline({
					defaults: { ease: "none" },
					scrollTrigger: {
						trigger: section,
						start: "top top",
						end: "bottom bottom",
						scrub: 1,
						invalidateOnRefresh: true,
						onRefresh: (self) => updateActiveVisual(self.progress),
						onUpdate: (self) => updateActiveVisual(self.progress),
					},
				});

				mobileTimeline.to(circleRotator, { rotation: () => -(getNumberGap() * transitions), duration: transitions, ease: "none" }, 0);
				numberItems.forEach((numberItem, numberIndex) => {
					mobileTimeline.to(
						numberItem,
						{
							rotation: () => {
								const finalCircleRotation = -(getNumberGap() * transitions);
								return -(getNumberAngle(numberIndex) + finalCircleRotation);
							},
							duration: transitions,
							ease: "none",
						},
						0
					);
				});

				for (let index = 1; index < contentPanels.length; index++) {
					const previousContent = contentPanels[index - 1];
					const nextContent = contentPanels[index];
					const previousVisual = visualItems[index - 1];
					const nextVisual = visualItems[index];
					const transitionStart = index - 1;
					const transitionMiddle = transitionStart + 0.5;
					const previousNumber = numberItems[index - 1];
					const nextNumber = numberItems[index];

					mobileTimeline.to(previousContent, { y: -100, scale: 0.9, autoAlpha: 0, pointerEvents: "none", duration: 0.5, ease: "power2.in" }, transitionStart);
					mobileTimeline.fromTo(nextContent, { y: 100, scale: 0.9, autoAlpha: 0, pointerEvents: "none" }, { y: 0, scale: 1, autoAlpha: 1, pointerEvents: "auto", duration: 0.5, ease: "power2.out", immediateRender: false }, transitionMiddle);
					mobileTimeline.to(previousVisual, { y: -80, scale: 0.8, autoAlpha: 0, duration: 0.45, ease: "power2.in" }, transitionStart);
					mobileTimeline.fromTo(nextVisual, { y: 80, scale: 0.8, autoAlpha: 0 }, { y: 0, scale: 1, autoAlpha: 1, duration: 0.55, ease: "power2.out", immediateRender: false }, transitionStart + 0.45);
					mobileTimeline.to(section, { backgroundColor: sectionColors[index], duration: 0.5, ease: "none" }, transitionMiddle);
					mobileTimeline.to(activeDotPosition, { rotation: () => getNumberStartAngle() - getNumberGap() * 0.5, duration: 0.5, ease: "none" }, transitionStart);
					mobileTimeline.to(activeDot, { scale: 0, duration: 0.5, ease: "none" }, transitionStart);
					mobileTimeline.set(activeDotPosition, { rotation: () => getNumberStartAngle() + getNumberGap() * 0.5 }, transitionMiddle);
					mobileTimeline.to(activeDotPosition, { rotation: () => getNumberStartAngle(), duration: 0.5, ease: "none" }, transitionMiddle);
					mobileTimeline.to(activeDot, { scale: 1, duration: 0.5, ease: "none" }, transitionMiddle);
					mobileTimeline.to(previousNumber, { opacity: 0.5, scale: 0.75, duration: 0.5, ease: "power2.inOut" }, transitionStart);
					mobileTimeline.fromTo(nextNumber, { opacity: 0.5, scale: 0.75 }, { opacity: 1, scale: 1, duration: 0.5, ease: "power2.inOut", immediateRender: false }, transitionStart);
				}

				mobileTimeline.to({}, { duration: holdDuration }, transitions);

				return () => {
					mobileTimeline.scrollTrigger?.kill();
					mobileTimeline.kill();
				};
			});

			return () => {
				media.revert();
			};
		}, sectionRef);

		return () => {
			context.revert();
		};
	}, []);

	return (
		<section ref={sectionRef} id="second-section" className="py-[40px] services-circle-section">
			<div className="services-circle-inner">
				<div className="container relative">
					<div className="services-section-wrapper flex items-center w-[100%]">
						<div className="services-circle-wrapper">
							<div className="services-circle-rotator">
								<div className="services-circle">
									<div className="services-number-position" style={{ "--number-index": 0 } as React.CSSProperties}>
										<span className="services-number font-semibold h2">01</span>
									</div>
									<div className="services-number-position" style={{ "--number-index": 1 } as React.CSSProperties}>
										<span className="services-number font-semibold h2">02</span>
									</div>
									<div className="services-number-position" style={{ "--number-index": 2 } as React.CSSProperties}>
										<span className="services-number font-semibold h2">03</span>
									</div>
									<div className="services-number-position" style={{ "--number-index": 3 } as React.CSSProperties}>
										<span className="services-number font-semibold h2">04</span>
									</div>
								</div>
							</div>

							<div className="services-active-dot-position">
								<div className="services-active-dot">
									<div className="services-active-dot-inner w-[16px] h-[16px] rounded-full bg-[#ED0180]"></div>
								</div>
							</div>
						</div>

<div className="services-card-wrapper services-card-desktop w-[689px] translate-x-[65%]">
	<div className="services-text-wrapper">
		<div className="services-desktop-text">
			<div className="services-ui-ux-text services-text-pointers">
				<h2 className="font-semibold">
					<Link href="/services/ui-ux-design" title="UI/UX Design Services" className="hover:underline">
						UI/UX Design Services
					</Link>
				</h2>
				<p className="font-normal text-18 flex flex-col gap-[18px] mt-[20px] w-[602px]">
					<span>Digital experiences should feel simple, intuitive and purposeful. From the first click to the final conversion, every screen and interaction should help users move forward without confusion. No borrowed templates or design without direction. Just thoughtful experiences that make products easier to use and businesses easier to connect with.</span>
					<span>Research, strategy and visual design come together to turn user insights into meaningful digital journeys. The result is an experience that feels natural, looks distinctive and works smoothly across every touchpoint.</span>
				</p>
				<div className="services-content-chips mt-[60px] flex gap-[12px] flex-wrap">
					<Link href="#" title="Experience Strategy & Research" className="text-18 font-normal py-[8px] px-[20px] rounded-full">Experience Strategy & Research</Link>
					<Link href="#" title="Website Design" className="text-18 font-normal py-[8px] px-[20px] rounded-full">Website Design</Link>
					<Link href="#" title="Product & App Design" className="text-18 font-normal py-[8px] px-[20px] rounded-full">Product & App Design</Link>
					<Link href="#" title="Prototype & Validation" className="text-18 font-normal py-[8px] px-[20px] rounded-full">Prototype & Validation</Link>
					<Link href="#" title="Design Systems" className="text-18 font-normal py-[8px] px-[20px] rounded-full">Design Systems</Link>
					<Link href="#" title="Interface Design" className="text-18 font-normal py-[8px] px-[20px] rounded-full">Interface Design</Link>
					<Link href="#" title="Interaction & Motion Design" className="text-18 font-normal py-[8px] px-[20px] rounded-full">Interaction & Motion Design</Link>
				</div>
			</div>

			<div className="services-web-development-text services-text-pointers">
				<h2 className="font-semibold">
					<Link href="/services/web-development" title="Web & App Development" className="hover:underline">
						Web & App Development
					</Link>
				</h2>
				<p className="font-normal text-18 flex flex-col gap-[18px] mt-[20px] w-[602px]">
					<span>Digital products should do more than look good. They should solve real problems, simplify everyday tasks and create better ways for businesses to operate. From high-performing websites to feature-rich applications, every solution is built for speed, functionality and a seamless user experience.</span>
					<span>Every line of code serves a purpose. Every feature adds value. And every product is developed with the flexibility to adapt, scale and keep pace with changing business needs.</span>
				</p>
				<div className="services-content-chips mt-[60px] flex gap-[12px] flex-wrap">
					<Link href="#" title="Web & Platform Engineering" className="text-18 font-normal py-[8px] px-[20px] rounded-full">Web Engineering</Link>
					<Link href="#" title="SaaS & Product Development" className="text-18 font-normal py-[8px] px-[20px] rounded-full">SaaS & Product Development</Link>
					<Link href="#" title="E-commerce & Marketplace Builds" className="text-18 font-normal py-[8px] px-[20px] rounded-full">E-commerce Builds</Link>
					<Link href="#" title="Mobile App Development" className="text-18 font-normal py-[8px] px-[20px] rounded-full">Mobile Apps</Link>
					<Link href="#" title="API & Systems Integration" className="text-18 font-normal py-[8px] px-[20px] rounded-full">API Integration</Link>
					<Link href="#" title="Progressive & Headless Web" className="text-18 font-normal py-[8px] px-[20px] rounded-full">PWA & Headless Web</Link>
					<Link href="#" title="AI Integration & Automation" className="text-18 font-normal py-[8px] px-[20px] rounded-full">AI & Automation</Link>
				</div>
			</div>

			<div className="services-brand-identity-text services-text-pointers">
				<h2 className="font-semibold">
					<Link href="/services/brand-identity" title="Brand Identity Design" className="hover:underline">
						Brand Identity Design
					</Link>
				</h2>
				<p className="font-normal text-18 flex flex-col gap-[18px] mt-[20px] w-[602px]">
					<span>Your brand is more than a logo. It’s the feeling people associate with your business, the story they remember, and the difference they recognise. We build distinctive brand identities that bring your purpose, personality, and positioning to life.</span>
					<span>From visual identity to the smallest brand detail, every element works together to tell a consistent story. So your brand doesn’t just show up. It stands out, connects with the right people, and stays with them.</span>
				</p>
				<div className="services-content-chips mt-[60px] flex gap-[12px] flex-wrap">
					<Link href="#" title="Brand Strategy & Positioning" className="text-18 font-normal py-[8px] px-[20px] rounded-full">Brand Strategy</Link>
					<Link href="#" title="Visual Identity Design" className="text-18 font-normal py-[8px] px-[20px] rounded-full">Visual Identity</Link>
					<Link href="#" title="Brand Architecture & Guidelines" className="text-18 font-normal py-[8px] px-[20px] rounded-full">Brand Guidelines</Link>
					<Link href="#" title="Packaging & Product Design" className="text-18 font-normal py-[8px] px-[20px] rounded-full">Packaging Design</Link>
					<Link href="#" title="Rebranding & Brand Evolution" className="text-18 font-normal py-[8px] px-[20px] rounded-full">Rebranding</Link>
					<Link href="#" title="Presentation & Collateral Design" className="text-18 font-normal py-[8px] px-[20px] rounded-full">Brand Collateral</Link>
					<Link href="#" title="Graphics & Print Media Design" className="text-18 font-normal py-[8px] px-[20px] rounded-full">Print & Graphic Design</Link>
				</div>
			</div>

			<div className="services-sm-management-text services-text-pointers">
				<h2 className="font-semibold">
					<Link href="/services/social-media-management" title="SM Management" className="hover:underline">
						SM Management
					</Link>
				</h2>
				<p className="font-normal text-18 flex flex-col gap-[18px] mt-[20px] w-[602px]">
					<span>Social media is more than showing up in the feed. It&apos;s about giving people a reason to stop, connect, and remember your brand. We create platform-specific content that reflects your brand&apos;s personality, speaks to the right audience, and keeps your communication consistent.</span>
					<span>From content planning and creative development to publishing and performance tracking, every move has a purpose. We help turn everyday posts into meaningful interactions and a stronger brand presence.</span>
				</p>
				<div className="services-content-chips mt-[60px] flex gap-[12px] flex-wrap">
					<Link href="#" title="Social Strategy" className="text-18 font-normal py-[8px] px-[20px] rounded-full">Social Strategy</Link>
					<Link href="#" title="Content Creation & Design" className="text-18 font-normal py-[8px] px-[20px] rounded-full">Content Creation & Design</Link>
					<Link href="#" title="Social & Performance Marketing" className="text-18 font-normal py-[8px] px-[20px] rounded-full">Social & Performance Marketing</Link>
					<Link href="#" title="Video & Motion Production" className="text-18 font-normal py-[8px] px-[20px] rounded-full">Video & Motion Production</Link>
					<Link href="#" title="Cinematic Content Production" className="text-18 font-normal py-[8px] px-[20px] rounded-full">Cinematic Content Production</Link>
					<Link href="#" title="Community Management" className="text-18 font-normal py-[8px] px-[20px] rounded-full">Community Management</Link>
					<Link href="#" title="Analytics, Audit & Reporting" className="text-18 font-normal py-[8px] px-[20px] rounded-full">Analytics, Audit & Reporting</Link>
				</div>
			</div>
		</div>
	</div>
</div>

						<div className="services-element-wrapper w-[536px] h-[536px] absolute top-[50%] translate-y-[-50%] right-[-8%]">
							<div className="services-visual-wrapper relative">
								{SERVICE_TYPES.map((serviceType, index) => (
									<div
										key={serviceType}
										className={`services-visuals-items flex items-center justify-center ${
											serviceType === "ui"
												? "services-ui-ux w-[100%] h-[100%]"
												: serviceType === "web"
												? "services-web-development w-[80%] h-[80%]"
												: serviceType === "brand"
												? "services-brand-identity w-[80%] h-[80%]"
												: "services-social-media w-[80%] h-[80%]"
										}`}
									>
										{activeIndex === index && <ServiceSvg type={serviceType} />}
									</div>
								))}
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
};

export default ServicesSection;