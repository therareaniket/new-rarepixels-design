"use client";

import { useCallback, useEffect, useState } from "react";

import "./scrolltotop.css";

const ScrollToTopButton = () => {
    const [isVisible, setIsVisible] = useState(false);

    const updateVisibility = useCallback(() => {
        const secondSection = document.getElementById("second-section");

        const sectionTop = secondSection
            ? secondSection.getBoundingClientRect().top + window.scrollY
            : 0;

        setIsVisible(window.scrollY >= sectionTop);
    }, []);

    useEffect(() => {
        let animationFrameId: number | null = null;

        const handleScrollOrResize = () => {
            if (animationFrameId !== null) return;

            animationFrameId = window.requestAnimationFrame(() => {
                updateVisibility();
                animationFrameId = null;
            });
        };

        handleScrollOrResize();

        window.addEventListener("scroll", handleScrollOrResize, {
            passive: true,
        });
        window.addEventListener("resize", handleScrollOrResize, {
            passive: true,
        });

        return () => {
            window.removeEventListener("scroll", handleScrollOrResize);
            window.removeEventListener("resize", handleScrollOrResize);

            if (animationFrameId !== null) {
                window.cancelAnimationFrame(animationFrameId);
            }
        };
    }, [updateVisibility]);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    if (!isVisible) {
        return null;
    }

    return (
        <button
            type="button"
            onClick={scrollToTop}
            className="scroll-top-btn"
            aria-label="Scroll to top"
        >
            <span className="scroll-top-btn__layer" aria-hidden="true">
                <span className="scroll-top-btn__icon icon-hero-cta-arrow" />
            </span>
        </button>
    );
};

export default ScrollToTopButton;