"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface JourneyStep {
  section: string;
  marker: string;
  zIndex?: number;
  rotation?: number;
}

export function useScrollElementJourney(
  targetSelector: string,
  steps: JourneyStep[]
) {
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(min-width: 991px)", () => {
      const triggers: ScrollTrigger[] = [];

      const buildJourney = () => {
        const target = document.querySelector(targetSelector) as HTMLElement | null;
        if (!target) return;

        const validSteps = steps.filter(
          (step) =>
            document.querySelector(step.section) &&
            document.querySelector(step.marker)
        );

        if (validSteps.length < 2) return;

        // Reset so we measure the TRUE original centered hero position
        gsap.set(target, { clearProps: "x,y,scale,rotation,zIndex" });

        const originRect = target.getBoundingClientRect();
        const originCenterX = originRect.left + originRect.width / 2 + window.scrollX;
        const originCenterY = originRect.top + originRect.height / 2 + window.scrollY;

        // Pre-calculate each step's exact offset from the original hero center
        const points = validSteps.map((step) => {
          const markerEl = document.querySelector(step.marker) as HTMLElement;
          const rect = markerEl.getBoundingClientRect();
          const cx = rect.left + rect.width / 2 + window.scrollX;
          const cy = rect.top + rect.height / 2 + window.scrollY;

          return {
            section: step.section,
            x: cx - originCenterX,
            y: cy - originCenterY,
            scale: rect.width / originRect.width,
            rotation: step.rotation ?? 0,
            zIndex: step.zIndex ?? 20,
          };
        });

        // Create a dedicated scrubbed tween for EACH transition (Step i-1 -> Step i)
        for (let i = 1; i < points.length; i++) {
          const from = points[i - 1];
          const to = points[i];

          const tween = gsap.fromTo(
            target,
            {
              x: from.x,
              y: from.y,
              scale: from.scale,
              rotation: from.rotation,
              zIndex: from.zIndex,
            },
            {
              x: to.x,
              y: to.y,
              scale: to.scale,
              rotation: to.rotation,
              zIndex: to.zIndex,
              ease: "none",
              immediateRender: false,
              scrollTrigger: {
                trigger: to.section,
                start: "top bottom", // starts moving as soon as the next section enters the viewport
                end: "center center", // arrives at the marker when the section is centered
                scrub: 1,
                invalidateOnRefresh: true,
              },
            }
          );

          if (tween.scrollTrigger) {
            triggers.push(tween.scrollTrigger);
          }
        }

        ScrollTrigger.refresh();
      };

      const rafId = requestAnimationFrame(buildJourney);

      return () => {
        cancelAnimationFrame(rafId);
        triggers.forEach((t) => t.kill());
      };
    });

    return () => mm.revert();
  }, [targetSelector, steps]);
}