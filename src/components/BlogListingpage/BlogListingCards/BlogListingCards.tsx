'use client';

import Image from 'next/image';
import Link from 'next/link';
import './bloglistingcard.css';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { blogs } from '@/data/blogs';
import { useLayoutEffect, useMemo, useRef, useState } from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const CATEGORIES = ["All", "UI/UX", "Technical", "Life at Rarepixels", "Branding", "Comic"] as const;

const DESKTOP_BOTTOM_GAP = 50;
const MOBILE_BOTTOM_GAP = 30;
const SAFETY_GAP = 30;

const BlogListingCards = () => {
	const [selectedCategory, setSelectedCategory] = useState<string>("All");

	const sectionRef = useRef<HTMLElement | null>(null);
	const tabWrapperRef = useRef<HTMLDivElement | null>(null);
	const tabScrollTriggerRef = useRef<ScrollTrigger | null>(null);
	const scrollResetTimerRef = useRef<number | null>(null);
	const scrollListenerRef = useRef<(() => void) | null>(null);

	const filteredBlogs = useMemo(() => {
		if (selectedCategory === "All") return blogs;
		return blogs.filter((blog) => blog.category === selectedCategory);
	}, [selectedCategory]);

useLayoutEffect(() => {
		const section = sectionRef.current;
		const tabWrapper = tabWrapperRef.current;

		if (!section || !tabWrapper) return;

		const isMobile = () => window.matchMedia("(max-width: 575px)").matches;
		const getBottomGap = () => (isMobile() ? MOBILE_BOTTOM_GAP : DESKTOP_BOTTOM_GAP);

		let hasReachedStickyPosition = false;
		let currentBottomGap = getBottomGap();
		let lastWrapperHeight = -1;
		let lastMobileState = isMobile();
		let resizeRafId: number | null = null;
		let rafId1: number | null = null;
		let rafId2: number | null = null;

		const calculateBottomTop = (bottomGap: number) => {
			const wrapperHeight = tabWrapper.offsetHeight;
			const viewportHeight = window.innerHeight;
			return Math.max(0, viewportHeight - wrapperHeight - bottomGap);
		};

		const updateBottomSpace = (force = false) => {
			const mobile = isMobile();
			const wrapperHeight = tabWrapper.offsetHeight;

			if (!force && mobile === lastMobileState && wrapperHeight === lastWrapperHeight) {
				return;
			}

			lastMobileState = mobile;
			lastWrapperHeight = wrapperHeight;

			const gap = mobile ? MOBILE_BOTTOM_GAP : DESKTOP_BOTTOM_GAP;
			section.style.setProperty(
				"--tab-bottom-space",
				`${wrapperHeight + gap + SAFETY_GAP}px`
			);
		};

		// 1. Add syncActiveState here (inside useLayoutEffect, before gsap.context)
		const syncActiveState = (self: ScrollTrigger) => {
			updateBottomSpace(true);

			if (self.isActive) {
				hasReachedStickyPosition = true;
				currentBottomGap = getBottomGap();
				gsap.set(tabWrapper, {
					top: calculateBottomTop(currentBottomGap),
				});
			} else if (self.scroll() <= self.start) {
				hasReachedStickyPosition = false;
				gsap.set(tabWrapper, { top: 0 });
			}
		};

		const handleResize = () => {
			if (resizeRafId !== null) {
				window.cancelAnimationFrame(resizeRafId);
			}

			resizeRafId = window.requestAnimationFrame(() => {
				resizeRafId = null;
				updateBottomSpace();

				if (!hasReachedStickyPosition) return;

				currentBottomGap = getBottomGap();
				gsap.set(tabWrapper, {
					top: calculateBottomTop(currentBottomGap),
				});
			});
		};

		updateBottomSpace(true);

		const context = gsap.context(() => {
			const scrollTrigger = ScrollTrigger.create({
				trigger: tabWrapper,
				start: "top top",
				endTrigger: section,
				end: "bottom bottom",

				onEnter: () => {
					hasReachedStickyPosition = true;
					currentBottomGap = getBottomGap();

					gsap.to(tabWrapper, {
						top: calculateBottomTop(currentBottomGap),
						duration: isMobile() ? 0.6 : 1.1,
						ease: "power2.out",
						overwrite: true,
					});
				},

				onEnterBack: () => {
					hasReachedStickyPosition = true;
				},

				onLeaveBack: () => {
					hasReachedStickyPosition = false;

					gsap.to(tabWrapper, {
						top: 0,
						duration: 0.6,
						ease: "power2.out",
						overwrite: true,
					});
				},

				invalidateOnRefresh: true,

				onRefresh: (self) => {
					updateBottomSpace(true);

					if (self.isActive && hasReachedStickyPosition) {
						currentBottomGap = getBottomGap();
						gsap.set(tabWrapper, {
							top: calculateBottomTop(currentBottomGap),
						});
					} else if (self.scroll() <= self.start) {
						hasReachedStickyPosition = false;
						gsap.set(tabWrapper, { top: 0 });
					}
				},
			});

			tabScrollTriggerRef.current = scrollTrigger;

			// 2. Reset scroll if entering from a lower section and sync initial state
			if (!window.location.hash && window.scrollY > 0) {
				window.scrollTo({ top: 0, behavior: "auto" });
			}
			syncActiveState(scrollTrigger);
		}, section);

		// 3. Re-sync after route transition layout settles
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

		scrollTrigger?.disable(false);
		gsap.killTweensOf(tabWrapper);
		gsap.set(tabWrapper, { top: 0 });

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
				gsap.set(tabWrapper, { top: 0 });
				ScrollTrigger.refresh();

				if (scrollTrigger) {
					scrollTrigger.enable();
					if (window.scrollY > scrollTrigger.start && window.scrollY < scrollTrigger.end) {
						scrollTrigger.refresh();
					}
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
					<div ref={tabWrapperRef} className="bloglisting-tab-sticky-wrap">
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