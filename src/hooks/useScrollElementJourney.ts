"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export interface JourneyStep {
	section: string;
	marker: string;
	zIndex?: number;
	rotation?: number;
}

export function useScrollElementJourney(
	targetSelector: string,
	steps: JourneyStep[]
) {
	useEffect(() => {
		const mm = gsap.matchMedia();

		mm.add("(min-width: 991px)", () => {
			let masterTrigger: ScrollTrigger | null = null;
			let masterTl: gsap.core.Timeline | null = null;

			const buildJourney = () => {
				const target = document.querySelector(targetSelector) as HTMLElement | null;
				if (!target) return;

				const validSteps = steps.filter(
					(step) =>
						document.querySelector(step.section) &&
						document.querySelector(step.marker)
				);

				if (validSteps.length < 2) return;

				const originalPosition = getComputedStyle(target).position;
				gsap.set(target, {
					position: originalPosition,
					clearProps: "x,y,scale,rotation,zIndex,left,top,filter",
				});

				const originRect = target.getBoundingClientRect();
				const originCenterX = originRect.left + originRect.width / 2 + window.scrollX;
				const originCenterY = originRect.top + originRect.height / 2 + window.scrollY;

				interface Keyframe {
					scrollY: number;
					x: number;
					y: number;
					scale: number;
					rotation: number;
					zIndex: number;
					isHold?: boolean;
				}

				interface HoldRange {
					start: number;
					end: number;
					fixedLeft: number;
					fixedTop: number;
					scale: number;
					rotation: number;
					zIndex: number;
				}

				const keyframes: Keyframe[] = [];
				const holdRanges: HoldRange[] = [];

				validSteps.forEach((step, index) => {
					if (index === 0) {
						keyframes.push({
							scrollY: 0,
							x: 0,
							y: 0,
							scale: 1,
							rotation: step.rotation ?? 0,
							zIndex: step.zIndex ?? 5,
						});
						return;
					}

					const sectionEl = document.querySelector(step.section) as HTMLElement;
					const markerEl = document.querySelector(step.marker) as HTMLElement;
					const sectionRect = sectionEl.getBoundingClientRect();
					const markerRect = markerEl.getBoundingClientRect();

					const sectionTopDoc = sectionRect.top + window.scrollY;
					const cx = markerRect.left + markerRect.width / 2 + window.scrollX;
					const cy = markerRect.top + markerRect.height / 2 + window.scrollY;

					const x = cx - originCenterX;
					const y = cy - originCenterY;
					const scale = markerRect.width / originRect.width;
					const rotation = step.rotation ?? 0;
					const zIndex = step.zIndex ?? 20;

					const isSticky =
						step.section === ".service-buildfor" ||
						step.section === ".service-process";

					if (isSticky) {
						const innerSection = sectionEl.querySelector("section") as HTMLElement | null;
						const innerHeight = innerSection ? innerSection.offsetHeight : window.innerHeight;
						const holdDistance = Math.max(0, sectionEl.offsetHeight - innerHeight);

						const markerViewportTop = markerRect.top - sectionRect.top;
						const markerViewportLeft = markerRect.left;

						holdRanges.push({
							start: sectionTopDoc,
							end: sectionTopDoc + holdDistance,
							fixedLeft: markerViewportLeft + markerRect.width / 2 - originRect.width / 2,
							fixedTop: markerViewportTop + markerRect.height / 2 - originRect.height / 2,
							scale,
							rotation,
							zIndex,
						});

						// Keyframe A: lands on marker when sticky section hits top
						keyframes.push({
							scrollY: sectionTopDoc,
							x,
							y,
							scale,
							rotation,
							zIndex,
						});

						// Keyframe B: locked 1:1 to marker while sticky track scrolls
						if (holdDistance > 0) {
							keyframes.push({
								scrollY: sectionTopDoc + holdDistance,
								x,
								y: y + holdDistance,
								scale,
								rotation,
								zIndex,
								isHold: true,
							});
						}
					} else {
						const arriveScrollY = Math.max(
							0,
							sectionTopDoc + sectionEl.offsetHeight / 2 - window.innerHeight / 2
						);
						keyframes.push({
							scrollY: arriveScrollY,
							x,
							y,
							scale,
							rotation,
							zIndex,
						});
					}
				});

				const maxScrollY = keyframes[keyframes.length - 1].scrollY;
				if (maxScrollY <= 0) return;

				masterTl = gsap.timeline({ paused: true });

				for (let i = 1; i < keyframes.length; i++) {
					const prev = keyframes[i - 1];
					const curr = keyframes[i];
					const startAt = prev.scrollY / maxScrollY;
					const duration = Math.max(0.001, (curr.scrollY - prev.scrollY) / maxScrollY);

					// 1. Core position, scale & zIndex
					masterTl.fromTo(
						target,
						{
							x: prev.x,
							y: prev.y,
							scale: prev.scale,
							rotation: prev.rotation,
							zIndex: prev.zIndex,
						},
						{
							x: curr.x,
							y: curr.y,
							scale: curr.scale,
							rotation: curr.rotation,
							zIndex: curr.zIndex,
							ease: curr.isHold ? "none" : "sine.inOut",
							duration,
							immediateRender: i === 1,
						},
						startAt
					);

					// 2. Travel polish: dynamic tilt + subtle lift only when sliding between sections
					if (!curr.isHold) {
						const dx = curr.x - prev.x;
						// Tilt toward movement direction (clamped between -12deg and 12deg)
						const tiltAmount = Math.max(-12, Math.min(12, dx * 0.025));
						const peakScale = Math.max(prev.scale, curr.scale) * 1.06;

						// Lean in & lift up during the first half of the slide
						masterTl.to(
							target,
							{
								rotation: prev.rotation + tiltAmount,
								scale: peakScale,
								duration: duration * 0.5,
								ease: "sine.out",
							},
							startAt
						);

						// Level back out & settle softly onto the marker in the second half
						masterTl.to(
							target,
							{
								rotation: curr.rotation,
								scale: curr.scale,
								duration: duration * 0.5,
								ease: "sine.inOut",
							},
							startAt + duration * 0.5
						);
					}
				}

				// Smooth rotation/velocity tilt on active mouse-wheel scroll
				const quickTilt = gsap.quickTo(target, "rotation", {
					duration: 0.35,
					ease: "power2.out",
				});

				let isFixed = false;

				masterTrigger = ScrollTrigger.create({
					start: 0,
					end: maxScrollY,
					scrub: true, // Keep true so sticky hold handoff has ZERO jitter
					onUpdate: (self) => {
						const scrollY = self.scroll();
						const activeHold = holdRanges.find(
							(r) => scrollY >= r.start && scrollY <= r.end
						);

						if (activeHold) {
							if (!isFixed) {
								isFixed = true;
								gsap.set(target, {
									position: "fixed",
									left: activeHold.fixedLeft,
									top: activeHold.fixedTop,
									x: 0,
									y: 0,
									scale: activeHold.scale,
									rotation: activeHold.rotation,
									zIndex: activeHold.zIndex,
								});
							}
							return;
						}

						if (isFixed) {
							isFixed = false;
							gsap.set(target, {
								position: originalPosition,
								clearProps: "left,top",
							});
						}

						masterTl?.progress(self.progress);

						// Subtle extra momentum tilt based on scroll speed (only while sliding)
						const vel = Math.max(-1800, Math.min(1800, self.getVelocity()));
						const baseRot = Number(gsap.getProperty(target, "rotation")) || 0;
						quickTilt(baseRot + vel * 0.0025);
					},
					invalidateOnRefresh: true,
				});

				masterTl.progress(masterTrigger.progress);
			};

			const rafId = requestAnimationFrame(buildJourney);

			return () => {
				cancelAnimationFrame(rafId);
				masterTrigger?.kill();
				masterTl?.kill();
				const target = document.querySelector(targetSelector) as HTMLElement | null;
				if (target) {
					gsap.set(target, { clearProps: "position,left,top,x,y,scale,rotation,zIndex,filter" });
				}
			};
		});

		return () => mm.revert();
	}, [targetSelector, steps]);
}