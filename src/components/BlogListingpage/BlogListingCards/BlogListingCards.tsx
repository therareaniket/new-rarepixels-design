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
const RIGHT_EDGE_PADDING = 16;
const DESKTOP_BREAKPOINT = 480;

type DockPhase = "open" | "docking" | "docked" | "expanded" | "collapsing";

const isDesktop = () => typeof window !== "undefined" && window.innerWidth >= DESKTOP_BREAKPOINT;

const BlogListingCards = () => {
	const [selectedCategory, setSelectedCategory] = useState<string>("All");
	const [dockView, setDockView] = useState<{ docked: boolean; expanded: boolean }>({
		docked: false,
		expanded: false,
	});

	const sectionRef = useRef<HTMLElement | null>(null);
	const sentinelRef = useRef<HTMLDivElement | null>(null);
	const tabWrapperRef = useRef<HTMLDivElement | null>(null);
	const scrollTriggerRef = useRef<ScrollTrigger | null>(null);
	const phaseRef = useRef<DockPhase>("open");
	const resetTimerRef = useRef<number | null>(null);
	const scrollListenerRef = useRef<(() => void) | null>(null);

	const filteredBlogs = useMemo(
		() => (selectedCategory === "All" ? blogs : blogs.filter((b) => b.category === selectedCategory)),
		[selectedCategory]
	);

	const getRightOffset = useCallback((el: HTMLDivElement) => {
		const rect = el.getBoundingClientRect();
		const width = rect.width || el.offsetWidth;
		const currentX = (gsap.getProperty(el, "x") as number) || 0;
		const baseLeft = rect.left - currentX;
		return Math.max(0, window.innerWidth - width - RIGHT_EDGE_PADDING - baseLeft);
	}, []);

	const setPhase = useCallback((phase: DockPhase) => {
		phaseRef.current = phase;
		setDockView({
			docked: phase === "docked" || phase === "expanded" || phase === "collapsing",
			expanded: phase === "expanded" || phase === "collapsing",
		});
	}, []);

	const collapseToButton = useCallback(() => {
		const el = tabWrapperRef.current;
		if (!el || phaseRef.current !== "expanded") return;

		setPhase("collapsing");
		gsap.killTweensOf(el);
		gsap.set(el, { clearProps: "top" });

		gsap.to(el, {
			x: window.innerWidth,
			duration: 0.3,
			ease: "power2.in",
			overwrite: true,
			onComplete: () => {
				if (phaseRef.current !== "collapsing") {
					gsap.set(el, { x: 0, opacity: 1 });
					return;
				}

				setPhase("docked");
				requestAnimationFrame(() => {
					const finalX = getRightOffset(el);
					gsap.fromTo(
						el,
						{ x: finalX + 35, opacity: 0.7 },
						{ x: finalX, opacity: 1, duration: 0.25, ease: "power3.out", overwrite: true }
					);
				});
			},
		});
	}, [getRightOffset, setPhase]);

	useLayoutEffect(() => {
		const section = sectionRef.current;
		const sentinel = sentinelRef.current;
		const el = tabWrapperRef.current;
		if (!section || !sentinel || !el) return;

		let resizeRaf: number | null = null;
		let raf1: number | null = null;
		let raf2: number | null = null;

		const applyDocked = (animate: boolean) => {
			if (phaseRef.current === "docked" || phaseRef.current === "expanded" || phaseRef.current === "collapsing") {
				return;
			}
			gsap.killTweensOf(el);
			gsap.set(el, { clearProps: "top" });

			if (!animate) {
				setPhase("docked");
				requestAnimationFrame(() => gsap.set(el, { x: getRightOffset(el), opacity: 1 }));
				return;
			}

			phaseRef.current = "docking";
			setDockView({ docked: false, expanded: false });

			requestAnimationFrame(() => {
				gsap.to(el, {
					x: window.innerWidth,
					duration: 0.3,
					ease: "power2.in",
					overwrite: true,
					onComplete: () => {
						if (phaseRef.current !== "docking") {
							gsap.set(el, { x: 0, opacity: 1 });
							return;
						}

						setPhase("docked");
						requestAnimationFrame(() => {
							const finalX = getRightOffset(el);
							gsap.fromTo(
								el,
								{ x: finalX + 40, opacity: 0.7 },
								{ x: finalX, opacity: 1, duration: 0.25, ease: "power3.out", overwrite: true }
							);
						});
					},
				});
			});
		};

		const applyExpanded = () => {
			setPhase("expanded");
			gsap.set(el, { clearProps: "top,opacity" });
			requestAnimationFrame(() => {
				gsap.to(el, {
					x: isDesktop() ? 0 : getRightOffset(el),
					duration: 0.35,
					ease: "power2.out",
					overwrite: true,
				});
			});
		};

		const applyUndocked = (animate: boolean) => {
			gsap.killTweensOf(el);
			setPhase("open");
			gsap.set(el, { clearProps: "top,opacity" });

			if (animate) {
				gsap.to(el, { x: 0, opacity: 1, duration: 0.35, ease: "power2.out", overwrite: true });
			} else {
				gsap.set(el, { x: 0, opacity: 1 });
			}
		};

		const syncState = (self: ScrollTrigger) => {
			gsap.set(el, { clearProps: "top" });
			if (self.isActive) {
				if (phaseRef.current === "expanded") applyExpanded();
				else applyDocked(false);
			} else if (self.scroll() <= self.start) {
				applyUndocked(false);
			}
		};

		const handleResize = () => {
			if (resizeRaf !== null) cancelAnimationFrame(resizeRaf);
			resizeRaf = requestAnimationFrame(() => {
				resizeRaf = null;
				if (phaseRef.current === "open") gsap.set(el, { x: 0, opacity: 1 });
				else if (phaseRef.current === "expanded") applyExpanded();
				else if (phaseRef.current === "docked") gsap.set(el, { x: getRightOffset(el), opacity: 1 });
			});
		};

		const ctx = gsap.context(() => {
			const st = ScrollTrigger.create({
				trigger: sentinel,
				start: "top top",
				endTrigger: section,
				end: "bottom bottom",
				invalidateOnRefresh: true,
				onEnter: () => applyDocked(true),
				onEnterBack: () => applyDocked(true),
				onLeaveBack: () => applyUndocked(true),
				onRefresh: syncState,
			});

			scrollTriggerRef.current = st;
			if (!window.location.hash && window.scrollY > 0) {
				window.scrollTo({ top: 0, behavior: "auto" });
			}
			syncState(st);
		}, section);

		raf1 = requestAnimationFrame(() => {
			raf2 = requestAnimationFrame(() => {
				ScrollTrigger.refresh();
				if (scrollTriggerRef.current) syncState(scrollTriggerRef.current);
			});
		});

		window.addEventListener("resize", handleResize, { passive: true });
		window.visualViewport?.addEventListener("resize", handleResize, { passive: true });

		return () => {
			window.removeEventListener("resize", handleResize);
			window.visualViewport?.removeEventListener("resize", handleResize);
			if (resizeRaf !== null) cancelAnimationFrame(resizeRaf);
			if (raf1 !== null) cancelAnimationFrame(raf1);
			if (raf2 !== null) cancelAnimationFrame(raf2);
			if (resetTimerRef.current !== null) clearTimeout(resetTimerRef.current);
			if (scrollListenerRef.current) window.removeEventListener("scroll", scrollListenerRef.current);
			scrollTriggerRef.current?.kill();
			scrollTriggerRef.current = null;
			ctx.revert();
		};
	}, [getRightOffset, setPhase]);

	useEffect(() => {
		if (!dockView.docked || !dockView.expanded) return;

		let lastY = window.scrollY;
		let delta = 0;

		const onOutsideClick = (e: MouseEvent) => {
			if (tabWrapperRef.current && !tabWrapperRef.current.contains(e.target as Node)) {
				collapseToButton();
			}
		};

		const onScroll = () => {
			if (phaseRef.current !== "expanded") return;
			const y = window.scrollY;
			delta += Math.abs(y - lastY);
			lastY = y;
			if (delta > 6) collapseToButton();
		};

		document.addEventListener("mousedown", onOutsideClick);
		window.addEventListener("scroll", onScroll, { passive: true });

		return () => {
			document.removeEventListener("mousedown", onOutsideClick);
			window.removeEventListener("scroll", onScroll);
		};
	}, [dockView.docked, dockView.expanded, collapseToButton]);

	const handleDockButtonClick = () => {
		const el = tabWrapperRef.current;
		setPhase("expanded");
		if (!el) return;

		gsap.killTweensOf(el);
		gsap.set(el, { clearProps: "top,opacity" });
		requestAnimationFrame(() => {
			gsap.fromTo(
				el,
				{ x: window.innerWidth * 0.5 },
				{
					x: isDesktop() ? 0 : getRightOffset(el),
					duration: 0.35,
					ease: "power3.out",
					overwrite: true,
				}
			);
		});
	};

	const handleCategoryChange = (value: string) => {
		setSelectedCategory(value);

		const section = sectionRef.current;
		const el = tabWrapperRef.current;
		const st = scrollTriggerRef.current;
		if (!section || !el) return;

		if (resetTimerRef.current !== null) {
			clearTimeout(resetTimerRef.current);
			resetTimerRef.current = null;
		}
		if (scrollListenerRef.current) {
			window.removeEventListener("scroll", scrollListenerRef.current);
			scrollListenerRef.current = null;
		}

		st?.disable(false);
		gsap.killTweensOf(el);
		setPhase("open");
		gsap.set(el, { x: 0, opacity: 1, clearProps: "top" });

		const sectionTop = section.getBoundingClientRect().top + window.scrollY;
		if (window.scrollY > sectionTop) {
			window.scrollTo({ top: sectionTop, behavior: "auto" });
		}

		const finalizeReset = () => {
			if (scrollListenerRef.current) {
				window.removeEventListener("scroll", scrollListenerRef.current);
				scrollListenerRef.current = null;
			}
			requestAnimationFrame(() => {
				setPhase("open");
				gsap.set(el, { x: 0, opacity: 1, clearProps: "top" });
				st?.enable();
				ScrollTrigger.refresh();
			});
		};

		const onScroll = () => {
			if (resetTimerRef.current !== null) clearTimeout(resetTimerRef.current);
			resetTimerRef.current = window.setTimeout(finalizeReset, 120);
		};

		scrollListenerRef.current = onScroll;
		window.addEventListener("scroll", onScroll, { passive: true });
		resetTimerRef.current = window.setTimeout(finalizeReset, 120);
	};

	const showCollapsedButton = dockView.docked && !dockView.expanded;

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
					<div ref={sentinelRef} aria-hidden="true" className="w-full h-0 pointer-events-none" />

					<div
						ref={tabWrapperRef}
						className={`bloglisting-tab-sticky-wrap ${showCollapsedButton ? "is-docked-button" : ""} ${dockView.docked && dockView.expanded ? "is-docked-expanded" : ""}`}
					>
						{showCollapsedButton ? (
							<button
								type="button"
								onClick={handleDockButtonClick}
								className="bloglisting-docked-btn"
								aria-label={`Filter categories. Current: ${selectedCategory}`}
							>
								<SlidersHorizontal className="horizontal-slide-btn" size={14} />
							</button>
						) : (
							<TabsList className="bloglisting-tab-wrapper">
								{CATEGORIES.map((category) => (
									<TabsTrigger
										key={category}
										value={category}
										className="blog-listing-tab text-18 font-normal py-[6px] px-[18px] cursor-pointer"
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
										<h3 className="h6 font-semibold mt-[20px]">{blog.title}</h3>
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