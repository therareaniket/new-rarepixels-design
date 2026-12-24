"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ServicePageData } from "@/types/service";

interface NextServicePopupProps {
    currentSlug: string;
    services: ServicePageData[];
    basePath?: string;
    targetId?: string;
}

const nextServiceImages: Record<string, string> = {
    "brand-identity": "/services-detail/next-services/brand-hero-3.png",
    "social-media-management": "/services-detail/next-services/social-media-hero-3.png",
    "ui-ux-design": "/services-detail/next-services/ui-ux-hero-3.png",
    "web-development": "/services-detail/next-services/web-dev-hero-3.png",
};

export default function NextServicesPopup({
    currentSlug,
    services,
    basePath = "/services",
    targetId = "faq-section",
}: NextServicePopupProps) {
    const [isVisible, setIsVisible] = useState(false);

    const currentIndex = services.findIndex((s) => s.slug === currentSlug);
    const nextService =
        currentIndex !== -1
            ? services[(currentIndex + 1) % services.length]
            : services[0];

    useEffect(() => {
        const target = document.getElementById(targetId);
        if (!target) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                setIsVisible(entry.isIntersecting);
            },
            {
                rootMargin: "150px 0px 0px 0px",
                threshold: 0.05,
            }
        );

        observer.observe(target);
        return () => observer.disconnect();
    }, [targetId]);

    if (!nextService) return null;

    const imageSrc = nextServiceImages[nextService.slug];
    if (!imageSrc) return null;

    return (
        <div
            className={`fixed bottom-[24px] right-[40px] z-50 transition-all duration-300 ${
                isVisible
                    ? "pointer-events-auto translate-y-0 opacity-100"
                    : "pointer-events-none translate-y-6 opacity-0"
            }`}
        >
            <Link
                href={`${basePath}/${nextService.slug}`}
                aria-label={`Next service: ${nextService.hero.title}`}
                className="relative block w-[300px] h-[200px]  overflow-hidden rounded-[20px] shadow-xl transition-transform duration-300 hover:scale-105 bg-white p-[10px]"
            >
                <div className="next-services-image w-[100%] h-[160px]">
                <Image src={imageSrc} alt={nextService.hero.title} fill className="object-contain static" sizes="200px" />
                </div>

                <h6 className="font-900 absolute bottom-[10px] left-[50%] text-nowrap translate-x-[-50%]" style={{color: nextService.hero.watermarkColor}}>{nextService.hero.watermarkText}</h6>
            </Link>
        </div>
    );
}