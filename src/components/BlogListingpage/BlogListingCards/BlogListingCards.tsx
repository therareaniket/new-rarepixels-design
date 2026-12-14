'use client';

import Image from 'next/image';
import Link from 'next/link';
import './bloglistingcard.css';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { blogs } from '@/data/blogs';
import { SlidersHorizontal } from 'lucide-react';
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const CATEGORIES = ["All", "UI/UX", "Technical", "Life at Rarepixels", "Branding", "Comic"] as const;

const BOTTOM_GAP = 50;
const SAFETY_GAP = 30;
const MOBILE_DOCK_BREAKPOINT = 480;

const isBelow480 = () => typeof window !== "undefined" && window.innerWidth < MOBILE_DOCK_BREAKPOINT;

const BlogListingCards = () => {
	const [selectedCategory, setSelectedCategory] = useState<string>("All");
	const [isDockedButton, setIsDockedButton] = useState<boolean>(false);
	const [isExpandedFromButton, setIsExpandedFromButton] = useState<boolean>(false);

	const sectionRef = useRef<HTMLElement | null>(null);
	const triggerSentinelRef = useRef<HTMLDivElement | null>(null);
	const tabWrapperRef = useRef<HTMLDivElement | null>(null);
	const tabScrollTriggerRef = useRef<ScrollTrigger | null>(null);
	const scrollResetTimerRef = useRef<number | null>(null);
	const scrollListenerRef = useRef<(() => void) | null>(null);
	const isDockedRef = useRef<boolean>(false);
	const isExpandedRef = useRef<boolean>(false);
	const isCollapsingRef = useRef<boolean>(false);

	const setDockedState = (docked: boolean, expanded: boolean) => {
		isDockedRef.current = docked;
		isExpandedRef.current = expanded;
		setIsDockedButton(docked);
		setIsExpandedFromButton(expanded);
	};

	const setExpandedState = (expanded: boolean) => {
		isExpandedRef.current = expanded;
		setIsExpandedFromButton(expanded);
	};

	const collapseExpandedTabsToButton = useCallback(() => {
		const tabWrapper = tabWrapperRef.current;
		if (!tabWrapper || isCollapsingRef.current || !isDockedRef.current) return;

		isCollapsingRef.current = true;
		gsap.killTweensOf(tabWrapper);
		gsap.set(tabWrapper, { clearProps: "top" });

		// Slide expanded tabs to the right edge first, then morph back into button
		gsap.to(tabWrapper, {
			x: window.innerWidth,
			duration: 0.35,
			ease: "power2.in",
			overwrite: true,
			onComplete: () => {
				// If user scrolled back to the top while collapsing, stay undocked at top
				if (!isDockedRef.current) {
					isCollapsingRef.current = false;
					gsap.set(tabWrapper, { x: 0, opacity: 1 });
					return;
				}

				setExpandedState(false);
				requestAnimationFrame(() => {
					const rect = tabWrapper.getBoundingClientRect();
					const currentWidth = rect.width || tabWrapper.offsetWidth;
					const targetLeft = window.innerWidth - currentWidth - 16;
					const baseLeft = rect.left - ((gsap.getProperty(tabWrapper, "x") as number) || 0);
					const finalX = Math.max(0, targetLeft - baseLeft);

					gsap.fromTo(
						tabWrapper,
						{ x: finalX + 35, opacity: 0.7 },
						{
							x: finalX,
							opacity: 1,
							duration: 0.28,
							ease: "power3.out",
							overwrite: true,
							onComplete: () => {
								isCollapsingRef.current = false;
							},
						}
					);
				});
			},
		});
	}, []);

	const filteredBlogs = useMemo(() => {
		if (selectedCategory === "All") return blogs;
		return blogs.filter((blog) => blog.category === selectedCategory);
	}, [selectedCategory]);

	useLayoutEffect(() => {
		const section = sectionRef.current;
		const sentinel = triggerSentinelRef.current;
		const tabWrapper = tabWrapperRef.current;

		if (!section || !sentinel || !tabWrapper) return;

		let hasReachedStickyPosition = false;
		let currentBottomGap = BOTTOM_GAP;
		let lastWrapperHeight = -1;
		let resizeRafId: number | null = null;
		let rafId1: number | null = null;
		let rafId2: number | null = null;

		const calculateBottomTop = (bottomGap: number) => {
			const wrapperHeight = tabWrapper.offsetHeight;
			const viewportHeight = window.innerHeight;
			return Math.max(0, viewportHeight - wrapperHeight - bottomGap);
		};

		const calculateRightOffset = () => {
			const rect = tabWrapper.getBoundingClientRect();
			const currentWidth = rect.width || tabWrapper.offsetWidth;
			const rightEdgePadding = 16;
			const targetLeft = window.innerWidth - currentWidth - rightEdgePadding;
			const baseLeft = rect.left - ((gsap.getProperty(tabWrapper, "x") as number) || 0);
			return Math.max(0, targetLeft - baseLeft);
		};

		const alignButtonRightEdge = () => {
			requestAnimationFrame(() => {
				if (!tabWrapper) return;
				const targetX = calculateRightOffset();
				gsap.set(tabWrapper, { x: targetX });
			});
		};

		const clearMobileDockState = () => {
			hasReachedStickyPosition = false;
			isCollapsingRef.current = false;
			gsap.killTweensOf(tabWrapper);
			gsap.set(tabWrapper, { clearProps: "x,opacity" });
			setDockedState(false, false);
		};

		const applyMobileDocked = (animate: boolean) => {
			if (isCollapsingRef.current) return;
			gsap.killTweensOf(tabWrapper);
			gsap.set(tabWrapper, { clearProps: "top" });

			if (!animate) {
				setDockedState(true, false);
				alignButtonRightEdge();
				return;
			}

			setDockedState(false, false);

			requestAnimationFrame(() => {
				const slideOutX = window.innerWidth;

				gsap.to(tabWrapper, {
					x: slideOutX,
					duration: 0.45,
					ease: "power2.in",
					overwrite: true,
					onComplete: () => {
						if (!isBelow480() || !hasReachedStickyPosition) return;

						setDockedState(true, false);

						requestAnimationFrame(() => {
							const finalButtonX = calculateRightOffset();
							gsap.fromTo(
								tabWrapper,
								{ x: finalButtonX + 40, opacity: 0.7 },
								{
									x: finalButtonX,
									opacity: 1,
									duration: 0.3,
									ease: "power3.out",
									overwrite: true,
								}
							);
						});
					},
				});
			});
		};

		const applyMobileExpandedDocked = () => {
			setDockedState(true, true);
			gsap.set(tabWrapper, { clearProps: "top,opacity" });

			requestAnimationFrame(() => {
				const targetX = calculateRightOffset();
				gsap.to(tabWrapper, {
					x: targetX,
					duration: 0.38,
					ease: "power2.out",
					overwrite: true,
				});
			});
		};

		const applyMobileUndocked = (animate: boolean) => {
			hasReachedStickyPosition = false;
			isCollapsingRef.current = false;
			gsap.killTweensOf(tabWrapper);
			setDockedState(false, false);
			gsap.set(tabWrapper, { clearProps: "top,opacity" });

			if (animate) {
				gsap.to(tabWrapper, {
					x: 0,
					duration: 0.45,
					ease: "power2.out",
					overwrite: true,
				});
			} else {
				gsap.set(tabWrapper, {
					x: 0,
				});
			}
		};

		const updateBottomSpace = (force = false) => {
			const wrapperHeight = tabWrapper.offsetHeight;

			if (!force && wrapperHeight === lastWrapperHeight) {
				return;
			}

			lastWrapperHeight = wrapperHeight;

			section.style.setProperty(
				"--tab-bottom-space",
				`${wrapperHeight + BOTTOM_GAP + SAFETY_GAP}px`
			);
		};

		const syncActiveState = (self: ScrollTrigger) => {
			updateBottomSpace(true);

			if (!isBelow480()) {
				clearMobileDockState();
				if (self.isActive) {
					hasReachedStickyPosition = true;
					currentBottomGap = BOTTOM_GAP;
					gsap.set(tabWrapper, {
						top: calculateBottomTop(currentBottomGap),
						x: 0,
					});
				} else if (self.scroll() <= self.start) {
					hasReachedStickyPosition = false;
					gsap.set(tabWrapper, { top: 0, x: 0 });
				}
				return;
			}

			gsap.set(tabWrapper, { clearProps: "top" });
			if (self.isActive) {
				hasReachedStickyPosition = true;
				if (!isExpandedRef.current) {
					applyMobileDocked(false);
				}
			} else if (self.scroll() <= self.start) {
				applyMobileUndocked(false);
			}
		};

		const handleResize = () => {
			if (resizeRafId !== null) {
				window.cancelAnimationFrame(resizeRafId);
			}

			resizeRafId = window.requestAnimationFrame(() => {
				resizeRafId = null;
				updateBottomSpace();

				if (!isBelow480()) {
					clearMobileDockState();
					if (!hasReachedStickyPosition) {
						gsap.set(tabWrapper, { x: 0 });
						return;
					}
					currentBottomGap = BOTTOM_GAP;
					gsap.set(tabWrapper, {
						top: calculateBottomTop(currentBottomGap),
						x: 0,
					});
					return;
				}

				gsap.set(tabWrapper, { clearProps: "top" });
				if (!hasReachedStickyPosition) {
					gsap.set(tabWrapper, { x: 0 });
					return;
				}

				if (isExpandedRef.current) {
					applyMobileExpandedDocked();
				} else {
					applyMobileDocked(false);
				}
			});
		};

		updateBottomSpace(true);

		const context = gsap.context(() => {
			const scrollTrigger = ScrollTrigger.create({
				// Use the non-sticky sentinel so start position never drifts when tabs stick/morph
				trigger: sentinel,
				start: "top top",
				endTrigger: section,
				end: "bottom bottom",

				onEnter: () => {
					hasReachedStickyPosition = true;

					if (isBelow480()) {
						applyMobileDocked(true);
						return;
					}

					currentBottomGap = BOTTOM_GAP;
					gsap.set(tabWrapper, { x: 0 });
					gsap.to(tabWrapper, {
						top: calculateBottomTop(currentBottomGap),
						duration: 1.1,
						ease: "power2.out",
						overwrite: true,
					});
				},

				onEnterBack: () => {
					hasReachedStickyPosition = true;
					if (isBelow480()) {
						applyMobileDocked(true);
					}
				},

				onLeaveBack: () => {
					hasReachedStickyPosition = false;

					if (isBelow480()) {
						applyMobileUndocked(true);
						return;
					}

					setDockedState(false, false);
					gsap.to(tabWrapper, {
						top: 0,
						x: 0,
						duration: 0.6,
						ease: "power2.out",
						overwrite: true,
					});
				},

				invalidateOnRefresh: true,

				onRefresh: (self) => {
					updateBottomSpace(true);

					if (!isBelow480()) {
						clearMobileDockState();
						if (self.isActive && hasReachedStickyPosition) {
							currentBottomGap = BOTTOM_GAP;
							gsap.set(tabWrapper, {
								top: calculateBottomTop(currentBottomGap),
								x: 0,
							});
						} else if (self.scroll() <= self.start) {
							hasReachedStickyPosition = false;
							gsap.set(tabWrapper, { top: 0, x: 0 });
						}
						return;
					}

					gsap.set(tabWrapper, { clearProps: "top" });
					if (self.isActive && hasReachedStickyPosition) {
						if (isExpandedRef.current) {
							applyMobileExpandedDocked();
						} else {
							applyMobileDocked(false);
						}
					} else if (self.scroll() <= self.start) {
						applyMobileUndocked(false);
					}
				},
			});

			tabScrollTriggerRef.current = scrollTrigger;

			if (!window.location.hash && window.scrollY > 0) {
				window.scrollTo({ top: 0, behavior: "auto" });
			}
			syncActiveState(scrollTrigger);
		}, section);

		rafId1 = window.requestAnimationFrame(() => {
			rafId2 = window.requestAnimationFrame(() => {
				ScrollTrigger.refresh();
				if (tabScrollTriggerRef.current) {
					syncActiveState(tabScrollTriggerRef.current);
				}
			});
		});

		window.addEventListener("resize", handleResize, { passive: true });
		window.visualViewport?.addEventListener("resize", handleResize, { passive: true });

		return () => {
			window.removeEventListener("resize", handleResize);
			window.visualViewport?.removeEventListener("resize", handleResize);

			if (resizeRafId !== null) {
				window.cancelAnimationFrame(resizeRafId);
			}
			if (rafId1 !== null) {
				window.cancelAnimationFrame(rafId1);
			}
			if (rafId2 !== null) {
				window.cancelAnimationFrame(rafId2);
			}
			if (scrollResetTimerRef.current !== null) {
				window.clearTimeout(scrollResetTimerRef.current);
			}
			if (scrollListenerRef.current) {
				window.removeEventListener("scroll", scrollListenerRef.current);
			}

			tabScrollTriggerRef.current?.kill();
			tabScrollTriggerRef.current = null;
			section.style.removeProperty("--tab-bottom-space");
			context.revert();
		};
	}, []);

	// Close expanded mobile tabs when user scrolls down/up or clicks outside
	useEffect(() => {
		if (!isBelow480() || !isDockedButton || !isExpandedFromButton) return;

		let lastScrollY = window.scrollY;
		let totalDelta = 0;

		const handleOutsideClick = (event: MouseEvent) => {
			const tabWrapper = tabWrapperRef.current;
			if (!tabWrapper) return;
			if (!tabWrapper.contains(event.target as Node)) {
				collapseExpandedTabsToButton();
			}
		};

		const handleMobileScrollClose = () => {
			if (!isBelow480() || !isDockedRef.current || !isExpandedRef.current || isCollapsingRef.current) {
				return;
			}
			const currentScrollY = window.scrollY;
			totalDelta += Math.abs(currentScrollY - lastScrollY);
			lastScrollY = currentScrollY;

			if (totalDelta > 6) {
				collapseExpandedTabsToButton();
			}
		};

		document.addEventListener("mousedown", handleOutsideClick);
		window.addEventListener("scroll", handleMobileScrollClose, { passive: true });

		return () => {
			document.removeEventListener("mousedown", handleOutsideClick);
			window.removeEventListener("scroll", handleMobileScrollClose);
		};
	}, [isDockedButton, isExpandedFromButton, collapseExpandedTabsToButton]);

	const handleDockButtonClick = () => {
		if (!isBelow480()) return;
		const tabWrapper = tabWrapperRef.current;
		isCollapsingRef.current = false;
		setDockedState(true, true);

		if (tabWrapper) {
			gsap.killTweensOf(tabWrapper);
			gsap.set(tabWrapper, { clearProps: "top,opacity" });
			requestAnimationFrame(() => {
				const rect = tabWrapper.getBoundingClientRect();
				const currentWidth = rect.width || tabWrapper.offsetWidth;
				const targetLeft = window.innerWidth - currentWidth - 16;
				const baseLeft = rect.left - ((gsap.getProperty(tabWrapper, "x") as number) || 0);
				const targetX = Math.max(0, targetLeft - baseLeft);

				gsap.fromTo(
					tabWrapper,
					{ x: window.innerWidth * 0.5 },
					{
						x: targetX,
						duration: 0.38,
						ease: "power3.out",
						overwrite: true,
					}
				);
			});
		}
	};

	const handleCategoryChange = (value: string) => {
		setSelectedCategory(value);

		const section = sectionRef.current;
		const tabWrapper = tabWrapperRef.current;
		const scrollTrigger = tabScrollTriggerRef.current;

		if (!section || !tabWrapper) return;

		if (scrollResetTimerRef.current !== null) {
			window.clearTimeout(scrollResetTimerRef.current);
			scrollResetTimerRef.current = null;
		}
		if (scrollListenerRef.current) {
			window.removeEventListener("scroll", scrollListenerRef.current);
			scrollListenerRef.current = null;
		}

		// Reset back to open tabs at the top of the section (for both desktop & mobile)
		isCollapsingRef.current = false;
		scrollTrigger?.disable(false);
		gsap.killTweensOf(tabWrapper);
		setDockedState(false, false);
		gsap.set(tabWrapper, isBelow480() ? { x: 0, clearProps: "top,opacity" } : { top: 0, x: 0 });

		const sectionTop = section.getBoundingClientRect().top + window.scrollY;
		if (window.scrollY > sectionTop) {
			window.scrollTo({
				top: sectionTop,
				behavior: "auto",
			});
		}

		const finalizeReset = () => {
			if (scrollListenerRef.current) {
				window.removeEventListener("scroll", scrollListenerRef.current);
				scrollListenerRef.current = null;
			}

			requestAnimationFrame(() => {
				setDockedState(false, false);
				gsap.set(tabWrapper, isBelow480() ? { x: 0, clearProps: "top,opacity" } : { top: 0, x: 0 });
				ScrollTrigger.refresh();

				if (scrollTrigger) {
					scrollTrigger.enable();
					ScrollTrigger.refresh();
				}
			});
		};

		const onScroll = () => {
			if (scrollResetTimerRef.current !== null) {
				window.clearTimeout(scrollResetTimerRef.current);
			}
			scrollResetTimerRef.current = window.setTimeout(finalizeReset, 120);
		};

		scrollListenerRef.current = onScroll;
		window.addEventListener("scroll", onScroll, { passive: true });
		scrollResetTimerRef.current = window.setTimeout(finalizeReset, 120);
	};

	const showMobileCollapsedButton = isBelow480() && isDockedButton && !isExpandedFromButton;

	return (
		<section ref={sectionRef} id="blog-listing-cate-section second-section" className="section blog-listing-cate-section">
			<div className="container-sm">
				<div className="bloglisting-title-wrapper w-[780px]">
					<h2 className="font-semibold">Top Picks</h2>
					<p className="text-18 font-normal mt-[30px]">
						A collection of thoughts, learnings, and perspectives from our work in design, technology, and building impactful digital experiences.
					</p>
				</div>

				<Tabs value={selectedCategory} onValueChange={handleCategoryChange} className="bloglisting-layout">
					{/* Non-sticky sentinel so ScrollTrigger start stays anchored to the natural top position */}
					<div ref={triggerSentinelRef} aria-hidden="true" className="w-full h-0 pointer-events-none" />

					<div
						ref={tabWrapperRef}
						className={`bloglisting-tab-sticky-wrap ${showMobileCollapsedButton ? "is-docked-button" : ""} ${isBelow480() && isDockedButton && isExpandedFromButton ? "is-docked-expanded" : ""}`}
					>
						{showMobileCollapsedButton ? (
							<button
								type="button"
								onClick={handleDockButtonClick}
								className="bloglisting-docked-btn"
								aria-label={`Filter categories. Current: ${selectedCategory}`}
							>
								<SlidersHorizontal size={15} />
							</button>
						) : (
							<TabsList className="bloglisting-tab-wrapper">
								{CATEGORIES.map((category) => (
									<TabsTrigger
										key={category}
										value={category}
										className="blog-listing-tab text-18 font-normal py-[6px] px-[18px] rounded-[20px] cursor-pointer"
									>
										{category}
									</TabsTrigger>
								))}
							</TabsList>
						)}
					</div>

					<div className="bloglisting-content-wrapper">
						<TabsContent value={selectedCategory}>
							<div className="blog-listing-card-wrapper flex gap-[40px] flex-wrap">
								{filteredBlogs.map((blog) => (
									<Link key={blog.href} href={blog.href} title={blog.title} className="block blog-listing-card">
										<div className="blog-listing-image w-[100%] h-[400px] rounded-[20px] overflow-hidden">
											<Image
												className="w-[100%] h-[100%] object-cover"
												src={blog.image}
												alt={blog.title}
												width={1000}
												height={562}
												draggable={false}
											/>
										</div>

										<h3 className="h6 font-semibold mt-[20px]">
											{blog.title}
										</h3>
									</Link>
								))}
							</div>
						</TabsContent>
					</div>
				</Tabs>
			</div>
		</section>
	);
};

export default BlogListingCards;