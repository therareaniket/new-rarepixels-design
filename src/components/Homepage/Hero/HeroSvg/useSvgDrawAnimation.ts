"use client";

import type { RefObject } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

interface SvgDrawAnimationOptions {
  selector?: string;
  drawDuration?: number;
  drawStagger?: number;
  fillDuration?: number;
  fillStagger?: number;
  removeStroke?: boolean;
  delay?: number;
}

export function useSvgDrawAnimation(
  svgRef: RefObject<SVGSVGElement | null>,
  {
    selector = "path",
    drawDuration = 1.4,
    drawStagger = 0.05,
    fillDuration = 0.8,
    fillStagger = 0.02,
    // removeStroke = true,
    delay = 0,
  }: SvgDrawAnimationOptions = {}
) {
  useGSAP(
    () => {
      const svg = svgRef.current;

      if (!svg) return;

      const elements = Array.from(
        svg.querySelectorAll<SVGGeometryElement>(selector)
      ).filter((element) => {
        return typeof element.getTotalLength === "function";
      });

      if (!elements.length) return;

      /*
       * Store each path's original fill values before hiding the fill.
       */
      const originalStyles = elements.map((element) => {
        const computedStyle = window.getComputedStyle(element);
        const length = element.getTotalLength();

        return {
          element,
          length,
          fill: computedStyle.fill,
          fillOpacity: Number.parseFloat(computedStyle.fillOpacity) || 1,
          stroke: computedStyle.stroke,
          strokeOpacity: Number.parseFloat(computedStyle.strokeOpacity) || 1,
        };
      });

      originalStyles.forEach(
        ({
          element,
          length,
          fill,
          stroke,
          strokeOpacity,
        }) => {
          gsap.set(element, {
            fill,
            fillOpacity: 0,
            stroke:
              stroke === "none" || !stroke
                ? fill
                : stroke,
            strokeOpacity,
            strokeDasharray: `${length} ${length}`,
            strokeDashoffset: length,
            visibility: "visible",
          });
        }
      );

      const timeline = gsap.timeline({
        delay,
        defaults: {
          ease: "power2.inOut",
        },
      });

      timeline.to(elements, {
        strokeDashoffset: 0,
        duration: drawDuration,
        stagger: {
          each: drawStagger,
          from: "start",
        },
        ease: "power2.inOut",
      });

      timeline.to(elements, {
        fillOpacity: (index) => {
          return originalStyles[index]?.fillOpacity ?? 1;
        },
        duration: fillDuration,
        stagger: {
          each: fillStagger,
          from: "start",
        },
        ease: "power2.out",
      });

    //   if (removeStroke) {
    //     timeline.to(elements, {
    //       strokeOpacity: 0,
    //       duration: 0.45,
    //       ease: "power1.out",
    //     });
    //   }

      return () => {
        timeline.kill();
        gsap.set(elements, {
          clearProps:
            "strokeDasharray,strokeDashoffset,strokeOpacity,fillOpacity,visibility",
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
        // removeStroke,
        delay,
      ],
    }
  );
}