"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export interface JourneyStep {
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

        // Only keep steps where BOTH section and marker exist in the DOM
        const validSteps = steps.filter(
          (step) =>
            document.querySelector(step.section) &&
            document.querySelector(step.marker)
        );

        if (validSteps.length < 2) {
          console.warn(
            "[useScrollElementJourney] Need at least 2 valid section+marker pairs. Found:",
            validSteps
          );
          return;
        }

        // Reset old GSAP transforms so we measure the TRUE manual hero position
        gsap.set(target, { clearProps: "x,y,scale,rotation,zIndex" });

        const originRect = target.getBoundingClientRect();
        const originCenterX = originRect.left + originRect.width / 2 + window.scrollX;
        const originCenterY = originRect.top + originRect.height / 2 + window.scrollY;

        // Pre-calculate exact deltas relative to the original hero center
        const points = validSteps.map((step, index) => {
          // Hero ALWAYS starts at its exact manual CSS position (zero shift on load)
          if (index === 0) {
            return {
              section: step.section,
              x: 0,
              y: 0,
              scale: 1,
              rotation: 0,
              zIndex: step.zIndex ?? 5,
            };
          }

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

          const isFirstStep = i === 1;
          const isStickySection =
            to.section === ".service-buildfor" || to.section === ".service-process";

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
              scrollTrigger: isFirstStep
                ? {
                    // Starts strictly when scrolling past the hero's mt-[68px] (zero jump on load)
                    trigger: validSteps[0].section,
                    start: "top 68px",
                    endTrigger: to.section,
                    end: "center center",
                    scrub: 1,
                    invalidateOnRefresh: true,
                  }
                : {
                    trigger: to.section,
                    start: "top bottom",
                    // Lands cleanly when tall sticky tracks hit the top
                    end: isStickySection ? "top top" : "center center",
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

      // Wait one frame so Next.js finishes layout before measuring rects
      const rafId = requestAnimationFrame(buildJourney);

      return () => {
        cancelAnimationFrame(rafId);
        triggers.forEach((t) => t.kill());
        const target = document.querySelector(targetSelector) as HTMLElement | null;
        if (target) {
          gsap.set(target, { clearProps: "x,y,scale,rotation,zIndex" });
        }
      };
    });

    return () => mm.revert();
  }, [targetSelector, steps]);
}