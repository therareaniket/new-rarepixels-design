"use client";

import React, { useRef } from "react";
import { SubServicesData } from "@/types/service";
import { RoundedChevronCard } from "./RoundedChevronCard";
import "./servicesdetailsubservices.css";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

interface SubServicesSectionProps {
	data: SubServicesData;
}

const SubServicesSection = ({ data }: SubServicesSectionProps) => {
	const [c1, c2, c3, c4, c5, c6, c7] = data.cards;

	const sectionRef = useRef<HTMLElement>(null);
	const wrapperRef = useRef<HTMLDivElement>(null);

	useGSAP(
		() => {
			const wrapper = wrapperRef.current;
			if (!wrapper) return;

			const cards = [
				".sub-services-card-1",
				".sub-services-card-2",
				".sub-services-card-3",
				".sub-services-card-4",
				".sub-services-card-5",
				".sub-services-card-6",
				".sub-services-card-7",
			];

			// Respect reduced motion preference
			if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
				gsap.set(cards, { opacity: 1, x: 0 });
				return;
			}

			gsap.set(cards, { opacity: 0, x: -100 });

			let hasAnimated = false;

			const playAnimation = () => {
				if (hasAnimated) return;
				hasAnimated = true;

				gsap.to(cards, {
					opacity: 1,
					x: 0,
					duration: 0.8,
					stagger: 0.4,
					ease: "power2.out",
					clearProps: "transform",
				});
			};

			const observer = new IntersectionObserver(
				(entries) => {
					const entry = entries[0];
					if (entry.isIntersecting) {
						playAnimation();
						observer.disconnect();
					}
				},
				{
					root: null,
					// Triggers roughly when the top reaches ~65-75% of the viewport
					rootMargin: "0px 0px -25% 0px",
					threshold: 0,
				}
			);

			observer.observe(wrapper);

			// Safety fallback: if the wrapper is already above or inside the viewport on load
			const rect = wrapper.getBoundingClientRect();
			if (rect.top < window.innerHeight * 0.75) {
				playAnimation();
				observer.disconnect();
			}

			return () => {
				observer.disconnect();
			};
		},
		{ scope: sectionRef, dependencies: [data.title], revertOnUpdate: true }
	);

	return (
		<section
			ref={sectionRef}
			className="section sub-services-section service-subservices relative"
			style={{ backgroundColor: data.sectionBgColor }}
		>
			<div className="journey-marker marker-subservices" aria-hidden="true" />

			<div className="container">
				<div className="sub-services-text m-auto text-center">
					<h2 style={{ color: data.titleColor }}>{data.title}</h2>

					<p
						className="text-18 text-normal mt-[20px]"
						style={{ color: data.textColor ?? data.titleColor }}
					>
						{data.description}
					</p>
				</div>

				<div
					ref={wrapperRef}
					className="sub-services-cards-wrapper sub-services-cards-wrapper-desktop mt-[60px] flex flex-col items-center gap-[20px]"
				>
					{/* Row 1 (2 cards) */}
					<div className="sub-services-card-row sub-services-card-row-1 flex gap-[20px]">
						<RoundedChevronCard
							variant="notch-left"
							radius={18}
							fill={c1.bgColor}
							className="sub-services-card sub-services-card-1 flex items-center"
						>
							<div className="sub-services-card-1-text">
								<h3 className="font-semibold w-[514px]">{c1.title}</h3>

								<p className="text-18 font-normal mt-[20px]">{c1.description}</p>
							</div>
						</RoundedChevronCard>

						<div
							className="sub-services-card sub-services-card-2 rounded-[20px] rounded-tr-[60px] p-[30px]"
							style={{ backgroundColor: c2.bgColor }}
						>
							<h3 className="font-semibold w-[80%]">{c2.title}</h3>

							<p className="text-18 font-normal mt-[20px]">{c2.description}</p>
						</div>
					</div>

					{/* Row 2 (3 cards) */}
					<div className="sub-services-card-row sub-services-card-row-2 flex gap-[20px]">
						<div
							className="sub-services-card sub-services-card-3 rounded-[20px] rounded-tl-[60px] p-[30px]"
							style={{ backgroundColor: c3.bgColor }}
						>
							<h3 className="font-semibold w-[80%]">{c3.title}</h3>

							<p className="text-18 font-normal mt-[20px]">{c3.description}</p>
						</div>

						<div
							className="sub-services-card sub-services-card-4 rounded-[20px] p-[30px]"
							style={{ backgroundColor: c4.bgColor }}
						>
							<h3 className="font-semibold w-[80%]">{c4.title}</h3>

							<p className="text-18 font-normal mt-[20px]">{c4.description}</p>
						</div>

						<div
							className="sub-services-card sub-services-card-5 rounded-[20px] rounded-br-[60px] p-[30px]"
							style={{ backgroundColor: c5.bgColor }}
						>
							<h3 className="font-semibold w-[80%]">{c5.title}</h3>

							<p className="text-18 font-normal mt-[20px]">{c5.description}</p>
						</div>
					</div>

					{/* Row 3 (2 cards) */}
					<div className="sub-services-card-row sub-services-card-row-3 flex gap-[20px]">
						<div
							className="sub-services-card sub-services-card-6 rounded-[20px] rounded-bl-[60px] p-[30px]"
							style={{ backgroundColor: c6.bgColor }}
						>
							<h3 className="font-semibold w-[80%]">{c6.title}</h3>

							<p className="text-18 font-normal mt-[20px]">{c6.description}</p>
						</div>

						<RoundedChevronCard
							variant="arrow-right"
							radius={18}
							fill={c7.bgColor}
							className="sub-services-card sub-services-card-7 flex items-center"
						>
							<div className="sub-services-card-7-text">
								<h3 className="font-semibold w-[320px]">{c7.title}</h3>

								<p className="text-18 font-normal mt-[20px]">{c7.description}</p>
							</div>
						</RoundedChevronCard>
					</div>
				</div>
			</div>
		</section>
	);
};

export default SubServicesSection;