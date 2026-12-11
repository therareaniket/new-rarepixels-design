"use client";

import { useEffect, useRef, type RefObject } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

interface SvgDrawAnimationOptions {
  selector?: string;
  drawDuration?: number;
  drawStagger?: number;
  fillDuration?: number;
  fillStagger?: number;
  fillStart?: gsap.Position;
  removeStroke?: boolean;
  delay?: number;
  onComplete?: () => void;
  minViewportWidth?: number; // below this width, skip the draw-in
}

export function useSvgDrawAnimation(
  svgRef: RefObject<SVGSVGElement | null>,
  {
    selector = "path",
    drawDuration = 1.4,
    drawStagger = 0.05,
    fillDuration = 0.8,
    fillStagger = 0.02,
    fillStart = "-=0.6",
    removeStroke = false,
    delay = 0,
    onComplete,
    minViewportWidth = 1001,
  }: SvgDrawAnimationOptions = {}
) {
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useGSAP(
    () => {
      const svg = svgRef.current;
      if (!svg) return;

      const elements = Array.from(
        svg.querySelectorAll<SVGGeometryElement>(selector)
      ).filter((element) => typeof element.getTotalLength === "function");

      if (!elements.length) {
        onCompleteRef.current?.();
        return;
      }

      const prefersReducedMotion =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      const isWideEnough = window.matchMedia(
        `(min-width: ${minViewportWidth}px)`
      ).matches;

      if (prefersReducedMotion || !isWideEnough) {
        gsap.set(elements, {
          fillOpacity: 1,
          strokeOpacity: removeStroke ? 0 : 1,
          visibility: "visible",
        });
        onCompleteRef.current?.();
        return;
      }

      const originalStyles = elements
        .map((element) => {
          try {
            const length = element.getTotalLength();
            const computedStyle = window.getComputedStyle(element);

            return {
              element,
              length,
              fill: computedStyle.fill,
              fillOpacity: Number.parseFloat(computedStyle.fillOpacity) || 1,
              stroke: computedStyle.stroke,
              strokeOpacity:
                Number.parseFloat(computedStyle.strokeOpacity) || 1,
            };
          } catch {
            return null;
          }
        })
        .filter((item): item is NonNullable<typeof item> => item !== null);

      if (!originalStyles.length) {
        onCompleteRef.current?.();
        return;
      }

      originalStyles.forEach(
        ({ element, length, fill, stroke, strokeOpacity }) => {
          const resolvedStroke =
            !stroke || stroke === "none" || stroke === "rgba(0, 0, 0, 0)"
              ? fill
              : stroke;

          gsap.set(element, {
            fill,
            fillOpacity: 0,
            stroke: resolvedStroke,
            strokeOpacity,
            strokeDasharray: `${length} ${length}`,
            strokeDashoffset: length,
            visibility: "visible",
          });
        }
      );

      const animatedElements = originalStyles.map((item) => item.element);

      const timeline = gsap.timeline({
        delay,
        defaults: {
          ease: "power2.inOut",
        },
        onComplete: () => {
          onCompleteRef.current?.();
        },
      });

      timeline.to(animatedElements, {
        strokeDashoffset: 0,
        duration: drawDuration,
        stagger: {
          each: drawStagger,
          from: "start",
        },
        ease: "power2.inOut",
      });

      timeline.to(
        animatedElements,
        {
          fillOpacity: (index) => originalStyles[index]?.fillOpacity ?? 1,
          duration: fillDuration,
          stagger: {
            each: fillStagger,
            from: "start",
          },
          ease: "power2.out",
        },
        fillStart
      );

      if (removeStroke) {
        timeline.to(animatedElements, {
          strokeOpacity: 0,
          duration: 0.45,
          ease: "power1.out",
        });
      }

      return () => {
        timeline.kill();
        gsap.set(animatedElements, {
          clearProps:
            "fill,stroke,strokeDasharray,strokeDashoffset,strokeOpacity,fillOpacity,visibility",
        });
      };
    },
    {
      scope: svgRef,
      dependencies: [
        selector,
        drawDuration,
        drawStagger,
        fillDuration,
        fillStagger,
        fillStart,
        removeStroke,
        delay,
        minViewportWidth,
      ],
    }
  );
}