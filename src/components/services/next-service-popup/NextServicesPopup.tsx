"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ServicePageData } from "@/types/service";
import "./nextServicesPop.css";

interface NextServicePopupProps {
    currentSlug: string;
    services: ServicePageData[];
    basePath?: string;
    targetId?: string;
}

const nextServiceImages: Record<string, string> = {
    "brand-identity": "https://pub-ab3a45b6cf574e698e4911642d8b38de.r2.dev/images/services-detailed/next-services/new-brand-img-2.png",
    "social-media-management": "https://pub-ab3a45b6cf574e698e4911642d8b38de.r2.dev/images/services-detailed/next-services/new-social-img-2.png",
    "ui-ux-design": "https://pub-ab3a45b6cf574e698e4911642d8b38de.r2.dev/images/services-detailed/next-services/new-ui-ux-img-2.png",
    "web-development": "https://pub-ab3a45b6cf574e698e4911642d8b38de.r2.dev/images/services-detailed/next-services/new-development-img-2.png",
};

export default function NextServicesPopup({
    currentSlug,
    services,
    basePath = "/services",
    targetId = "video-section",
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
        <aside
            className={`next-service-popup ${isVisible ? "is-visible" : ""}`}
            aria-label="Next service recommendation"
            aria-hidden={!isVisible}
        >
            <Link
                href={`${basePath}/${nextService.slug}`}
                className="next-service-popup-link"
                aria-label={`Next service: ${nextService.hero.title}`}
                tabIndex={isVisible ? 0 : -1}
            >
                <div className="next-service-popup-image">
                    <Image
                        src={imageSrc}
                        alt={nextService.hero.title}
                        fill
                        sizes="(max-width: 575px) 160px, (max-width: 839px) 190px, (max-width: 991px) 265px, (max-width: 1359px) 195px, (max-width: 1799px) 255px, 300px"
                        className="next-service-popup-img"
                    />
                </div>

                <p className="text-16 font-semibold next-service-popup-text text-left">
                    {nextService.hero.title}
                </p>
            </Link>
        </aside>
    );
}