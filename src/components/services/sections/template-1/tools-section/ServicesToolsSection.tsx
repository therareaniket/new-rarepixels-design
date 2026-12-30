"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { ServicesToolsSectionData, ServicesToolsRow, ServicesToolSlot, } from "@/types/service";
import "./servicestoolssection.css";

interface ServicesToolsSectionProps {
	data: ServicesToolsSectionData;
}

const buildRowDelays = (rows: ServicesToolsRow[], stepMs = 310) => {
	const delays: Record<string, number> = {};
	const keys: string[] = [];

	rows.forEach((row) => {
		row.slots.forEach((slot) => {
			if (slot.kind === "logo") {
				keys.push(`${row.id}:${slot.id}`);
			}
		});
	});

	for (let i = keys.length - 1; i > 0; i -= 1) {
		const j = Math.floor(Math.random() * (i + 1));
		[keys[i], keys[j]] = [keys[j], keys[i]];
	}

	keys.forEach((key, index) => {
		const randomGap = Math.floor(Math.random() * 140);
		delays[key] = index * stepMs + randomGap;
	});

	return delays;
};

const renderSlot = (
	slot: ServicesToolSlot,
	defaultBgColor: string,
	flipDelay: number
) => {
	const isEmptyOrFaded = slot.kind === "empty" || slot.kind === "faded";

	if (slot.kind === "logo" && slot.imageUrl) {
		return (
			<div
				key={slot.id}
				className="services-tools-logo-card services-tools-logo-card--flippable rounded-[20px] flex items-center justify-center"
				style={{ "--flip-delay": `${flipDelay}ms`, } as React.CSSProperties}
			>
				<div className="services-tools-card-inner">
					<div className="services-tools-card-face services-tools-card-front">
						<Image src={slot.imageUrl} alt={slot.altText ?? ""} width={slot.width ?? 90} height={slot.height ?? 90} />
					</div>

					<div className="services-tools-card-face services-tools-card-back bg-[white]" />
				</div>
			</div>
		);
	}

	return (
		<div
			key={slot.id}
			className="services-tools-logo-card rounded-[20px] flex items-center justify-center"
			style={{ backgroundColor: isEmptyOrFaded ? slot.bgColor ?? defaultBgColor : undefined, opacity: slot.kind === "faded" ? slot.opacity ?? 0.5 : undefined, }} />
	);
};

const renderRow = (
	row: ServicesToolsRow,
	data: ServicesToolsSectionData,
	flipDelays: Record<string, number>
) => {
	const defaultBgColor = data.defaultCardBgColor ?? "#F8F8FA";
	const includeTitle = Boolean(row.isCenterRow);
	const half = Math.floor(row.slots.length / 2);
	const leftSlots = includeTitle ? row.slots.slice(0, half) : row.slots;
	const rightSlots = includeTitle ? row.slots.slice(half) : [];

	return (
		<div
			key={row.id}
			className={`services-tools-section-row flex ${includeTitle ? "services-tools-section-row--center items-center" : ""
				}`}
		>
			{leftSlots.map((slot) =>
				renderSlot(slot, defaultBgColor, flipDelays[`${row.id}:${slot.id}`] ?? 0)
			)}

			{includeTitle && (
				<div className="services-tools-title text-center">
					<h2 className="font-semibold" style={{ color: data.titleColor }}>
						{data.title}
					</h2>
					<p className="text-18 font-normal mt-[20px]" style={{ color: data.descriptionColor }} >
						{data.description}
					</p>
				</div>
			)}

			{rightSlots.map((slot) =>
				renderSlot(slot, defaultBgColor, flipDelays[`${row.id}:${slot.id}`] ?? 0)
			)}
		</div>
	);
};

const ServicesToolsSection = ({ data }: ServicesToolsSectionProps) => {
	const sectionRef = useRef<HTMLElement>(null);
	const [isRevealed, setIsRevealed] = useState(false);

	const desktopDelays = useMemo(
		() => buildRowDelays(data.desktopRows),
		[data.desktopRows]
	);
	const tabletDelays = useMemo(
		() => buildRowDelays(data.tabletRows),
		[data.tabletRows]
	);

	// Trigger flip once enough of the section enters the viewport
	useEffect(() => {
		const el = sectionRef.current;
		if (!el) return;

		const sectionHeight = el.getBoundingClientRect().height;
		const isTallerThanViewport = sectionHeight > window.innerHeight;
		const threshold = isTallerThanViewport ? 0.25 : 0.45;

		const observer = new IntersectionObserver(
			(entries) => {
				if (entries[0].isIntersecting) {
					requestAnimationFrame(() => {
						setIsRevealed(true);
					});
					observer.disconnect();
				}
			},
			{ threshold, rootMargin: "0px 0px -40px 0px" }
		);

		observer.observe(el);

		return () => observer.disconnect();
	}, []);

	return (
		<section
			ref={sectionRef}
			className={`services-tools-section relative z-[10] section overflow-hidden ${isRevealed ? "is-revealed" : "" }`}
		>
			<div className="journey-marker marker-tools" aria-hidden="true" />
			<div className="services-tools-card-wrapper services-tools-card-wrapper-desktop flex flex-col relative gap-[20px]">
				{data.desktopRows.map((row) => renderRow(row, data, desktopDelays))}
			</div>

			<div className="services-tools-card-wrapper services-tools-card-wrapper-tablet hidden flex-col relative">
				{data.tabletRows.map((row) => renderRow(row, data, tabletDelays))}
			</div>
		</section>
	);
};

export default ServicesToolsSection;