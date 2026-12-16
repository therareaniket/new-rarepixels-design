import { ServicePageData } from "@/types/service";
// Import your dedicated SVG components for this service:
// import UiUxHeroBgSvg from "@/components/services/svgs/ui-ux/UiUxHeroBgSvg";
// import UiUxHeroArtboardSvg from "@/components/services/svgs/ui-ux/UiUxHeroArtboardSvg";

export const webDevelopmentService: ServicePageData = {
    slug: "web-development",
    seo: {
        title: "Web Development Services",
        description:"Experience strategy, interface design, interaction design, design systems, and product design.",
    },
    hero: {
        title: "Interfaces That Feel Right. Experiences That Work.",
        description: "Experience strategy, interface design, interaction design, design systems, and product design, covering the disciplines needed to build digital products people choose to use.",
        watermarkText: "Web Development",
        backgroundColor: "#FFFFFF",
        headingColor: "#111111",
        textColor: "#4A4A4A",
        watermarkColor: "#F2F2F7",
        backgroundSvg: (
            <svg viewBox="0 0 1440 700" fill="none" className="w-full h-full">
                {/* Paste your services-detail-hero-bg.svg paths here */}
            </svg>
        ),
        artboardSvg: (
            // Replace with <UiUxHeroArtboardSvg />
            <svg viewBox="0 0 536 355" fill="none" className="w-full h-auto">
                {/* Paste your ui-ux-svg.svg paths here */}
            </svg>
        ),
    },
};