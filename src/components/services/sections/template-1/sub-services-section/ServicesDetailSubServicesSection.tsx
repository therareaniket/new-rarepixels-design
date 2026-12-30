"use client";

import React, { useEffect, useRef, useState } from "react";
import { SubServicesData } from "@/types/service";
import { RoundedChevronCard } from "./RoundedChevronCard";
import "./servicesdetailsubservices.css";
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useGSAP } from "@gsap/react";

interface SubServicesSectionProps {
	data: SubServicesData;
}

const SubServicesSection = ({ data }: SubServicesSectionProps) => {
	const [c1, c2, c3, c4, c5, c6, c7] = data.cards;

	const row1Ref = useRef<HTMLDivElement>(null);
	const row2Ref = useRef<HTMLDivElement>(null);
	const row3Ref = useRef<HTMLDivElement>(null);

	const [row1Visible, setRow1Visible] = useState(false);
	const [row2Visible, setRow2Visible] = useState(false);
	const [row3Visible, setRow3Visible] = useState(false);

	// useEffect(() => {
	// 	const rows = [
	// 		{ el: row1Ref.current, show: () => setRow1Visible(true) },
	// 		{ el: row2Ref.current, show: () => setRow2Visible(true) },
	// 		{ el: row3Ref.current, show: () => setRow3Visible(true) },
	// 	].filter((item): item is { el: HTMLDivElement; show: () => void } => Boolean(item.el));

	// 	if (!rows.length) return;

	// 	const observer = new IntersectionObserver(
	// 		(entries) => {
	// 			entries.forEach((entry) => {
	// 				if (!entry.isIntersecting) return;

	// 				const match = rows.find((r) => r.el === entry.target);
	// 				if (match) {
	// 					match.show();
	// 					observer.unobserve(entry.target);
	// 				}
	// 			});
	// 		},
	// 		{
	// 			threshold: 0.2,
	// 			rootMargin: "0px 0px -40px 0px",
	// 		}
	// 	);

	// 	rows.forEach(({ el }) => observer.observe(el));

	// 	return () => observer.disconnect();
	// }, []);

	gsap.registerPlugin(ScrollTrigger)
	
	useGSAP(() => {
		gsap.fromTo(".sub-services-card-1", 
		{ opacity: 0, x: -100,},
		{
			opacity: 1,
			x: 0,
			scrollTrigger: {
				trigger: ".sub-services-cards-wrapper",
				start: "top 60%",
			},
			duration: 0.8,
		})

		gsap.fromTo(".sub-services-card-2", 
		{ opacity: 0, x: -100,},
		{
			opacity: 1,
			x: 0,
			scrollTrigger: {
				trigger: ".sub-services-cards-wrapper",
				start: "top 60%",
			},
			delay: 0.4,
			duration: 0.8,
		})

		gsap.fromTo(".sub-services-card-3", 
		{ opacity: 0, x: -100,},
		{
			opacity: 1,
			x: 0,
			scrollTrigger: {
				trigger: ".sub-services-cards-wrapper",
				start: "top 60%",
			},
			delay: 0.8,
			duration: 0.8,
		})

		gsap.fromTo(".sub-services-card-4", 
		{ opacity: 0, x: -100,},
		{
			opacity: 1,
			x: 0,
			scrollTrigger: {
				trigger: ".sub-services-cards-wrapper",
				start: "top 60%",
			},
			delay: 1.2,
			duration: 0.8,
		})

		gsap.fromTo(".sub-services-card-5", 
		{ opacity: 0, x: -100,},
		{
			opacity: 1,
			x: 0,
			scrollTrigger: {
				trigger: ".sub-services-cards-wrapper",
				start: "top 60%",
			},
			delay: 1.6,
			duration: 0.8,
		})

		gsap.fromTo(".sub-services-card-6", 
		{ opacity: 0, x: -100,},
		{
			opacity: 1,
			x: 0,
			scrollTrigger: {
				trigger: ".sub-services-cards-wrapper",
				start: "top 60%",
			},
			delay: 2.0,
			duration: 0.8,
		})

		gsap.fromTo(".sub-services-card-7", 
		{ opacity: 0, x: -100,},
		{
			opacity: 1,
			x: 0,
			scrollTrigger: {
				trigger: ".sub-services-cards-wrapper",
				start: "top 60%",
			},
			delay: 2.4,
			duration: 0.8,
		})
	})	

	return (
		<section className="section sub-services-section service-subservices relative" style={{ backgroundColor: data.sectionBgColor }}>
			<div className="journey-marker marker-subservices" aria-hidden="true" />

			<div className="container">
				<div className="sub-services-text m-auto text-center">
					<h2 style={{ color: data.titleColor }}>{data.title}</h2>

					<p className="text-18 text-normal mt-[20px]" style={{ color: data.textColor ?? data.titleColor }}>{data.description}</p>
				</div>

				<div className="sub-services-cards-wrapper sub-services-cards-wrapper-desktop mt-[60px] flex flex-col items-center gap-[20px]">
					{/* Row 1 (2 cards) */}
					<div ref={row1Ref} className={`sub-services-card-row sub-services-card-row-1 flex gap-[20px] ${row1Visible ? "is-visible" : ""}`}>
						<RoundedChevronCard variant="notch-left" radius={18} fill={c1.bgColor} className="sub-services-card sub-services-card-1 flex items-center">
							<div className="sub-services-card-1-text">
								<h3 className="font-semibold w-[514px]">{c1.title}</h3>

								<p className="text-18 font-normal mt-[20px]">{c1.description}</p>
							</div>
						</RoundedChevronCard>

						<div className="sub-services-card sub-services-card-2 rounded-[20px] rounded-tr-[60px] p-[30px]" style={{ backgroundColor: c2.bgColor }}>
							<h3 className="font-semibold w-[80%]">{c2.title}</h3>

							<p className="text-18 font-normal mt-[20px]">{c2.description}</p>
						</div>
					</div>

					{/* Row 2 (3 cards) */}
					<div
						ref={row2Ref}
						className={`sub-services-card-row sub-services-card-row-2 flex gap-[20px] ${row2Visible ? "is-visible" : ""
							}`}
					>
						<div
							className="sub-services-card sub-services-card-3 rounded-[20px] rounded-tl-[60px] p-[30px]"
							style={{ backgroundColor: c3.bgColor }}
						>
							<h3 className="font-semibold w-[80%]">
								{c3.title}
							</h3>

							<p className="text-18 font-normal mt-[20px]">
								{c3.description}
							</p>
						</div>

						<div
							className="sub-services-card sub-services-card-4 rounded-[20px] p-[30px]"
							style={{ backgroundColor: c4.bgColor }}
						>
							<h3 className="font-semibold w-[80%]">
								{c4.title}
							</h3>

							<p className="text-18 font-normal mt-[20px]">
								{c4.description}
							</p>
						</div>

						<div
							className="sub-services-card sub-services-card-5 rounded-[20px] rounded-br-[60px] p-[30px]"
							style={{ backgroundColor: c5.bgColor }}
						>
							<h3 className="font-semibold w-[80%]">
								{c5.title}
							</h3>

							<p className="text-18 font-normal mt-[20px]">
								{c5.description}
							</p>
						</div>
					</div>

					{/* Row 3 (2 cards) */}
					<div ref={row3Ref} className={`sub-services-card-row sub-services-card-row-3 flex gap-[20px] ${row3Visible ? "is-visible" : ""}`}>
						<div className="sub-services-card sub-services-card-6 rounded-[20px] rounded-bl-[60px] p-[30px]" style={{ backgroundColor: c6.bgColor }}>
							<h3 className="font-semibold w-[80%]">{c6.title}</h3>

							<p className="text-18 font-normal mt-[20px]">{c6.description}</p>
						</div>

						<RoundedChevronCard variant="arrow-right" radius={18} fill={c7.bgColor} className="sub-services-card sub-services-card-7 flex items-center">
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