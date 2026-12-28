"use client";

import dynamic from "next/dynamic";
import UiSvg from "../Homepage/Hero/HeroSvg/UiSvg";

const WebSvg = dynamic(() => import("../Homepage/Hero/HeroSvg/WebSvg"), { ssr: false });
const BrandSvg = dynamic(() => import("../Homepage/Hero/HeroSvg/BrandSvg").then((mod) => mod.BrandSvg), { ssr: false });
const SocialSvg = dynamic(() => import("../Homepage/Hero/HeroSvg/SocialSvg"), { ssr: false });

export type ServiceSvgType = "ui" | "web" | "brand" | "social";

interface ServiceSvgProps {
	/** Choose by name ("ui" | "web" | "brand" | "social") OR by stage index (0–3) */
	type?: ServiceSvgType;
	stageIndex?: number;
	className?: string;
	onAnimationComplete?: () => void;
}

const INDEX_TO_TYPE: Record<number, ServiceSvgType> = {
	0: "ui",
	1: "web",
	2: "brand",
	3: "social",
};

export default function ServiceSvg({
	type,
	stageIndex = 0,
	className = "",
	onAnimationComplete,
}: ServiceSvgProps) {
	const resolvedType = type ?? INDEX_TO_TYPE[stageIndex] ?? "ui";

	switch (resolvedType) {
		case "ui":
			return (
				<UiSvg className={className} onAnimationComplete={onAnimationComplete} />
			);
		case "web":
			return (
				<WebSvg className={className} onAnimationComplete={onAnimationComplete} />
			);
		case "brand":
			return (
				<BrandSvg className={className} onAnimationComplete={onAnimationComplete} />
			);
		case "social":
			return (
				<SocialSvg className={className} onAnimationComplete={onAnimationComplete} />
			);
		default:
			return (
				<UiSvg className={className} onAnimationComplete={onAnimationComplete} />
			);
	}
}