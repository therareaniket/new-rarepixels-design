"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DevServicesSecuritySectionData } from "@/types/service";
import "./devservicessection.css";

gsap.registerPlugin(ScrollTrigger);

interface DevServicesSecuritySectionProps {
	data: DevServicesSecuritySectionData;
}

const DevServicesSecuritySection = ({
	data,
}: DevServicesSecuritySectionProps) => {
	const sectionRef = useRef<HTMLElement>(null);

	useEffect(() => {
		const ctx = gsap.context(() => {
			// Same image animation as AboutOurValues (optional - remove if you only want pointers)
			gsap.fromTo(
				".security-dev-image",
				{ opacity: 0, y: 100 },
				{
					opacity: 1,
					y: 0,
					duration: 0.9,
					delay: 0,
					scrollTrigger: {
						trigger: ".security-dev-content-wrapper",
						start: "top 60%",
					},
				}
			);

			// Exact same pointer animation as .abt-our-values-pointer
			gsap.fromTo(
				".dev-security-card",
				{ opacity: 0, scale: 0.5, y: 100 },
				{
					opacity: 1,
					scale: 1,
					y: 0,
					duration: 0.8,
					delay: 0.3,
					stagger: 0.5,
					scrollTrigger: {
						trigger: ".security-dev-image-wrapper",
						start: "top 70%",
					},
				}
			);
		}, sectionRef);

		return () => ctx.revert();
	}, []);

	return (
		<section
			ref={sectionRef}
			className="section service-security-section relative"
			style={{ backgroundColor: data.sectionBgColor ?? "#FCFBEE" }}
		>
			<div className="journey-marker marker-security" aria-hidden="true" />
			<div className="container">
				<div className="security-dev-text-wrapper w-[768px] relative z-[10]">
					<h2 className="font-semibold" style={{ color: data.titleColor }}>
						{data.title}
					</h2>
					<p
						className="text-18 font-normal mt-[20px]"
						style={{ color: data.descriptionColor }}
					>
						{data.description}
					</p>
				</div>

				<div className="security-dev-content-wrapper mt-[40px]">
					<div className="security-dev-image-wrapper w-[1200px] h-[600px] ml-auto relative flex items-center z-[10]">
						<Image
							className="security-dev-image"
							src={data.imageUrl}
							alt={data.imageAlt}
							width={data.imageWidth ?? 400}
							height={data.imageHeight ?? 670}
						/>

						{data.cards.slice(0, 4).map((card, index) => (
							<div
								key={card.id}
								className={`dev-security-card dev-security-card-${index + 1} w-[650px] absolute`}
							>
								<h3 style={{ color: card.titleColor }}>{card.title}</h3>
								<p
									className="text-18 font-normal mt-[15px]"
									style={{ color: card.textColor }}
								>
									{card.description}
								</p>
							</div>
						))}
					</div>
				</div>
			</div>
		</section>
	);
};

export default DevServicesSecuritySection;